# The World of Svellheim

Svellheim has entered its third year without a thaw. Follow the Ormá from the high passes to the southern ports, walk the streets of Hrafnborg, or open a cairn and meet the dead who guard it. This setting module works in a Deeds of Legend world on Foundry Virtual Tabletop.

![The painted world map of Svellheim](assets/maps/svellheim-painted-atlas.webp)

## Install and open the atlas

1. Install Deeds of Legend 3.8.0 or later and create or open a world using that system. The system’s Foundry package ID is `heroes-of-legend`. The module targets Foundry V14, build 370 or later in the V14 series. [Deeds of Legend system](https://github.com/bruceamoser/deeds-of-legend-foundry)
2. From Foundry Setup, open **Add-on Modules → Install Module**, paste the manifest URL below and select **Install**.

   ```text
   https://github.com/bruceamoser/Svellheim-Deeds-of-Legend/releases/latest/download/module.json
   ```

3. Enter the world as GM and enable **The World of Svellheim** under **Manage Modules**.
4. In **Compendium Packs**, open **Svellheim • World Atlas**, open **The World of Svellheim** and import it with all content selected. Foundry uses its Adventure importer to bring in the maps and their journal targets together. Reimporting can overwrite local edits to the imported documents.
5. Open **Scenes → Svellheim → Svellheim** to view the world map. Activate the scene to show it to the table. Enable map-note display in the canvas controls and double-click a pin to open its journal page. The city and precinct scenes work the same way.

## At the table

| Scene | Pins | What opens |
| --- | ---: | --- |
| Svellheim | 58 | Town profiles, regional gazetteer pages and individual landmark or waterway entries |
| Hrafnborg | 32 | The street directory, from Harald’s Great Hall to the working harbor |
| The Ever-Ember Precinct | 8 | The shrine, warming shelf, grove and adjacent courtyards |

The eleven journals contain 147 pages. They cover the Age of Embers, the two great wars, the ten peoples, geography, settlements, worship, factions, languages and the calendar. The lake landings are approximate. The gazetteer records the traditions of Vanaheim’s Joy and the Green Heart without assigning them exact pins.

Every settlement in **Cities and Towns** has an illustration. The main gate, tannery postern and Chain-Boom also have pictures on their Hrafnborg map pins. The regional maps retain their labels for use at the table.

**Svellheim • Bestiary** holds 48 native Deeds creature Actors. Drag an Actor from the pack onto an encounter scene or import it into the Actors directory. The roster includes the barrow-dead, Rot creatures, regional beasts, guardians, Chainwardens and Pale Maw troops. Each creature has a full-length portrait and a separately cropped transparent subject for Foundry’s dynamic token ring. Each sheet carries its own combat profile, defense outcomes and setting lore. Resolve specialty text at the table. The printed CVs are estimates based on the Deeds profiles used for the adaptations.

## Resume the campaign at the Great Green

Open **Compendium Packs → Svellheim • Campaign Journals → The Great Green — Start Here**. Kaelen has agreed to go home with the company. Her name in the text opens her sheet. Import the journal into your world to write down the terms the company gave her and where the next session ends.

**Svellheim • Campaign Actors** holds 57 native Deeds Actors sorted by where the GM will need them. Start in **The Great Green** for Kaelen, Grénvörðr, the tree spirits and Orri. **The Road to Hrafnborg** covers Greyfen and the warning about the hound. **The First Siege** includes the gate crew, the royal household, the dead captain and his soldiers. The remaining folders cover Stairwatch, the northern journey and Grafvitnir’s three forms. Use one form at a time.

Drag an Actor from the pack onto a scene or import its sheet into the Actors directory. Named allies keep their HP and SP across linked tokens. Reusable creatures such as the tree spirits have independent tokens. All 57 campaign Actors have illustrated portraits and masked tokens. The first journal shows Kaelen’s washing line in the Great Green. The second shows the crossing at Greyfen. Both campaign packs are GM-only by default and can be used in a world that already has the atlas.

Kaelen and Lew are level-3 Deeds characters controlled by the GM. Open either name in **The Great Green — Start Here**. Kaelen is a Human Shepherd with Steady Voice, Triage, standard Restoration and Medicine abilities, and Fire Bolt. Lew is a Halfling Shadow with Fast Talk, Read the Room and the standard Locate Creature ritual. His amber eye describes how he casts that ritual. Kaelen’s reading of the wounded root remains a story scene in her biography.

If your world already has either companion as a creature Actor, right-click that old Actor in the **Actors** directory and choose **Import level 3 character companion**. Confirm to create a separate world Actor with a fresh ID and the pack’s starting HP, SP and equipment. If the option is absent, import the character from **Svellheim • Campaign Actors** as a new copy. Keep your old Actor for its edited biography, equipment, effects, ownership and current resources. Transfer any campaign state you want to carry forward by hand, including current HP/SP if switching mid-adventure. Place the new character’s linked token on scenes when ready. Existing scene tokens, combatants, hotbar or journal links to the old world Actor still use that Actor. Finish the encounter before replacing its tokens. The campaign journal links to the compendium retain their existing destinations.

For a previously imported Actor, right-click its entry in the world Actors directory and choose **Refresh compendium artwork**. This applies the new default art to the prototype and its placed tokens, preserving custom pictures and ring subjects. The command also supports creatures imported from the core Deeds bestiary when the installed system includes token subjects.

The atlas uses seven Svellheim symbols for its map pins. To update an existing map, right-click it in the Scenes directory and choose **Refresh Svellheim map pins**. This keeps pins you moved, renamed or gave custom artwork.

## Show a location to the players

Open **Svellheim • Campaign Journals → Greyfen and Hrafnborg** for ten views along the road home, including all three entrances to the city. **Across Svellheim** has the other twenty paintings, from the washing line in the Great Green to the city under the glacier. Every picture is a native Foundry image page.

Right-click the page in the journal’s contents, choose **Show Players**, and leave **Show Image Only** checked. The GM can choose who sees it and whether to show the title or caption. Both journals work directly from the compendium in an ongoing campaign.

Previously imported journals keep your session notes. Replaced illustrations load at their original paths. Open the compendium copies to see pictures newly added to the text.

## Sources and development

The current illustrated gazetteer supplies the setting text, maps, placement register and Hrafnborg directory. The older Entities module supplies the creature identities. The combat adaptations use Deeds of Legend 3.7.4 as their mechanical reference. Each Actor identifies its reference profile and revised CV worksheet in the design notes. The seven spellcasting creatures track their own SP on the creature sheet. [Gazetteer source](https://github.com/bruceamoser/svellheim-gazetteer/tree/f57db8275e65ea98f10fd7b7030e280edab352bc) · [Legacy bestiary](https://github.com/bruceamoser/Svellheim-Entities/tree/173f5c57b0713ce4a134ad3f4e0649740f6be050) · [Deeds system release](https://github.com/bruceamoser/deeds-of-legend-foundry/releases/tag/v3.7.4)

Use Node.js 22 or newer and the `zip` command. Build from the repository root.

```sh
npm ci
npm run build
```

The installable archive is `dist/svellheim-deeds-of-legend.zip`. Edit journal Markdown in `content/gazetteer`, map coordinates and note targets in `content/maps`, and native Actor documents in `content/bestiary` and `content/campaign-actors`. Campaign journal Markdown lives in `content/campaign-journals`. The build checks that every map note resolves to a journal page and that journal artwork is present.

The campaign sheets use the current Gathering manuscript for the trip home and the first siege, and the earlier Svellheim Acts and Entities for later foes and allies. Their Deeds combat statistics are playtest values. [The Gathering manuscript](https://github.com/bruceamoser/svellheim-gazetteer/tree/f57db8275e65ea98f10fd7b7030e280edab352bc/campaign/the-gathering)

Run `python3 scripts/audit-cv-current.py --campaign` to check the campaign profiles.

## Bestiary review

The action review describes all 48 Svellheim creatures, including changes to their Main actions, maneuvers, reactions and CVs. The companion review covers all 192 core creatures. [Svellheim review](review/svellheim-action-review.md) · [Core action review](review/deeds-action-review.md) · [HP, SP and CV benchmarks](review/cv-audit.md)

### Rebuilding the companion character sources

Edit the native Workshop choices in `content/companion-builds`. Run `node scripts/compile-companions.mjs /path/to/deeds-of-legend-foundry` against the compatible Deeds system checkout and commit the resulting `content/campaign-actors` records with the drafts. Omit the path to use the sibling checkout. The compiler runs the system’s portable import and Workshop catalog, records its rules source in the native receipt, and retains the existing IDs, campaign folders, GM ownership and token art. Start with the same pinned system revision as the shipped build. `node scripts/compile-companions.mjs --check /path/to/deeds-of-legend-foundry` verifies that regeneration produces identical sources. Run `node --test tests/companion-import.test.mjs` to check the opt-in import.
