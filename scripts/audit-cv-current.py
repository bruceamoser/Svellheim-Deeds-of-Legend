#!/usr/bin/env python3
"""Check the revised Svellheim Actor JSONs and their embedded CV worksheets."""
import argparse
from collections import Counter
import json
from pathlib import Path
import re
from runpy import run_path
import sys

BASELINE = run_path(str(Path(__file__).with_name("audit-cv.py")))
main_action = BASELINE["main_action"]
seed_cv = BASELINE["seed_cv"]
worksheet = BASELINE["worksheet"]
TIERS = BASELINE["TIERS"]


def table_rows(markdown):
    for line in markdown.splitlines()[2:]:
        if line.startswith("|") and line.endswith("|"):
            yield tuple(cell.strip() for cell in line[1:-1].split("|"))


def target_capacity(target):
    if re.search(r"\b(?:one|up to one)\b", target, re.I):
        return 1
    cap = re.search(r"up to (two|three|four)", target, re.I)
    return {"two": 2, "three": 3, "four": 4}[cap[1].lower()] if cap else None


def rider_words(text):
    return re.sub(r"[^\w ]", "", text.casefold()).split()


def audit(actor, errors):
    profile = actor["system"]
    def require(condition, message):
        if not condition:
            errors.append(f"{actor['name']}: {message}")

    hp = profile["health"]
    require(hp["value"] == hp["baseMax"] == int(hp["sourceText"]) and hp["baseMax"] > 0,
            "starting HP, maximum HP and authored HP disagree")
    notes = profile["details"]["designNotesMarkdown"]
    sheet = worksheet(notes)
    incoming, outgoing, _, result = seed_cv(profile, sheet)
    require(result == profile["cv"], f'worksheet yields {result}, stored CV is {profile["cv"]}')
    printed = re.search(r"Reference I=([\d.]+), O=([\d.]+)\. Estimated CV (\d+)\.", notes)
    require(printed and printed.groups() == (f"{incoming:.3f}", f"{outgoing:.3f}", str(result)),
            "printed worksheet I, O or CV disagree")
    require(sheet["WS regen"] >= 0 and sheet["WS U"] >= 1 and sheet["WS targets"] in (1, 2),
            "worksheet assumes invalid regeneration, utility or expected target count")

    actions = profile["actions"]
    entries = actions["entries"]
    require(len({entry["id"] for entry in entries}) == len(entries), "duplicate action IDs")
    by_category = {category: [] for category in ("main", "maneuver", "reaction")}
    reference_damage = tuple(map(int, sheet["WS ref W/S/S"].split("/")))[::-1]
    reference_matches = []
    spells = []
    for entry in entries:
        category, name, effect = (entry[key] for key in ("category", "name", "effect"))
        reference = entry["referenceMarkdown"]
        by_category[category].append((name, entry["defenseSource"], effect) if category == "main" else (name, effect))
        if reference and category == "main" and entry["hasOutcomes"]:
            require(entry["defenseSource"].lower() == entry["attributeKey"], f"{name} defense field disagrees")
            defense = re.search(r"\*\*Player defense:\*\* (\w+)", reference)
            require(defense and defense[1].lower() == entry["attributeKey"], f"{name} defense prose disagrees")
            for tier in TIERS:
                outcome = entry["outcomes"][tier]
                if "+" not in outcome:
                    continue
                prose = re.search(rf"\*\*{tier} defense:\*\* (.*?)(?:\s+\*\*|\n|$)", reference, re.I)
                rider = outcome.split("+", 1)[1].strip()
                prose_text = prose[1].casefold() if prose else ""
                # The compact outcome abbreviates these movement phrases.
                prose_text = prose_text.replace("may move 1 square", "may step 1 square").replace("pulled ", "pull ")
                require(prose and all(word in rider_words(prose_text) for word in rider_words(rider)),
                        f"{name} {tier} rider needs comparison with the reference prose")
        if entry["hasOutcomes"]:
            outcome_values = tuple(entry["outcomes"][tier] for tier in TIERS)
            require(tuple(value.strip() for value in effect.split("/")) == outcome_values,
                    f"{name} compact effect disagrees with outcome arrays")
        data = main_action(entry) if category == "main" and entry["hasOutcomes"] else None
        if data and data[0] == reference_damage and data[1] == sheet["WS type"]:
            capacity = target_capacity(data[2])
            if capacity is None or capacity >= sheet["WS targets"]:
                reference_matches.append(name)

        cost_line = re.search(r"\*\*Cost:\*\* (\d+) SP\b", reference)
        cost = entry.get("spCost", 0)
        spell = bool(re.search(r"\*\*Spell:\*\*|\bSpell: provokes", reference, re.I))
        if cost_line or cost or spell:
            require(spell and cost_line and int(cost_line[1]) == cost and cost > 0,
                    f"{name} spell tag, printed cost and stored cost disagree")
            reserve = profile.get("sp", {})
            require(category == "main" and reserve.get("value") == reserve.get("max", 0) and
                    reserve.get("max", 0) >= cost > 0, f"{name} lacks a full reserve covering its cost")
            if cost > 0:
                spells.append((name, cost, reserve.get("max", 0), reserve.get("max", 0) // cost))

    for category, expected in by_category.items():
        actual = list(table_rows(actions[f"{category}Markdown"]))
        require(Counter(actual) == Counter(expected), f"{category} table differs from keyed action records")
    require(reference_matches, "worksheet damage/type/target count matches no Main Action")
    lookup = {entry["name"]: entry for entry in entries}
    require(all(name in lookup for name in ("Basic Melee", "Defend", "Opportunity Attack")),
            "missing standard action coverage")
    basic = profile["basicMelee"]
    if "Basic Melee" in lookup:
        entry = lookup["Basic Melee"]
        require(all(str(basic[tier]) == entry["outcomes"][tier] for tier in TIERS) and
                basic["defenseAttribute"] == entry["attributeKey"], "Basic Melee actor stats disagree with its action")
    if "Opportunity Attack" in lookup:
        require(lookup["Opportunity Attack"]["effect"] == "Basic Melee",
                "Opportunity Attack has changed its Basic Melee reference")
    reserve = profile.get("sp", {}).get("max", 0)
    reserve_line = re.search(r"\*\*Spell reserve:\*\* (\d+) SP", profile["details"]["generalMarkdown"])
    require(bool(reserve) == bool(spells), "SP reserve and paid spell coverage disagree")
    require((int(reserve_line[1]) if reserve_line else 0) == reserve,
            "printed starting reserve and stored maximum SP disagree")
    return spells


def run():
    parser = argparse.ArgumentParser(description=__doc__)
    source = parser.add_mutually_exclusive_group()
    source.add_argument("--actors", type=Path, help="Path to the regional bestiary sources.")
    source.add_argument("--campaign", action="store_true", help="Check the campaign Actor compendium.")
    args = parser.parse_args()
    content = Path(__file__).resolve().parents[1] / "content"
    directory = args.actors or content / ("campaign-actors" if args.campaign else "bestiary")
    paths = sorted(p for p in directory.glob("*.json") if not p.name.startswith("folder-"))
    errors, spells = [], []
    for path in paths:
        try:
            actor = json.loads(path.read_text())
            spells.extend((actor["name"], *row) for row in audit(actor, errors))
        except (KeyError, TypeError, ValueError) as error:
            errors.append(f"{path.name}: {error}")
    if not paths:
        errors.append(f"No Actors found in {directory}")
    if not args.campaign and (len(paths) != 48 or len(spells) != 7):
        errors.append(f"Expected 48 Actors and seven priced spells, found {len(paths)} and {len(spells)}")
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print(f"{len(paths)} revised Actors passed worksheet, HP, action coverage, rider, and spell consistency checks.")
    for actor, action, cost, maximum, casts in spells:
        print(f"{actor} · {action}: {cost} SP from {maximum} SP ({casts} casts)")
    return 0


if __name__ == "__main__":
    sys.exit(run())
