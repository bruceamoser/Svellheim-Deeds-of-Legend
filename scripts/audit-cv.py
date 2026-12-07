#!/usr/bin/env python3
"""Reproduce the shipped-actor CV and the controlled 17.11 hero comparisons."""
import argparse
import csv
from hashlib import sha256
from collections import defaultdict
from functools import cache
from itertools import product
import json
from math import ceil, sqrt
from pathlib import Path
import re
import subprocess

MODULE = Path(__file__).resolve().parents[1]
ATTRIBUTES = ("brawn", "fortitude", "agility", "guile", "knowledge", "reason")
TIERS = ("weak", "standard", "strong")


def git(repo, *args):
    return subprocess.check_output(["git", "-C", str(repo), *args], text=True)


def files(repo, ref, directory, suffix):
    return [path for path in git(repo, "ls-tree", "-r", "--name-only", ref, directory).splitlines()
            if path.endswith(suffix)]


def field(markdown, name):
    match = re.search(rf"\*\*{name}:\*\* ([^\n]+)", markdown)
    if not match:
        raise ValueError(f"Missing {name}")
    return match[1].strip()


def worksheet(markdown):
    return {
        "WS ref W/S/S": field(markdown, "Reference damage"),
        "WS type": field(markdown, "Reference type").lower(),
        "WS targets": int(field(markdown, "Expected targets")),
        "WS U": float(field(markdown, "Utility factor")),
        "WS regen": int(field(markdown, "Regeneration per turn")),
    }


@cache
def probabilities(attribute, modifier):
    modifier = max(-3, min(3, modifier))
    counts = [0, 0, 0]
    for dice in product(range(1, 7), repeat=3 + abs(modifier)):
        retained = sorted(dice, reverse=modifier > 0)[:3]
        total = sum(retained) + attribute
        if retained == [1, 1, 1]:
            counts[0] += 1
        elif retained == [6, 6, 6]:
            counts[2] += 1
        else:
            counts[0 if total <= 8 else 2 if total >= 15 else 1] += 1
    return tuple(count / sum(counts) for count in counts)


def expected(values, attribute, modifier):
    return sum(value * probability for value, probability in zip(values, probabilities(attribute, modifier)))


def net(profile, key):
    return profile[key]["boons"] - profile[key]["banes"]


def numeric(profile, key, damage_type):
    return min(3, max((row["value"] for row in profile[key]["numeric"]
                       if row["type"].lower() == damage_type), default=0))


def damage(value, resistance, weakness=0):
    return max(1, value + weakness - resistance) if value else 0


def seed_cv(profile, sheet):
    # The printed worksheet deliberately models only reference physical resistance.
    incoming = expected([damage(n, numeric(profile, "resistances", "physical")) for n in (3, 5, 7)],
                        1, net(profile, "evasion"))
    outcomes = tuple(map(int, sheet["WS ref W/S/S"].split("/")))[::-1]
    outgoing = expected([damage(n, int(sheet["WS type"] == "physical")) for n in outcomes],
                        1, net(profile, "threat")) * sheet["WS targets"]
    endurance = (profile["health"]["baseMax"] + 2 * sheet["WS regen"]) / incoming
    seed = max(1, ceil(3 * sqrt(endurance * outgoing) * sheet["WS U"]))
    return incoming, outgoing, endurance, seed


def main_action(entry):
    reference = entry["referenceMarkdown"]
    target = re.search(r"\*\*Target:\*\* (.*?)(?:\s+\*\*|\n|$)", reference)
    kind = re.search(r"\*\*Damage type:\*\* ([^\n.]+)", reference)
    outcomes = [entry["outcomes"][tier].strip() for tier in TIERS]
    if entry["name"] == "Basic Melee":
        return tuple(map(int, outcomes)), "physical", "One adjacent creature."
    if not kind or not any(re.match(r"^\d+", result) for result in outcomes):
        return None
    values = tuple(int(match[0]) if (match := re.match(r"^\d+", value)) else 0 for value in outcomes)
    return values, kind[1].strip().lower(), target[1].strip() if target else ""


def sensitivity(name, entry, data, profile, hero, extra_threat=0):
    values, kind, _ = data
    adjusted = [damage(value, hero["phys"] if kind == "physical" else 0) for value in values]
    attribute = hero["attrs"].get(entry["attributeKey"])
    if attribute is None:
        raise ValueError(f"{name} / {entry['name']} lacks a known defense attribute")
    return expected(adjusted, attribute, net(profile, "threat") - extra_threat)


def cell(value):
    return f"{value:.3f}" if isinstance(value, float) else value


def save_tsv(path, rows):
    with path.open("w", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=list(rows[0]), delimiter="\t", lineterminator="\n")
        writer.writeheader()
        writer.writerows({key: cell(value) for key, value in row.items()} for row in rows)


def analyze_actors(groups, sources, output, heroes):
    audit, actions, cadence, index = [], [], [], {}
    reference_hero = {"phys": 1, "attrs": dict.fromkeys(ATTRIBUTES, 1)}
    for group, path, actor in groups:
        name, profile = actor["name"], actor["system"]
        if group == "Core":
            origin = name
            sheet = worksheet(profile["details"]["designNotesMarkdown"])
            source = sources[origin]
            provenance = next(iter(actor["flags"].values()))["sourceCommit"][:8]
        else:
            origin = re.search(r"Adapted from the (.*?) profile", profile["details"]["designNotesMarkdown"])[1]
            source = sources[origin]
            sheet = worksheet(source["actor"]["system"]["details"]["designNotesMarkdown"])
            provenance = "923bba2"
        incoming, outgoing, endurance, seed = seed_cv(profile, sheet)
        current_sheet = worksheet(source["rules"])
        source_cv = int(re.search(r"\*\*CV:\*\* (\d+)", source["rules"])[1])
        source_hp = int(field(source["rules"], "HP").split()[0])
        scored = []
        matching = []
        inline = []
        limited = []
        for entry in profile["actions"]["entries"]:
            reference = entry["referenceMarkdown"]
            data = main_action(entry) if entry["hasOutcomes"] else None
            tags = re.findall(r"\*\*(?:Limit|Cost|Trigger):\*\* ([^\n]+)", reference)
            if "Pack Hunter" in profile["details"]["generalMarkdown"]:
                tags.append("Actor has Pack Hunter")
            action_row = {
                "Group": group, "Actor": name, "Category": entry["category"], "Action": entry["name"],
                "Defense": entry["attributeKey"], **{tier: entry["outcomes"][tier] for tier in TIERS},
                "Effect": entry["effect"], "Damage type": "", "Target": "", "Ref one-target HP": "",
                **{hero["short"]: "" for hero in heroes}, "Limits / tags": " | ".join(tags),
                "Reference": " ".join(reference.split()),
            }
            if data:
                values, kind, target = data
                benchmark = sensitivity(name, entry, data, profile, reference_hero)
                action_row.update({"Damage type": kind, "Target": target, "Ref one-target HP": benchmark})
                action_row.update({hero["short"]: sensitivity(name, entry, data, profile, hero)
                                   for hero in heroes})
                inline.append(f"{entry['name']} {('/'.join(map(str, values)))} {kind[0:2]}/{entry['attributeKey'][:3]}")
                if entry["category"] == "main":
                    scored.append((benchmark, entry["name"], kind, target))
                    if "consecutive turns" in reference:
                        limited.append((entry["name"], benchmark, target))
                    if tuple(map(int, sheet["WS ref W/S/S"].split("/")))[::-1] == values and kind == sheet["WS type"]:
                        matching.append(entry["name"])
            actions.append(action_row)
        basic = next(benchmark for benchmark, action, _, _ in scored if action == "Basic Melee")
        for action, benchmark, target in limited:
            if re.search(r"Up to two", target, re.I):
                counts = (1, 2)
            elif re.search(r"Up to three", target, re.I):
                counts = (1, 2, 3)
            else:
                counts = (1, 2, 4) if re.search(r"(All creatures|Each creature)", target, re.I) else (1,)
            for count in counts:
                cadence.append({"Group": group, "Actor": name, "Action": action, "Target text": target,
                                "Area stress count": count, "Open turn reference HP": benchmark * count,
                                "Basic Melee off-turn HP (one target)": basic,
                                "Alternating HP per turn": (benchmark * count + basic) / 2,
                                "Worksheet HP per turn": outgoing})

        best, best_name, _, best_target = max(scored)
        row = {
            "Group": group, "Actor": name, "Printed CV": profile["cv"], "HP": profile["health"]["baseMax"],
            "Size": profile["size"], "Speed": profile["speedSource"], "Armor": profile["armorSource"],
            "Stability": profile["stability"], "Evasion (Boon+)": net(profile, "evasion"),
            "Threat (Boon+)": net(profile, "threat"),
            "Attributes B/F/A/G/K/R": "/".join(str(profile["attributes"][key]["base"]) for key in ATTRIBUTES),
            "Resistance": profile["resistances"]["sourceText"], "Weakness": profile["weaknesses"]["sourceText"],
            "Immunities": ", ".join(profile["immunities"]),
            "Worksheet provenance": "Embedded" if group == "Core" else "Borrowed ancestry baseline",
            "Rules profile": origin, "Rules 17.11 CV": source_cv, "Rules 17.11 HP": source_hp,
            "Rules WS same inputs": sheet == current_sheet,
            "Rules source text hash matches actor pin": source["hash_matches"],
            **sheet, "I": incoming, "O": outgoing, "E": endurance,
            "Seed CV": seed, "Seed minus printed": seed - profile["cv"],
            "Main exact WS match": " / ".join(matching),
            "Top one-target immediate Main": best_name, "Top Main target": best_target,
            "Top one-target HP": best, "Lift vs WS per-target HP (fraction)": best / (outgoing / sheet["WS targets"]) - 1,
            "Main and typed damage lines (defense W/S/S)": " | ".join(inline),
            "Actor file": path, "Provenance ref": provenance,
        }
        audit.append(row)
        index[(group, name)] = profile
    save_tsv(output / "cv-baseline-creatures.tsv", audit)
    save_tsv(output / "cv-baseline-actions.tsv", actions)
    save_tsv(output / "cv-baseline-cadence.tsv", cadence)
    return index


def get_heroes(rules, ref):
    # Combat loadout is transcribed from the sheets and universal/spellbook rules.
    # Names, HP, SP, attributes and natural HP growth are read from pinned sources.
    loadouts = (
        ("borin-bridgekeeper", "hill-dwarf", "protector", 1, "Measured Cut II", "brawn", "physical", (3, 4, 6)),
        ("lira-ashbow", "wood-elf", "blade", 0, "Measured Shot II", "agility", "physical", (3, 4, 6)),
        ("mara-reedheart", "human", "shepherd", 0, "Basic Unarmed (untrained)", "brawn", "physical", (1, 1, 2)),
        ("oren-brass", "human", "intellect", 0, "True Strike", "reason", "physical", (2, 3, 5)),
        ("pip-copperwink", "halfling", "shadow", 0, "Measured Cut II", "brawn", "physical", (3, 4, 6)),
        ("vaelis-emberglass", "wood-elf", "arcanist", 0, "Fire Bolt", "knowledge", "fire", (2, 3, 5)),
    )
    for slug, ancestry, cls, phys, action, stat, kind, outcomes in loadouts:
        sheet = git(rules, "show", f"{ref}:design/characters/{slug}.md")
        values = re.search(r"\| ([+\-]\d) \| ([+\-]\d) \| ([+\-]\d) \| ([+\-]\d) \| ([+\-]\d) \| ([+\-]\d) \|", sheet).groups()
        hp, sp = map(int, re.search(r"HP (\d+)/\d+ · SP (\d+)/\d+", sheet).groups())
        ancestry_sheet = git(rules, "show", f"{ref}:design/ancestries/{ancestry}.md")
        class_sheet = git(rules, "show", f"{ref}:design/classes/{cls}.md")
        growth = sum(int(re.search(r"HP contribution \+(\d+)", text)[1])
                     for text in (ancestry_sheet, class_sheet.replace("contribution:**", "contribution")))
        yield {"short": slug.split("-")[0].capitalize(), "class": cls.capitalize(), "hp": hp, "sp": sp, "phys": phys,
               "growth": growth, "attrs": dict(zip(ATTRIBUTES, map(int, values))),
               "attack": (action, stat, kind, outcomes)}


def hero_attack(hero, profile, override=None, extra_evasion=0):
    _, stat, kind, outcomes = override or hero["attack"]
    if kind.lower() in [immunity.lower() for immunity in profile["immunities"]]:
        return 0
    values = [damage(n, numeric(profile, "resistances", kind), numeric(profile, "weaknesses", kind))
              for n in outcomes]
    return expected(values, hero["attrs"][stat], net(profile, "evasion") - extra_evasion)


def zero_probability(damage_events, hp):
    totals = {0: 1.0}
    for values, weights in damage_events:
        next_totals = defaultdict(float)
        for total, probability in totals.items():
            for value, weight in zip(values, weights):
                next_totals[total + value] += probability * weight
        totals = next_totals
    return sum(probability for total, probability in totals.items() if total >= hp)


def hero_comparisons(index, heroes, output):
    roster = []
    for hero in heroes:
        action, stat, kind, outcomes = hero["attack"]
        for level in (1, 2, 3, 5, 7, 10):
            roster.append({
                "Hero": hero["short"], "Class": hero["class"], "Level": level,
                "HP": hero["hp"] + (level - 1) * hero["growth"], "SP": hero["sp"] + (level - 1) * 2,
                "Grit grants to date": 1 + (level >= 3) + (level >= 7),
                "Physical resistance": hero["phys"], "Attributes B/F/A/G/K/R": "/".join(map(str, hero["attrs"].values())),
                "Held-build Main": action, "Attribute": stat, "Damage type": kind,
                "Raw W/S/S attack": "/".join(map(str, outcomes)),
                "Expected neutral damage": expected(outcomes, hero["attrs"][stat], 0),
            })
    save_tsv(output / "cv-baseline-heroes.tsv", roster)

    party = [hero for hero in heroes if hero["short"] in ("Borin", "Lira", "Mara", "Vaelis")]
    encounter_attacks = {
        ("Core", "Goblin Scrapper"): ("Scrap knife",),
        ("Core", "Road Bandit"): ("Roadside cut",),
        ("Core", "Wolf"): ("Snapping jaws",),
        ("Core", "Shield Soldier"): ("Measured thrust",),
        ("Core", "Bridge Troll"): ("Bridge club",),
        ("Core", "Red Dragon"): ("Furnace breath", "Claw sweep", "Crushing bite"),
        ("Svellheim", "Rootgnaw Grub"): ("Brood mandibles",),
        ("Svellheim", "Rootgnaw Queen"): ("Venomous brood-spine", "Driving strike"),
    }
    rows = []
    focus = []
    for key, names in encounter_attacks.items():
        group, name = key
        profile = index[key]
        evasion_cases = (0, 1, 2) if name == "Shield Soldier" else (0,)
        for extra in evasion_cases:
            values = [hero_attack(hero, profile, extra_evasion=extra) for hero in party]
            baseline = sum(values)
            frost = hero_attack(party[-1], profile, ("Ray of Frost", "knowledge", "cold", (2, 3, 5)), extra)
            rows.append({"Group": group, "Actor": name, "Extra defense Banes to hero attack": extra,
                         **{hero["short"]: value for hero, value in zip(party, values)},
                         "Party HP damage per four Mains": baseline,
                         "Party with Mara healing instead": baseline - values[2],
                         "Party with Vaelis cold instead of fire": baseline - values[-1] + frost,
                         "Actor HP / party HP DPR": profile["health"]["baseMax"] / baseline,
                         "Actor HP / party HP DPR with Mara healing": profile["health"]["baseMax"] / (baseline - values[2])})
        for attack in names:
            entry = next(entry for entry in profile["actions"]["entries"] if entry["name"].lower() == attack.lower())
            values, kind, _ = main_action(entry)
            patterns = [("1 hit", [entry]), ("2 independent hits", [entry, entry]), ("4 independent hits", [entry] * 4)]
            if attack == "Furnace breath":
                sweep = next(e for e in profile["actions"]["entries"] if e["name"] == "Claw sweep")
                patterns = [("Breath opener", [entry]), ("Breath, sweep", [entry, sweep]),
                            ("Breath, sweep, breath, sweep", [entry, sweep] * 2)]
            for hero in heroes:
                for extra_threat in ((0, 1) if name == "Wolf" else (0,)):
                    for label, sequence in patterns:
                        events = []
                        for action in sequence:
                            numbers, dtype, _ = main_action(action)
                            events.append(([damage(n, hero["phys"] if dtype == "physical" else 0) for n in numbers],
                                           probabilities(hero["attrs"][action["attributeKey"]],
                                                         net(profile, "threat") - extra_threat)))
                        focus.append({"Group": group, "Actor": name, "Attack": attack, "Sequence": label,
                                      "Extra defense Banes": extra_threat, "Hero": hero["short"],
                                      "First hit expected HP": sensitivity(name, entry, (values, kind, ""), profile, hero, extra_threat),
                                      "All hits expected HP": sum(sum(n * p for n, p in zip(nums, weights)) for nums, weights in events),
                                      **{f"P(0 HP) L{level}": zero_probability(events, hero["hp"] + (level - 1) * hero["growth"])
                                         for level in (1, 3, 7, 10)}})
    save_tsv(output / "cv-baseline-hero-offense.tsv", rows)
    save_tsv(output / "cv-baseline-focus-fire.tsv", focus)


def run():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--rules", type=Path, default=MODULE.parent / "deeds-of-legend")
    parser.add_argument("--system", type=Path, default=MODULE.parent / "deeds-of-legend-foundry")
    parser.add_argument("--rules-ref", default="bc90c23")
    parser.add_argument("--system-ref", default="8d1bc05")
    parser.add_argument("--module-ref", default="923bba2")
    parser.add_argument("--unpacked-core", type=Path, help="Compare with actual release Actors after fvtt unpack")
    parser.add_argument("--output", type=Path, default=MODULE / "review")
    args = parser.parse_args()
    sources, groups = {}, []
    release = {}
    if args.unpacked_core:
        for file in args.unpacked_core.rglob("*.json"):
            actor = json.loads(file.read_text())
            release[actor["_id"]] = actor
        assert len(release) == 192, f"Unpacked {len(release)} rather than 192 release Actors"
    for path in files(args.system, args.system_ref, "content/current-packs/creatures", ".json"):
        actor = json.loads(git(args.system, "show", f"{args.system_ref}:{path}"))
        if args.unpacked_core:
            released = release[actor["_id"]]
            assert all(actor[key] == released[key] for key in ("name", "type", "system", "flags")), path
        groups.append(("Core", path, actor))
        flags = actor["flags"]["heroes-of-legend"]
        rules = git(args.rules, "show", f'{args.rules_ref}:{flags["source"]["path"]}')
        sources[actor["name"]] = {"actor": actor, "rules": rules,
                                  "hash_matches": sha256(rules.encode()).hexdigest() == flags["source"]["sha256"]}
    for path in files(MODULE, args.module_ref, "content/bestiary", ".json"):
        actor = json.loads(git(MODULE, "show", f"{args.module_ref}:{path}"))
        groups.append(("Svellheim", path, actor))
    assert len(sources) == 192 and len(groups) == 240
    if args.unpacked_core:
        print("192 released Actor names, types, systems and flags match the pinned build inputs")
    args.output.mkdir(parents=True, exist_ok=True)
    heroes = list(get_heroes(args.rules, args.rules_ref))
    index = analyze_actors(groups, sources, args.output, heroes)
    hero_comparisons(index, heroes, args.output)


if __name__ == "__main__":
    run()
