# Native Deeds bestiary action review

**Baseline** · Deeds core `bc90c23` and Deeds Foundry `8d1bc05` from `origin/main`. The source SHA-256 in each of 192 native Foundry records matched the corresponding printed core Markdown card. The creature rows use Foundry families and show the baseline actions and CVs. See [the revised CV and damage comparison](cv-audit.md#revised-playtest-profiles) for changes to Walking Furnace, Clay Helper and the weaker basic attacks. The casting table records the revised playtest costs.

**Coverage** · 247 named Main choices above Basic Melee, 177 distinctive Maneuver choices across 165 creatures, and 148 distinctive Reactions across 136 creatures. There are 114 creatures with both, 51 with a Maneuver alone, 22 with a Reaction alone, and five with universal actions in both slots. Use a single Main, Maneuver, and Reaction per budget. Main can convert to Maneuver and Maneuver can convert to movement. Count any specialty Reaction against the same budget as Opportunity Attack. Read creature outcomes in Weak / Standard / Strong **player defense** order.

**Priorities** · Use the revised native spell budgets and the clarified Hedge Sorcerer and Tomb Sage tactics. The 14 spell-labelled offensive or control Mains now have explicit prices. Test limited spell use alongside long-range control first. Test high-CV attack packages in the spaces they need for reach and area targeting before adding defensive choices.

## Casting and summon decisions

No native action binds a player spellbook ID. The three paid healing actions share one monster ability, `monster-battle-mending`, with per-creature prices. It differs from the adjacent player spell Cure Wounds (`spell:restoration:2`, 1 SP, 3/5/7 HP). The pinned cards leave SP and reserves unspecified for 14 offensive or control spells. The revised playtest prices all 14 from native starting reserves. Three have monster ability IDs (two uses of `monster-root-snare`, one `monster-stone-stare`); 11 have only local action IDs. The table shows all 17 paid Mains after the change. No native card has a printed 0 SP spell or a player spellbook cantrip. An intrinsic action can still be tagged as a spell and provoke; familiarity with a spellbook supplies no extra action or benefits. Weapon strikes, breath weapons, ink, web, most gazes, poison, supernatural contact attacks, and monster templates such as Spell Screen use their printed triggers/effects. Do not infer SP costs or cantrip slots from names, damage type, or template provenance.

Resolve a provoking opportunity first, recheck legality, then pay and resolve the spell. The three healer entries now follow the same payment order as Battle Mending. Ordinary casters use a free hand or the focus specified on the creature’s card. Ordinary actors begin with their printed full reserves and recover SP through rest. During playtests, record immunity, resistance, adjacency, mixed-target areas and what happens after the reserve runs dry.

None of the 192 native records has a printed action to summon a separate form. Their 73 `summon-…` links are alternate player-commanded profiles. The calling spell pays its own printed cost, places the listed form and grants its immediate Main command. Follow the six-square tether, printed duration and command rules. Commanded forms have no native Reactions or summon chains. The Moon Hart’s mending pays the controller’s reserve. Keep native costs and summon profile amendments separate design decisions and account for their effects on both profiles, especially if changing an attack used by a summoned form.

Rules and cards · [Creature procedure](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/procedure.md), [Magic](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/rules/magic.md), [Summoning](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/rules/summoning.md), [Battle Mending](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/monster-abilities/battle-mending.md), [Restoration](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/spellbooks/restoration.md), [Approved action review](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/action-coverage.md).

| Creature and casting Main | Printed ID | Playtest cost and reserve | Decision |
| --- | --- | --- | --- |
| [Basilisk](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/basilisk.md) · Stone stare | `monster-stone-stare` | 2 SP from 6 SP | Three uses; preserve eye aversion and the heavy bite when dry. Its gaze fulfills the free-hand requirement. |
| [Battle Chaplain](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/battle-chaplain.md) · Battle Mending | `monster-battle-mending` | Keep 1 SP from 6 SP | Up to six uses; 3/6/9 HP. Print opportunity → recheck → pay → resolve. |
| [Dawn Emissary](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/dawn-emissary.md) · Battle Mending | `monster-battle-mending` | Keep 3 SP from 6 SP | Two uses; 5/10/15 HP. Print opportunity → recheck → pay → resolve. |
| [Ghost — Sorrow-bound](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/sorrow-ghost.md) · Accusation | — | 2 SP from 8 SP | Four accusations; test any audible targeting requirement separately. The ordinary free-hand rule applies. |
| [Grave Cultist](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/grave-cultist.md) · Grave thread | — | 1 SP from 4 SP | Four uses of low-tier 5/3/2 Life pressure. The ordinary free-hand rule applies. |
| [Harbor Siren](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/harbor-siren.md) · Undertow song | — | 2 SP from 6 SP | Three uses at single hearing targets; keep swim and rhythm options. Its singing voice serves as its focus. |
| [Hedge Sorcerer](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/hedge-sorcerer.md) · Cinder dart | — | 1 SP from 5 SP | Five uses at single targets; 6/4/3 damage plus Burning at favorable outcomes. The ordinary free-hand rule applies. |
| [Kobold Emberkeeper](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/kobold-emberkeeper.md) · Hearth coal | — | 1 SP from 4 SP | Four uses of single-target burning and a separate ground-embers Maneuver. The ordinary free-hand rule applies. |
| [Lich — Tomb Sage](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/tomb-sage.md) · Unwritten memory | — | 3 SP from 12 SP | Four uses of strong ranged Daze; test through multiple waves and against weak Reason. |
| [Lizardfolk Starspeaker](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/lizardfolk-starspeaker.md) · Falling star | — | 2 SP from 8 SP | Four uses of ranged Blind; test the loss of ranged pressure once dry. |
| [Moon Hart](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/moon-hart.md) · Battle Mending | `monster-battle-mending` | Keep 3 SP from 6 SP | Two uses as native; 5/10/15 HP. Summoned version draws its 3 SP from the controller. |
| [Mourning Bell](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/mourning-bell.md) · Funeral toll | — | 3 SP from 12 SP | Four area tolls. Track target count and repeat Daze; keep the commanded profile independently priced. The bell itself is the focus. |
| [Oath Devourer](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/oath-devourer.md) · Broken promise | — | 2 SP from 8 SP | Four uses of 11/7/4 mental damage plus Daze; retain both anti-caster responses. |
| [Old Root Guardian](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/old-root-guardian.md) · Root snare | `monster-root-snare` | 2 SP from 6 SP | Three snares; Branch Sweep and Weave the Roots supply the fallback. It casts through a living root. |
| [Reed Piper](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/reed-piper.md) · Bewildering note | — | 1 SP from 4 SP | Four uses at single hearing targets, each with 3 Standard damage. Its reed pipe is the focus. |
| [Starless Oracle](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/starless-oracle.md) · Future shock | — | 2 SP from 10 SP | Five uses of predictive Daze; test if the Oracle has meaningful options once dry. |
| [Thorn Queen](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/thorn-queen.md) · Root snare | `monster-root-snare` | 2 SP from 8 SP | Four snares; lash and root setup stay usable once dry. The ordinary free-hand rule applies. |

## Using CV to prioritize the next tests

The printed CV worksheet combines incoming damage/survivability and reference offense, using expected targets and an estimated utility factor. Compare the full printed action economy for similar CV before changing it. Named Main counts alone miss the difference between adding a distinct target choice and making the strongest repeatable attack stronger. Likewise, choose the strongest realistically triggered Reaction for an encounter and price its opportunity cost. For paired playtests record rounds alive, effective HP lost, target count, damage per Main including riders, denied actions, unused SP, and how often each Maneuver or Reaction replaces a universal action. Treat any single CV change proposed after a playtest as an estimate.

- **Red Dragon 132 vs. Gold Dragon 136.** The near-equal CVs need a test in an open room and a constrained approach. The Red Dragon can choose breath, sweep or bite and has three Maneuvers. The Gold Dragon can blind clustered targets and protect allies. Keep their printed one-turn pause between breaths. Track area targets and effective turns lost to visibility before adding recharge, damage, or a defense.
- **Death Knight 65 vs. Starless Oracle 29.** The Knight couples 40 HP and Physical resistance 3 to Threat 2 Banes and a 9-damage Standard Life specialty with Fear. It also has a shield/weapon choice. Start with realistic blockability and one Reaction before reducing HP. The Oracle’s defining threat is single-target Daze and rerouting a hero’s play; evaluate its price separately from the Knight’s offensive/defensive persistence.
- **Mourning Bell 55 vs. Tomb Sage 57.** The Bell relies on area use and conditional after-damage fear. The Sage leans on a stronger single-target spell plus a defensive pre-hit or post-hit choice. Spread and cluster heroes in separate runs to expose the multiplier behind a similar CV.
- **Old Root Guardian 60 vs. Thorn Queen 40.** The Guardian’s damaging push sweep and printed physical durability support keeping a more expensive snare; the Queen needs a viable default after hers. Test their rooted terrain in open and bottleneck maps to capture denial, including flyers unaffected by Root Snare.
- **Cave Bat 4, Raven 4, Clay Helper 5, Burrowing Maw 26, and Bridge Troll 24** are the five with only universal Maneuver and Reaction choices. The first three get enough character from basic actions and mobility. The Maw’s two jaw choices and the Troll’s regeneration already give them distinct combat loops; trial new action coverage only if their encounter roles fail repeatedly.

## All 192 native cards by family

The first Main shown is the recommended signature or defining fallback. Other names are printed alternatives. The value in parentheses is the printed Standard outcome under **player defense** where an outcome table exists. The card links give full Weak and Strong outcomes, targeting, damage types, rider timing, and the CV worksheet. A dash in the Maneuver or Reaction column indicates that the creature uses the universal choice. Mouse-scale and helper cards can intentionally have a single obvious turn. The summon marker gives the exact alternate-profile ID when eligible.

### Animal

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Adder](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/adder.md) (5) | Needle bite (1 + Poisoned 1) | — | Warning Hiss | Use the venom bite and Hiss as a small threat to hands and ankles. Low CV needs no setup. · `summon-adder` |
| [Ancient Mammoth](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/ancient-mammoth.md) (44) | Tusk sweep (6 + Push each target 1); Driving tusk (6 + push 3) | Plant the Weight | Shelter the Young | Sweep crowds, drive a single target. Plant and Shelter reinforce different roles, anchoring and protecting the herd. · `summon-ancient-mammoth` |
| [Blood Bat Swarm](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/blood-bat-swarm.md) (18) | Thousand bites (3 + Bleeding 1) | — | Scatter Before the Blast | Use bites for ongoing blood loss. Scatter fits a diffuse body with one defensive expenditure. |
| [Brown Bear](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/brown-bear.md) (18) | Forepaw slam (5 + After an approach of 2 squares, target is Prone); Crushing bite (5) | Warning Bellow | Shelter the Young | Lead with the slam after legal movement for Prone; use the bite when stationary. Bellow and Shelter suit a den defender. · `summon-brown-bear` |
| [Carrion Rat Swarm](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/carrion-rat-swarm.md) (12) | Gnawing edge (3) | — | Scatter Before the Blast | Keep Gnawing Edge and one blast defense. Group pressure should come from the printed swarm footprint. |
| [Cave Bat](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/cave-bat.md) (4) | Small bite (1) | — | — | Keep a small bite and rely on flight for positioning. A dedicated escape Reaction weakens the low-CV distinction from the eagle. · `summon-cave-bat` |
| [Dire Wolf](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/dire-wolf.md) (20) | Hamstring bite (5) | Read the Blood Trail | Follow the Pack | Keep hamstring and pack movement. Blood Trail needs a wounded quarry. · `summon-dire-wolf` |
| [Giant Boar](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/giant-boar.md) (23) | Ploughing tusks (5 + Push 1) | Shoulder Through | Break the Approach | Keeping tusks, approach and interruption makes the charge legible. Test repeat displacement along map edges. · `summon-giant-boar` |
| [Giant Constrictor](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/giant-constrictor.md) (26) | Crushing coil (5 + Grappled 1) | Sound the Depths | Coil Against the Pull | Keep grapple and forced-move resistance. Use Sound the Depths where swimming is legal. · `summon-giant-constrictor` |
| [Giant Eagle](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/giant-eagle.md) (18) | Hooking talons (4 + Pull 1) | Wing Step | Bank Away | Keep talon pull, flight approach and evasive Reaction. The pull follows its printed movement limits. · `summon-giant-eagle` |
| [Giant Octopus](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/giant-octopus.md) (22) | Binding arms (5 + Grappled 1) | Ink Cloud | — | Put ink under the route to a binding attack or exit. Leave the escape opportunity in the ordinary budget. · `summon-giant-octopus` |
| [Giant Rat](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/giant-rat.md) (5) | Sewer bite (2 + Bleeding 1) | Tunnel Scamper | — | Keep bleeding and tunnel positioning. One small skirmisher choice is enough. · `summon-giant-rat` |
| [Giant Scorpion](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/giant-scorpion.md) (22) | Arched sting (5 + Poisoned 1); Driving strike (4 + Push 1) | Plant the Weight | — | Keep venom as primary and displacement as an alternative. Plant the Weight fits the braced stance. · `summon-giant-scorpion` |
| [Giant Spider](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/giant-spider.md) (15) | Venomous fangs (4 + Poisoned 1); Web cast (0 + Slowed 2) | Silken Scuttle | — | Keep fang and web choices. Silken Scuttle requires existing supported web; Web Cast slows a creature and creates no traversable path. Describe existing web on the map. · `summon-giant-spider` |
| [Great Cat](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/great-cat.md) (16) | Pouncing claws (4 + After an approach of 2 squares, Prone); Raking bite (4 + Bleeding 1) | Stalking Step, Flatten into Cover | Shelter the Young | Pounce from an approach, switch to raking when already engaged. Use the two setup choices as alternatives and keep the den-defense Reaction situational. · `summon-great-cat` |
| [Great Stag](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/great-stag.md) (15) | Antler sweep (4 + Push 1) | Guard the Herd | Shelter the Young | Use antler push to clear a route. Guard and Shelter give the herd two distinct timing windows. · `summon-great-stag` |
| [Marsh Crocodile](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/marsh-crocodile.md) (18) | Bank drag (4 + Pull 1); Locking jaws (3 + Grappled 1) | Brace the Tail | Coil Against the Pull | Drag toward the bank before locking jaws. Tail brace and Coil support the escape contest without giving a second grip. · `summon-marsh-crocodile` |
| [Raven](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/raven.md) (4) | Peck (1) | — | — | Keep the peck for a cornered bird. Scouting value belongs to movement and perception. · `summon-raven` |
| [Reef Hunter](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/reef-hunter.md) (17) | Serrated bite (5 + Bleeding 1) | Sound the Depths | — | Use the bleeding bite with swim reposition. Keep chase speed and anatomy as the main pressure. · `summon-reef-hunter` |
| [Trail Hound](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/trail-hound.md) (5) | Warning bite (2) | Take the Scent | — | Use scent to track and the bite to warn. A fear or retreat rider would raise a small tracker’s combat value. · `summon-trail-hound` |
| [Warhorse](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/warhorse.md) (14) | Trained kick (4 + Push 1) | Driving Stride | — | Keep trained kick as space-making and Stride as riding reposition. Leave rider defenses unbundled. · `summon-warhorse` |
| [Wild Boar](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/wild-boar.md) (9) | Tusks (3 + Push 1) | Lower the Tusks | Break the Approach | Keep tusk push and a low-tier charge loop. Lower the Tusks and Break the Approach make a good contrast between charging and being charged. · `summon-wild-boar` |
| [Wolf](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/wolf.md) (9) | Snapping jaws (3); Pinning bite (2 + Grappled 1) | Circle the Prey | Follow the Pack | Keep a pin alternative to the simple bite. Circle and Follow need actual allies in position. · `summon-wolf` |

### Elemental

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Air Elemental](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/air-elemental.md) (22) | Hammering gust (5 + Push 1) | Wind Step | — | Keep the gust and Wind Step. Lateral control from the air supports the identity without a retaliatory hit. · `summon-air-elemental` |
| [Cinder Strider](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/cinder-strider.md) (18) | Cinder lash (4 + Burning 1) | — | Heated Hide | Keep single-target Cinder Lash plus Heated Hide. Revise tactics to describe one foe within 2 squares. · `summon-cinder-strider` |
| [Earth Elemental](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/earth-elemental.md) (37) | Bedrock fist (6 + Push 1) | Plant the Weight | Lock the Frame | Keep push, brace and forced-move defense. The two timing windows protect an anchor at different moments. · `summon-earth-elemental` |
| [Emberling](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/emberling.md) (8) | Coal touch (2 + Burning 1) | Stoke the Core | — | Keep touch and Stoke. Low CV keeps the little fire elemental on one pressure line. · `summon-emberling` |
| [Icebound Warden](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/icebound-warden.md) (23) | Rime fist (4 + Freezing 1) | Lay the Rime | Splintering Rime | Use a rime patch and fist to funnel approach. Matching resistance and distance answer the adjacency Reaction. · `summon-icebound-warden` |
| [Rill Sprite](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/rill-sprite.md) (6) | Water tug (2 + Pull 1) | — | Flicker Aside | Keep the small pull and Flicker. Use currents and positioning before expanding its damage budget. · `summon-rill-sprite` |
| [Stone Knuckle](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/stone-knuckle.md) (9) | Pebble fist (3) | Plant the Weight | Lock the Frame | Keep Pebble Fist and force resistance. Plant and Lock make it feel heavier than a clay helper. · `summon-stone-knuckle` |
| [Storm Column](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/storm-column.md) (38) | Forked flash (6 + Burning 1); Driving gust (0 + Push 2) | Wind Step | Thunderous Answer | Use flash for damage or gust for lane control. Keep the thunder Reaction after HP damage. · `summon-storm-column` |
| [Water Elemental](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/water-elemental.md) (22) | Undertow arm (5 + Pull 1) | Ride the Current | — | Keep Undertow and legal swim reposition. Add no secondary grapple to the same pull. · `summon-water-elemental` |

### Spirit

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Ancestor Guardian](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/ancestor-guardian.md) (18) | Remembered blade (4 + Push 1) | Warding Light | Cover a Companion | Keep blade displacement and interception for the ward. Warding Light is setup and the companion Reaction is the response. · `summon-ancestor-guardian` |
| [Lantern Spirit](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/lantern-spirit.md) (6) | Warning flash (2) | Guide the Light | Flicker Aside | Keep the flash and light guidance; Flicker provides a single emergency exit. · `summon-lantern-spirit` |
| [Mourning Bell](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/mourning-bell.md) (55) | Funeral toll † (4 + Dazed 1) | — | Answering Lament | Keep the toll plus retaliation when hurt. Give its bell tone as the explicit hand substitute if keeping it a spell. · `summon-mourning-bell` |
| [Oath Flame](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/oath-flame.md) (28) | Promise made fire (6 + Push 1) | — | Spell Screen | Keep the fire push as its permanent source of pressure. Spell Screen gives it an answer to one incoming casting. · `summon-oath-flame` |

### Golems and animated guardians

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Animated Armor](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/animated-armor.md) (18) | Steel gauntlet (4) | — | Cover a Companion, Shield Hunker | Keep gauntlet as fallback and guardianship as the signature. Choose the ward interception or shield defense by target. · `summon-animated-armor` |
| [Animated Statue](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/animated-statue.md) (22) | Ceremonial spear (5 + Push 1) | Become Still | Lock the Frame | Keep spear reach, motionless ambush and forced-move defense. Clarify the stillness breaks on its printed trigger. · `summon-animated-statue` |
| [Clay Golem](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/clay-golem.md) (36) | Potter's grip (6 + Grappled 1) | Shed the Grasp | Lock the Frame | Keep a single grapple Main with defensive answers to incoming holds and displacement. No extra grab on a shove. · `summon-clay-golem` |
| [Clay Helper](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/clay-helper.md) (5) | Clay palm (2) | — | — | Keep palm as a fallback for a helper. Preserve simplicity. · `summon-clay-helper` |
| [Clockwork Scout](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/clockwork-scout.md) (5) | Needle (2) | Roll Away | — | Use Roll Away as scout reposition before a needle strike or retreat. Keep the frail scout one-sided. · `summon-clockwork-scout` |
| [Flesh Golem](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/flesh-golem.md) (30) | Stitched fist (6 + Dazed 1) | Plant the Weight | Lock the Frame | Keep fist Daze as pressure and moving the mass as the weakness test. Plant and Lock support the frame. · `summon-flesh-golem` |
| [Glass Sentinel](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/glass-sentinel.md) (15) | Cutting reflection (4) | — | Spell Screen | Keep ranged cutting light and one defensive screen. Its specialized warding is in the Reaction. · `summon-glass-sentinel` |
| [Iron Gatekeeper](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/iron-gatekeeper.md) (44) | Gate bar (6 + Push each 1) | Lock the Feet | — | Use the bar to clear a threshold and Lock the Feet to commit to it. Recheck a forced-move Reaction only if the threshold playtest repeatedly erases this role. · `summon-iron-gatekeeper` |
| [Stone Golem](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/stone-golem.md) (45) | Monument fist (7 + Push 1) | Become Still | — | Keep the big fist and stillness as guard behavior. Test Lock the Frame only for a version with an explicit anchoring job. · `summon-stone-golem` |
| [Walking Furnace](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/walking-furnace.md) (34) | Furnace breath (6 + Burning 1); Iron ram (5) | Stoke the Core | Heated Hide | Use ram at reach and breath on a favorable area. Stoke and Heated Hide are the furnace loop. · `summon-walking-furnace` |

### Fiends and infernal bargains

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Ash Demon](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/ash-demon.md) (33) | Ash-laden claws (6 + Burning 1) | Scatter Embers | Heated Hide | Keep ash claw and embers as distinct attack/setup. Resist Fire or keep distance from the retaliation. |
| [Chain Jailer](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/chain-jailer.md) (34) | Hooked chain (6 + Pull 1); Binding chain (3 + Grappled 1) | — | Hook the Retreat | Pull a prisoner before binding one. Hook the Retreat taxes leaving only within the trigger; it adds no automatic binding. |
| [Cinder Imp](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/cinder-imp.md) (7) | Tail sting (2 + Poisoned 1) | — | Slip the Rush | Keep a poison sting and evasion. Small body and tail establish mischief without learned spells. |
| [Hell Hound](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/hell-hound.md) (24) | Cinder bite (5 + Burning 1) | Read the Blood Trail | Follow the Pack | Keep fire bite and quarry-focused maneuvers. Pack following suits a trained or infernal hunting pair. |
| [Horned Devil](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/horned-devil.md) (53) | Barbed chain (8 + Pull 1) | Mark the Boundary | Hook the Retreat | Keep chain displacement and threat marking. Test Hook only in maps where escape can still be legal. |
| [Nightmare](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/nightmare.md) (31) | Funeral hooves (5 + Frightened 1 of this creature) | Slip Through Shadow | — | Keep frightening hooves and shadow movement. A shadow escape Reaction would duplicate its main escape mode. |
| [Oath Devourer](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/oath-devourer.md) (39) | Broken promise † (7 + Dazed 1) | — | Reproach the Caster, Spell Screen | Keep promise-themed Daze and competing post-hit/pre-hit Reactions. Limit the stronger repeated spell through a reserve. |
| [Pact Broker](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/pact-broker.md) (34) | Fine-print rebuke (5 + Dazed 1) | Borrow a Voice | Reproach the Caster | Keep Daze as the contract threat. Voice and Reproach support deception and retaliation without learning a spellbook. |
| [Succubus](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/succubus.md) (26) | Whispered betrayal (5 + Frightened 1 of this creature) | Borrow a Voice | — | Keep the frightening whisper as an innate social attack. Borrow a Voice fits infiltration and normal listening limits. |

### Undead knights, revenants and liches

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Ash Revenant](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/ash-revenant.md) (32) | Ashen fist (6 + Push 1); Ashen cry (0 + Frightened 2) | Shambling Advance | — | Keep fear as the zero-damage alternative to Ashen Fist. The advance should always select a living quarry. |
| [Barrow Guard](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/barrow-guard.md) (25) | Oath blade (5 + Push 1) | Plant the Shield | Cover a Companion, Shield Hunker | Keep the shove, shield placement and choice of ward or self defense. Test at a threshold where the shove matters. · `summon-barrow-guard` |
| [Death Knight](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/death-knight.md) (65) | Oath-blackened sword (9 + Frightened 1 of this creature) | — | Turn the Blade, Shield Hunker | Keep sword reach and fear. Choose Shield Hunker for a sequence of blockable attacks or Turn the Blade for one adjacent melee attack. |
| [Lich — Tomb Sage](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/tomb-sage.md) (57) | Unwritten memory † (7 + Dazed 1) | Study the Opening | Reproach the Caster, Spell Screen | Use Unwritten Memory as the signature, as named in the revised tactics. Four casts cost its full reserve; test Basic Melee as the existing fallback. |
| [Wight](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/wight.md) (29) | Oath-draining blade (5 + Slowed 1) | Rattle of the Grave | Turn the Blade | Use the Life-draining blade to keep opponents from getting away. The grave Maneuver and weapon parry support the knight lineage. · `summon-wight` |

### Mortal

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Bandit Bow](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/bandit-bow.md) (10) | Hunting arrow (4) | Stalking Step | Slip the Rush | Keep arrows as the preferred attack. Stalk through cover and Slip only on the approach trigger. |
| [Battle Chaplain](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/battle-chaplain.md) (13) | Battle Mending †; Staff (3) | Warding Light | — | Lead with paid mending. Warding Light and the staff give it a job after SP or suitable healing targets run out. |
| [Grave Cultist](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/grave-cultist.md) (9) | Grave thread † (3) | Rattle of the Grave | — | Keep the thread as a directed Life spell and Grave Rattle for setup with followers. Bone-raising would be a separate action. |
| [Hedge Sorcerer](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/hedge-sorcerer.md) (16) | Cinder dart † (4 + Burning 1) | — | Spell Screen | Keep Cinder Dart as the default spell at 1 SP. The revised tactics describe the single-target attack. |
| [Masked Duelist](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/masked-duelist.md) (27) | Turning blade (6 + Push 1) | Stalking Step | Turn the Blade | Keep Stalking Step for a cover-based duel and the parry for one blow. A displacement target is worth more than the push’s distance. |
| [Road Bandit](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/road-bandit.md) (9) | Roadside cut (4) | Stalking Step | — | Keep the cut and Stalking Step for a road ambush. Make cover the bandit’s escape plan. |
| [Shield Soldier](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/shield-soldier.md) (17) | Measured thrust (4) | — | Cover a Companion, Shield Hunker | Use measured thrust to threaten the lane. Its protection choice makes Defend sufficient as default Maneuver. |
| [Veteran Captain](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/veteran-captain.md) (29) | Commanding cut (5) | Rally, Close the Line | Cover a Companion | Keep Commanding Cut as a credible fallback. Rally and Close the Line compete for the one leader Maneuver and Cover protects the regroup. |

### Ghosts, shadows and wraiths

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Banshee](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/banshee.md) (61) | Last lament (6 + Dazed 1) | Follow the Echo | Answering Lament | Keep the lament and audible retaliation. Preserve a route around the scream, and keep Echo from granting a second attack. |
| [Grave Wisp](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/grave-wisp.md) (7) | Cold spark (2) | Guide the Light | Flicker Aside | Keep the spark and light guidance. Flicker fits a fading spirit with little staying power. · `summon-grave-wisp` |
| [Poltergeist](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/poltergeist.md) (18) | Hurled keepsake (4 + Push 1) | Rattle the Room | — | Keep throwable keepsakes as a map-sensitive attack. Rattle should set the scene without spawning objects. · `summon-poltergeist` |
| [Shadow](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/shadow.md) (19) | Clinging darkness (3 + Slowed 1) | Slip Through Shadow | Recoil into Shadow | Keep slow touch and both shadow options with separate turn and trigger windows. Lighting can take the escape away. · `summon-shadow` |
| [Ghost — Sorrow-bound](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/sorrow-ghost.md) (25) | Accusation † (3 + Dazed 1) | Spectral Passage | Answering Lament | Accusation suits the specific haunting. Passage and Lament support pursuit and an audible answer to injury. · `summon-sorrow-ghost` |
| [Wraith](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/wraith.md) (39) | Winterless touch (5 + Dazed 1) | Slip Through Shadow | Recoil into Shadow | Keep Daze touch and shadow reposition. Limit retaliation to the printed landing options. · `summon-wraith` |

### Fantastic hunters and guardians

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Basilisk](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/basilisk.md) (20) | Stone stare † (0 + Slowed 2); Heavy bite (4) | — | Warning Hiss | Keep the three-use gaze as primary control and the bite as its physical fallback. Eyes are the natural focus if a substitute is specified. |
| [Burrowing Maw](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/burrowing-maw.md) (26) | Plated jaws (5 + Grappled 1); Closing jaws (5) | — | — | Use jaws for hold, then closing damage. Test a burrow-specific Maneuver only if printed movement rarely creates approach routes. |
| [Chimera](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/chimera.md) (69) | Threefold mauling (8 + Bleeding 1); Driving strike (4 + Push 1) | Divided Watch | Second Head Watches | Keep the threefold strike and shove alternative. Divided Watch and Second Head should signal extra awareness without extra turns. |
| [Cockatrice](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/cockatrice.md) (13) | Calcifying peck (3) | Wing Step | — | Keep calcifying peck and short flight as an entry-level gaze-family threat. Avoid borrowing the basilisk’s control. |
| [Gargoyle](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/gargoyle.md) (27) | Stone talons (5 + Bleeding 1); Driving strike (4 + Push 1) | Become Still | — | Keep stone claws and push for pressure after a statue ambush. Stillness suits a sentry’s priority. |
| [Griffin](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/griffin.md) (28) | Diving talons (6 + After moving 2 toward target, Prone); Hooked beak (6 + Bleeding 1) | Wing Step | Bank Away | Keep dive for Prone and beak when already adjacent. Bank protects one approach against an aimed attack. |
| [Harpy](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/harpy.md) (21) | Cliff-call (4 + Pull 1) | Wing Step | Bank Away | Keep the cliff pull as the signature and advertise terrain danger. Flying setup and defense are sufficient. |
| [Hook-beak](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/hook-beak.md) (18) | Hooked rush (5 + After moving 2 toward target, Prone) | Stalking Step | — | Keep speed-to-Prone as the attack call. Stalk for cover and choose an open sprint line. |
| [Manticore](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/manticore.md) (30) | Tail spike (5 + Bleeding 1); Driving strike (4 + Push 1) | Wing Step | Bank Away | Keep spines at range and push at close range. Flying defense lets it change distance on the trigger. |
| [Mimic Chest](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/mimic-chest.md) (18) | Sticky jaws (4 + Grappled 1) | — | Clinging Recoil | Keep grasping jaws and Clinging Recoil. The chest fiction supplies the initial approach. |
| [Minotaur](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/minotaur.md) (27) | Labyrinth axe (6 + Push 1) | Shoulder Through | Break the Approach | Keep axe push and both approach options at bends. Preserve warning before a blocked path matters. |
| [Owlbear](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/owlbear.md) (27) | Raking embrace (6 + Bleeding 1); Driving strike (4 + Push 1) | Shoulder Through | Shelter the Young | Keep mauling primary and shove as an escape-space choice. Shelter fits a nest encounter. |
| [Pegasus](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/pegasus.md) (23) | Skyward hooves (5 + Push 1) | Wing Step | Bank Away | Keep hoof displacement and flyby defense. Its support value is movement and protecting a route. |
| [River Serpent](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/river-serpent.md) (33) | River coils (6 + Pull 1); Coiling grip (3 + Grappled 1) | Sound the Depths | Coil Against the Pull | Keep the pull to set up a coiling hold. Threaten riverbank positioning with swim reposition and the Stability Reaction. |
| [Roc](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/roc.md) (53) | Cliff-sized talons (9 + Grappled 1) | Wing Step | Bank Away | Keep talon grapple as the threat. Explicitly teach that the hit grants no automatic carriage. |
| [Sphinx](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/sphinx.md) (44) | Verdict of stone (7 + Dazed 1) | Study the Opening | Seen It Already | Keep the judgment, setup and foresight Reaction. Let the scene’s riddle provide the counterplay outside combat. |
| [Winter Wolf](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/winter-wolf.md) (53) | Rime breath (6 + Freezing 1) | Lay the Rime, Read the Blood Trail | Follow the Pack | Keep breath as signature and test repeated area Freezing alongside pack movement. Lay Rime should restrict lanes, not create another hit. |

### Dragons, drakes and hydras

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Black Dragon](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/black-dragon.md) (104) | Caustic breath (9 + Slowed 1); Raking claws (5 + Push 1) | Sound the Depths | Tail Retort | Keep acid breath, claws and water reposition. Check rounds where terrain and Tail Retort hold heroes in breath lanes. |
| [Blue Dragon](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/blue-dragon.md) (116) | Forked lightning (10 + Dazed 1); Raking claws (5 + Push 1) | Scatter Stones | Tail Retort | Keep lightning for lines and Scatter Stones for funneling. Test stacking Daze pressure over repeat turns. |
| [Bronze Dragon](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/bronze-dragon.md) (111) | Thunderous breath (9 + Deafened 1); Raking claws (5 + Push 1) | Ride the Current | Tail Retort | Keep sound breath and swim reposition. Deafened is the primary differentiator and Tail Retort stays adjacent. |
| [Gold Dragon](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/gold-dragon.md) (136) | Dawnfire breath (10 + Blinded 1); Raking claws (5 + Push 1) | Warding Light | Tail Retort | Keep Dawnfire as burst identity and Warding Light to protect allies. Test its follow-up during the mandatory breath pause. |
| [Green Dragon](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/green-dragon.md) (108) | Bitter mist (9 + Poisoned 1); Raking claws (5 + Push 1) | Draw a Veil | Tail Retort | Keep poison mist and cover creation. Test how it positions for the next cone after the mandatory breath pause. |
| [Hydra](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/hydra.md) (68) | Many-necked strike (8 + Grappled 1); Driving strike (4 + Push 1) | Plant the Weight | Second Head Watches | Keep a grapple-led attack and distinct shove. Plant and Second Head reinforce a hard-to-move cluster of heads. |
| [Many-headed Marsh Wyrm](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/many-headed-marsh-wyrm.md) (71) | Crossing jaws (8); Anchoring bite (5 + Grappled 1) | — | Tail Retort | Keep Crossing Jaws and the anchoring bite. Test replacing Tail Retort with Second Head Watches if extra-head reach better expresses the creature on the grid. |
| [Red Dragon](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/red-dragon.md) (132) | Furnace breath (10 + Burning 1); Claw sweep (7 + Push each 2); Crushing bite (8 + Bleeding 1) | Wing Beat, Breaking Roar, Dig In | Tail Retort | Keep the breath, sweep and bite decision tree. Tell the DA when to prioritize an area or single foe; cost changes belong in the CV playtest. |
| [Rime Dragon](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/rime-dragon.md) (68) | Winter breath (7 + Freezing 1); Hooking talons (8 + Pull 1); Ice-edged bite (6 + Freezing 1) | Wing Beat, Ice Anchor | Splintering Rime | Keep pull, freeze and close bite alternatives. Ice Anchor and the contact Reaction make the rime package coherent. |
| [Wyvern](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/wyvern.md) (31) | Venom tail (5 + Poisoned 1); Raking claws (5 + Push 1) | Wing Step | Tail Retort | Keep venom as priority and the claw push as positioning. Flight and the tail Reaction convey a fast hunter. |
| [Young Ember Drake](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/young-ember-drake.md) (29) | Ember breath (5 + Burning 1); Hot jaws (5); Claw rake (4 + Bleeding 1) | Wing Step, Stoke the Core | — | Keep the modest breath, jaw and rake split. Stoke and Wing Step compete and support a juvenile with a spendable opening. |

### Oozes

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Black Pudding](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/black-pudding.md) (25) | Clinging sludge (5 + Slowed 1) | Corrosive Smear | Clinging Recoil | Keep contact slow and the corrosive terrain option. Show that gear destruction is outside the printed effects. |
| [Crystal Ooze](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/crystal-ooze.md) (22) | Closing gel (4 + Grappled 1) | Shed the Grasp | Clinging Recoil | Keep closing gel and anti-grapple escape as separate directions of control. Retaliation punishes contact. |
| [Gelatinous Cube](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/gelatinous-cube.md) (21) | Enveloping gel (5 + Grappled 1) | Shed the Grasp | Clinging Recoil | Use the gel to establish a hold and Shed when the cube is itself pinned. Keep the slow Reaction legible as contact only. |
| [Mire Ooze](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/mire-ooze.md) (11) | Clinging sludge (3 + Pull 1) | Shed the Grasp | Clinging Recoil | Keep the pull as this lesser ooze’s hook compared with full grapplers. Shared moves are enough. |
| [Ochre Jelly](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/ochre-jelly.md) (16) | Amber lash (4 + Grappled 1) | Shed the Grasp | Clinging Recoil | Keep amber grapple and escape. Treat any split as encounter dressing or an independently budgeted creature. |

### Vampires

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Vampire Courtier](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/blood-courtier.md) (47) | Life-drinking bite (7 + Recover up to 1 HP actually drained) | Borrowed Face | Recoil into Shadow | Keep bite and its small recovery capped by actual drain. Face and shadow recoil make an infiltrator and escape threat. |
| [Vampire Spawn](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/vampire-spawn.md) (24) | Famished bite (4 + Restore up to 1 HP from HP lost by a living target) | Slip Through Shadow | Recoil into Shadow | Keep bite as the resource-independent attack. Shadow movement and recoil reinforce withdrawal when the prey can answer it. |

### Skeletons

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Skeleton Archer](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/bone-archer.md) (7) | Dusty arrow (3) | Study the Opening | Fall to Pieces | Keep ranged shot and setup. Falling to Pieces remains a real trade because Prone threatens line and movement. · `summon-bone-archer` |
| [Skeleton Colossus](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/bone-colossus.md) (48) | Ossuary sweep (6 + Push each 2) | Set the Frame | Fall to Pieces | Keep the large arc sweep, brace and costly collapse. Its reach wants clear markers on large grids. · `summon-bone-colossus` |
| [Skeleton Sentry](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/bone-sentry.md) (8) | Old sword (3) | — | Fall to Pieces | Keep simple sword and one brittle-body trade. The low-CV guard does not need an opener. · `summon-bone-sentry` |
| [Skeleton Champion](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/skeleton-champion.md) (25) | Notched sword (5 + Bleeding 1); Driving strike (4 + Push 1) | — | Shield Hunker | Keep bleed and a weaker shove alternative. Its raised shield distinguishes it from collapse-first lesser skeletons. · `summon-skeleton-champion` |
| [Skeleton Giant](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/skeleton-giant.md) (30) | Broken gatebeam (6 + Push 1) | Rattle of the Grave | Fall to Pieces | Keep gatebeam sweep and Rattle to set up the fear scene. Falling to Pieces should matter only against the triggering hit. · `summon-skeleton-giant` |
| [Skeleton Horse](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/skeleton-horse.md) (16) | Iron-shod hooves (4 + Push 1) | Driving Stride | Fall to Pieces | Keep hoof push and a trained stride, trading momentum for temporary resistance when it falls apart. · `summon-skeleton-horse` |

### Fey

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Briar Knight](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/briar-knight.md) (21) | Briar spear (4 + Push 1) | Root the Stance | Barbed Recoil, Shield Hunker | Keep plant spear and root stance. Choose weapon defense or thorn retaliation through their printed timing. · `summon-briar-knight` |
| [Harbor Siren](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/harbor-siren.md) (17) | Undertow song † (3 + Dazed 1) | Keep the Rhythm, Sound the Depths | — | Keep the song and distinct tune/water choices. Use the voice as the focus and require hearing if retaining spell classification. · `summon-harbor-siren` |
| [Hearth Brownie](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/hearth-brownie.md) (5) | Wooden spoon (2) | Helping hands | — | Keep the spoon fallback and support action. A Reaction would distract from the helper’s role. · `summon-hearth-brownie` |
| [Hedge Sprite](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/hedge-sprite.md) (5) | Thorn dart (2) | Stalking Step | Flicker Aside, Slip the Rush | Keep ranged thorn point and cover approach. Flicker and Slip remain alternatives when their separate triggers overlap. · `summon-hedge-sprite` |
| [Moon Hart](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/moon-hart.md) (28) | Moonlit antlers (5 + Push 1); Battle Mending † | Warding Light | Sheltering Light | Keep antlers for later turns after two paid mends. Preserve the printed antler focus and use Sheltering Light to protect the ward separately. · `summon-moon-hart` |
| [Reed Piper](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/reed-piper.md) (15) | Bewildering note † (3 + Dazed 1) | Keep the Rhythm | — | Keep Bewildering Note and Rhythm as the piper’s defining choices. Name the reed as the focus and preserve the hearing requirement. · `summon-reed-piper` |
| [Thorn Queen](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/thorn-queen.md) (40) | Root snare † (0 + Difficult terrain until next turn; Slowed 1); Thorn lash (7) | Weave the Roots | Barbed Recoil | Keep the lash and price a Root Snare that blocks pursuit. Use Weave the Roots for local setup between costly casts. |

### Giants and trolls

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Bridge Troll](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/bridge-troll.md) (24) | Bridge club (5 + Push 1) | — | — | Keep the club and bridge displacement. Regeneration already supplies the iconic trick and merits encounter-side counterplay on the card. |
| [Cloud Giant](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/cloud-giant.md) (39) | Cloudstone mace (7 + Push 1); Thrown stone (5) | Draw a Veil | — | Keep the mace and stone fallback. Draw a Veil supports the cloud identity without extra interference. |
| [Cyclops](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/cyclops.md) (34) | Stone-brow axe (7); Thrown stone (5) | Study the Opening | Seen It Already | Keep the axe and stone fallback, with foresight after choosing the opening. Use sight limits at the table. |
| [Ettin](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/ettin.md) (61) | Quarreling clubs (7 + Push 1); Thrown stone (5) | Divided Watch | Second Head Watches | Keep clubs up close and stone across a gap. Divided Watch and the extra reach to provoke support the two-head premise. |
| [Fire Giant](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/fire-giant.md) (59) | Forge hammer (9 + Burning 1); Thrown stone (5) | Scatter Embers | Bat Aside the Missile | Keep burning hammer and stone fallback. Embers provide area influence with one missile deflection against ranged pressure. |
| [Frost Giant](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/frost-giant.md) (47) | Rimed axe (8 + Freezing 1); Thrown stone (5) | Plant the Weight | Bat Aside the Missile | Keep axe and distance stone. The braced stance and missile defense suit a giant that owns a lane. |
| [Hill Giant](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/hill-giant.md) (31) | Uprooted tree (7 + Push 1); Thrown stone (5) | Scatter Stones | Bat Aside the Missile | Keep tree sweep and stone throw. Scatter Stones makes rough approach ground while deflection protects at range. |
| [Stone Giant](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/stone-giant.md) (41) | Thrown boulder (8 + Push 1); Stone staff (6); Clearing shove (4 + push 4) | Plant the Weight | Bat Aside the Missile | Make the boulder the first choice across distance and shove the closer’s answer. Plant and deflection keep the boulder lane. |
| [Storm Giant](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/storm-giant.md) (66) | Storm-crowned spear (9 + Dazed 1); Thrown stone (5) | Thunderclap | Thunderous Answer | Keep the spear as control and ranged stone when out of reach. Thunderclap and Thunderous Answer need separate timing. |

### Mortal communities

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Bugbear Ambusher](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/bugbear-ambusher.md) (26) | Weighted cudgel (5 + Dazed 1) | Measured Step | — | Keep the weighted club and Measured Step for the ambush. An evade Reaction would dilute the heavy hit-and-hold role. |
| [Deep Elf Webweaver](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/deep-elf-webweaver.md) (14) | Silken needle (3 + Poisoned 1) | Silken Scuttle, Lay a Silken Path | — | Keep web placement and web movement ordered and distinct. Poison needle is gear pressure and does not need SP. |
| [Gnoll Bonecaller](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/gnoll-bonecaller.md) (18) | Ancestor's warning (4 + Frightened 1 of this creature) | Keep the Rhythm | Rally at the Blow | Keep the warning as a fear attack and tune as ally setup. The Bonecaller title confers no summoning action. |
| [Gnoll Tracker](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/gnoll-tracker.md) (14) | Running spear (4 + Bleeding 1) | Read the Blood Trail | Follow the Pack | Keep running spear and blood scent for prey pursuit. Pack movement should remain contingent on an ally. |
| [Lizardfolk Reedguard](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/lizardfolk-reedguard.md) (22) | Reed-barbed spear (5 + Grappled 1) | Sound the Depths | — | Keep grasping reed spear with water reposition. Resolving the hold uses the shared close-quarters rules. |
| [Lizardfolk Starspeaker](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/lizardfolk-starspeaker.md) (17) | Falling star † (4 + Blinded 1) | Ride the Current | Spell Screen | Keep a limited glare and swim reposition. Spell Screen supports the caster while the priced glare creates use decisions. |
| [Merfolk Tideguard](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/merfolk-tideguard.md) (19) | Tide fork (5 + Pull 1) | Ride the Current | — | Keep tide fork pull and current movement. Use legal pull paths to defend a water lane. |

### Mind and cavern horrors

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Cavern Lurker](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/cavern-lurker.md) (29) | Hanging tendril (5 + Pull 1) | Become Still | Hook the Retreat | Keep hanging pull and motionless ambush. Hook the Retreat extends lane control only within its own trigger. |
| [Chorus Maw](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/chorus-maw.md) (41) | Many-mouthed chorus (6 + Dazed 1) | Follow the Echo | — | Keep area Daze and Echo. Test the chorus with its mandatory pause before adding a Reaction. |
| [Faceless Envoy](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/faceless-envoy.md) (22) | Unmaking touch (5 + Blinded 1) | Wear a Borrowed Face | — | Keep blind touch as a brief attack effect. Borrowed Face provides infiltration outside a fight and is not a spell slot. |
| [Rust Eater](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/rust-eater.md) (16) | Oxide feelers (4 + Slowed 1) | Corrosive Smear | Clinging Recoil | Keep slow and corrosion as a route tax. Clinging Recoil should not harm equipment. |
| [Starless Oracle](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/starless-oracle.md) (29) | Future shock † (5 + Dazed 1) | Study the Opening | Seen It Already | Keep Future Shock as the defining spell. Study and foresight already cover predictive setup and defense. |
| [Thought Leech](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/thought-leech.md) (20) | Borrowed memory (4 + Dazed 1) | Borrow a Voice | — | Keep memory theft as innate contact pressure. Borrowed voice adds front-end deception instead of another attack. |

### Legendary people

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Centaur Scout](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/centaur-scout.md) (18) | Running bow (5 + Slowed 1) | Measured Step | — | Keep the bow’s slowing shot and measured positioning. Four feet justify movement, not a free ride disengage. |
| [Medusa](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/medusa.md) (31) | Stoneward gaze (5) | Study the Opening | Warning Hiss | Keep the gaze and its eye counterplay distinct from Stone Stare. Warning Hiss telegraphs pressure and buys one response. |

### Ghouls and ghasts

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Crypt Ghoul](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/crypt-ghoul.md) (18) | Raking claws (4 + Bleeding 1); Grave touch (3) | Rattle of the Grave, Shambling Advance | — | Keep claw bleed and the touch alternative for a grave fight. Choose Rattle or Shamble by spacing. · `summon-crypt-ghoul` |
| [Ghast](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/ghast.md) (25) | Graveyard claws (5) | Grave Stench | — | Keep damage claws plus stench setup for ghoulish area pressure. Test that stench has a meaningful counterplay on a cramped map. · `summon-ghast` |

### Celestial guides and champions

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Dawn Emissary](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/dawn-emissary.md) (34) | Dawn blade (6); Battle Mending † | Warding Light | Sheltering Light | Keep dawn blade as fallback to two paid mends. Warding and Sheltering defend the same ally through separate actions. |
| [Gate Archon](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/gate-archon.md) (51) | Threshold hammer (7 + Push 1) | Mark the Boundary | Sheltering Light | Keep the hammer and threshold marking. Sheltering protects one ally while the hammer opens space. |
| [Lantern Angel](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/lantern-angel.md) (16) | Guiding ray (3 + Blinded 1) | Guide the Light, Warding Light | Sheltering Light | Keep blinding ray and choose light-guidance or protection for the Maneuver. Sheltering supports the escort motif. |
| [Sword Angel](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/sword-angel.md) (53) | Merciful edge (7 + Push 1) | — | Turn the Blade, Shield Hunker | Keep pushing sword and a choice between shield and weapon defense. A divine strike does not require spellbook access. |

### Fey — classic

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Dryad](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/dryad.md) (17) | Thorn-wrapped staff (4 + Grappled 1) | Weave the Roots | — | Keep the staff grip within her root-mediated territory. Weave supplies area control without a separate paid snare. · `summon-dryad` |
| [Redcap](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/redcap.md) (22) | Iron-heeled kick (5 + Bleeding 1) | Shoulder Through | Break the Approach | Keep aggressive kick and lane mobility. Break the Approach suits a small brutal guardian. · `summon-redcap` |
| [Satyr](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/satyr.md) (16) | Bewildering reed (3 + Dazed 1) | Keep the Rhythm | — | Keep reed tune as innate performance with pitch and hearing counterplay. Use Rhythm to preview the disturbance. · `summon-satyr` |
| [Unicorn](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/unicorn.md) (25) | Silver horn (5 + Push 1) | Warding Light | Sheltering Light | Keep horn shove and both protection windows. Healing would be a new role and cost rather than assumed lore. · `summon-unicorn` |

### Plants and fungi

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Giant Flytrap](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/giant-flytrap.md) (23) | Closing leaf-jaws (5 + Grappled 1) | Weave the Roots | Hook the Retreat | Keep closing jaws and roots with retreat interception. Preserve a route outside the plant’s range. |
| [Old Root Guardian](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/old-root-guardian.md) (60) | Branch sweep (7 + Push each 2); Root snare † (0 + Difficult terrain until next turn; Slowed 1) | Weave the Roots | — | Keep branch sweep for adjacent threats and price area snare. Weave gives a lower-stakes setup between costly casts. |
| [Shambling Mound](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/shambling-mound.md) (41) | Root-and-reed embrace (7 + Grappled 1) | Spore Curtain, Weave the Roots | — | Keep the grapple-led embrace and choose spores or roots as terrain dictates. No Reaction needed for its two setup choices. |
| [Spore Shepherd](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/spore-shepherd.md) (13) | Spore cloud (2 + Poisoned 1) | Spore Curtain | — | Keep poisonous cloud and curtain as attack and setup. Track the printed area to avoid involuntary double pressure. |
| [Thorn Lurker](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/thorn-lurker.md) (20) | Hooked vine (4 + Pull 1); Root grip (2 + Grappled 1) | Weave the Roots | Hook the Retreat, Barbed Recoil | Keep displacement toward the grip and the two Reaction timings. Test choosing contact damage or retreat interception. |
| [Walking Thorn](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/walking-thorn.md) (19) | Barbed branch (4 + Bleeding 1) | Scatter Thorns | Barbed Recoil | Keep bleed, scattered thorns and adjacency retaliation. Keep one vulnerable ranged approach open. |

### Goblins

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Goblin Boss](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/goblin-boss.md) (21) | Borrowed officer's blade (5) | Make Room | Rally at the Blow | Keep the blade credible and Make Room/Rally as authority. Base leadership on allies that can actually hear or move. |
| [Goblin Firestarter](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/goblin-firestarter.md) (11) | Bottled spark (3 + Burning 1) | Scatter Embers | — | Keep bottle attack and embers as consumable fiction. No SP handling needed. |
| [Goblin Rattlechanter](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/goblin-rattlechanter.md) (13) | Tin-pan refrain (3 + Dazed 1) | Keep the Rhythm | Rally at the Blow | Keep refrain and rhythm to sustain the band’s noise. Rally gives the chanter a leadership window distinct from its Daze. |
| [Goblin Scrapper](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/goblin-scrapper.md) (8) | Scrap knife (3) | Roll Away | Slip the Rush | Keep knife, Roll Away and Slip as the basic skirmisher kit. Test whether cramped maps leave a legal destination. |
| [Goblin Smoke Slinger](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/goblin-smoke-slinger.md) (10) | Sling stone (3) | Smoke pots | Slip the Rush | Keep stones as repeatable pressure and smoke as sight-line change. Slip gives the slinger one answer to pursuit. |
| [Goblin Spearhand](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/goblin-spearhand.md) (9) | Patchwork spear (3 + Push 1) | Roll Away | — | Keep the spear as distance-setting and Roll Away as escape. Entering reach can still matter through ordinary Opportunity. |

### Hags

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Green Hag](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/green-hag.md) (22) | Briar-black nails (5 + Poisoned 1) | Wear a Borrowed Face | Reproach the Caster | Keep poison nails as innate and borrowed face as a disguise. Reproach is conditional backlash, not an active curse. |
| [Night Hag](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/night-hag.md) (34) | Dream needle (5 + Dazed 1) | Slip Through Shadow | Reproach the Caster | Keep dream needle as innate night magic with shadow mobility. A ritual or learned dream spell would need a separately scoped scenario. |
| [Sea Hag](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/sea-hag.md) (23) | Drowned reflection (5 + Frightened 1 of this creature) | Ride the Current | Spell Screen | Keep reflection as one fear attack with water reposition and anti-spell defense. Clarify the reflection’s line requirements in the playtest. |

### Ogres

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Hill Ogre](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/hill-ogre.md) (20) | Timber club (5 + Push 1); Hurl aside (3 + push 3) | Threatening Roar | Bat Aside the Missile | Keep club damage or low-damage strong shove by position. Roar and missile deflect reinforce a large bully. |
| [Ogre Glutton](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/ogre-glutton.md) (27) | Cavernous bite (6 + Grappled 1); Thrown stone (5) | Grave Stench | — | Keep the grapple bite and stone at distance. Stench makes clustering near it a visible risk. |
| [Ogre Hookhand](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/ogre-hookhand.md) (27) | Long iron hook (6 + Pull 1); Thrown stone (5) | Plant the Weight | Hook the Retreat | Keep long hook and retreat interception. Plant lets the ogre hold the angle while prey can attack from another route. |
| [Ogre Taskmaster](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/ogre-taskmaster.md) (42) | Chain-wrapped club (8); Thrown stone (5) | Make Room | Rally at the Blow | Keep club and stone as fallbacks for the crew leader. Make Room and Rally need followers for full value. |

### Hobgoblins

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Hobgoblin Longbow](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/hobgoblin-longbow.md) (17) | Measured arrow (5 + Slowed 1) | Measured Step | — | Keep slowing measured fire and a selective reposition. Screen support should come from a shieldguard. |
| [Hobgoblin Marshal](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/hobgoblin-marshal.md) (31) | Command saber (6 + Push 1) | Make Room | Rally at the Blow | Keep push with a maneuver for a willing soldier and reactive rally. Do not budget these as solo strengths. |
| [Hobgoblin Shieldguard](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/hobgoblin-shieldguard.md) (22) | Ranked spear (4 + Push 1) | — | Cover a Companion, Shield Hunker | Keep spear lane pressure and the two shield uses. Retain Defend as default Maneuver. |

### Kobolds

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Kobold Emberkeeper](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/kobold-emberkeeper.md) (13) | Hearth coal † (4 + Burning 1) | Scatter Embers | — | Use Hearth Coal as its 1 SP attack, with ground embers as separate setup. |
| [Kobold Trapkeeper](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/kobold-trapkeeper.md) (7) | Dart (3) | Scatter caltrops | — | Keep dart and scatter. The printed caltrops are its trap kit; encounter traps are budgeted separately. |
| [Kobold Tunnel Scout](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/kobold-tunnel-scout.md) (10) | Corner-shot dart (3 + Slowed 1) | Tunnel Scamper | Slip the Rush | Keep a corner shot and both escape windows. Make the wall and provoking enemy legible. |

### Mummies

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Mummy King](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/mummy-king.md) (48) | Scepter of the last court (8 + Frightened 1 of this creature) | Make Room | Rally at the Blow, Clinging Recoil | Keep scepter fear and court orders with two possible Reactions. Test it with subjects before changing the solo damage. |
| [Mummy](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/mummy.md) (31) | Resin-bound grasp (5 + Grappled 1); Driving strike (4 + Push 1) | Rattle of the Grave | Clinging Recoil | Keep resin grip with a push alternative. Rattle and clinging support a slow contact threat. · `summon-mummy` |

### Orcs

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Orc Outrider](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/orc-outrider.md) (12) | Clearing stroke (4 + Push 1) | Study the Opening | — | Keep a clearing push for mounted scouting scenes. Study gives the outrider a deliberate first attack. |
| [Orc Shieldbreaker](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/orc-shieldbreaker.md) (21) | Hooked axe (5 + Push 1) | Shoulder Through | — | Keep Hooked Axe and a closing movement option. Test whether the push alone communicates shieldbreaking; trial a target-dependent shield rider before adding damage. |
| [Orc Warcaller](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/orc-warcaller.md) (20) | Thunder staff (4 + Dazed 1) | Keep the Rhythm | Rally at the Blow | Keep staff Daze, Rhythm, and the rally Reaction. They convey a chief’s morale pressure without adding more orders. |

### Zombies

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Plague Zombie](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/plague-zombie.md) (12) | Grave-soaked hands (3 + Poisoned 1) | Grave Stench | Clinging Recoil | Keep poison and stench area pressure, with recoil only after damage. Preserve common resistance as counterplay. · `summon-plague-zombie` |
| [Zombie Shambler](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/restless-corpse.md) (9) | Clutching hands (2 + Grappled 1) | Shambling Advance | Clinging Recoil | Keep the grip, prospective chase bonus and sticky response. Avoid a second grapple from a Reaction. · `summon-restless-corpse` |
| [Zombie Brute](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/zombie-brute.md) (24) | Deadweight slam (5) | Shoulder Through | Clinging Recoil | Keep the slam and approach movement. The one sticky response supports an adjacent bruiser. · `summon-zombie-brute` |

### Werecreatures

| Creature (CV) | Defining Main and other Mains | Distinctive Maneuvers | Distinctive Reactions | Action decision and summon profile |
| --- | --- | --- | --- | --- |
| [Werebear](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/werebear.md) (29) | Heavy forepaw (6 + Push 1) | Change Guise | Shelter the Young | Keep forepaw control and protection of young. Change Guise serves the scene and occupies the Maneuver when used. |
| [Wererat](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/wererat.md) (15) | Sewer knife (4 + Poisoned 1) | Change Guise | Slip the Rush | Keep poison knife, disguise and escape. Confirm a legal retreat square on crowded sewer maps. |
| [Werewolf](https://github.com/bruceamoser/deeds-of-legend/blob/bc90c23/design/bestiary/creatures/werewolf.md) (26) | Hunting claws (5 + Bleeding 1) | Change Guise | Follow the Pack | Keep bleeding claws and pack response. Change Guise is encounter positioning and applies as printed. |

† Spell-labelled Main with a decision in the casting table.
