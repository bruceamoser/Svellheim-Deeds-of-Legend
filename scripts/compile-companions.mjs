import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const moduleRoot = fileURLToPath(new URL("../", import.meta.url));
const read = async file => JSON.parse(await readFile(file, "utf8"));
const args = process.argv.slice(2);
const systemRoot = path.resolve(args.find(arg => arg !== "--check") ?? path.join(moduleRoot, "../deeds-of-legend-foundry"));
const load = file => import(pathToFileURL(path.join(systemRoot, "src", file)).href);
const { workshopCatalogs } = await load("rules/workshop-forge-catalog.mjs");
const { applyForgePlaytest } = await load("rules/forge-playtest-catalog.mjs");
const { readPortableCharacter, PORTABLE_FORMAT } = await load("rules/portable-character.mjs");
const { buildPortableActorSource } = await load("services/portable-actor-import.mjs");
const [choices, inventory, wounds, forge, references] = await Promise.all(
  ["choices", "inventory", "wounds", "forge", "forge-references"].map(name =>
    read(path.join(systemRoot, "static/data", name + ".json")))
);
const current = applyForgePlaytest(forge, references);
const catalogs = workshopCatalogs(choices, inventory, wounds, current.forge, current.references);
catalogs.inventory.currentActions = current.forge.basicActions;
const languages = { definitions: catalogs.languages };
const systemId = "heroes-of-legend";

for (const slug of ["kaelen", "lew"]) {
  const actorPath = path.join(moduleRoot, "content/campaign-actors", slug + ".json");
  const draft = await read(path.join(moduleRoot, "content/companion-builds", slug + ".json"));
  const skin = await read(actorPath);
  const portable = { format: PORTABLE_FORMAT, schemaVersion: 7, sourceCommit: catalogs.commit, draft };
  const { preview } = readPortableCharacter(portable, catalogs, languages.definitions);
  assert(preview.valid, draft.name + ": " + JSON.stringify(preview.errors));
  let nextId = 0;
  // The system importer uses these two Foundry utilities during serialization.
  globalThis.foundry = { utils: {
    randomID: () => createHash("sha256").update(skin._id + "/" + nextId++).digest("hex").slice(0, 16),
    expandObject(flat) {
      const root = {};
      for (const [key, value] of Object.entries(flat)) {
        const parts = key.split(".");
        let target = root;
        for (const part of parts.slice(0, -1)) target = target[part] ??= {};
        target[parts.at(-1)] = value;
      }
      return root;
    },
  } };
  const source = buildPortableActorSource(portable, catalogs, languages);
  const compiled = {
    _key: skin._key, _id: skin._id, ...source, img: skin.img, folder: skin.folder, ownership: skin.ownership,
    prototypeToken: {
      ...skin.prototypeToken,
      width: source.prototypeToken.width ?? 1,
      height: source.prototypeToken.height ?? 1,
      actorLink: true,
    },
  };
  for (const [field, collection] of [["items", "items"], ["effects", "effects"]]) {
    for (const embedded of compiled[field]) {
      embedded._key = `!actors.${collection}!${compiled._id}.${embedded._id}`;
    }
  }
  compiled.flags[systemId].npc = { enabled: true };
  assert.equal(compiled.type, "character");
  assert.equal(compiled.flags[systemId].development.level, 3);
  const output = JSON.stringify(compiled, null, 2) + "\n";
  if (args.includes("--check")) {
    assert.equal(await readFile(actorPath, "utf8"), output, slug + " Actor needs regeneration");
  } else {
    await writeFile(actorPath, output);
  }
  console.log(compiled.name, compiled.flags[systemId].development.level, compiled.system.health, compiled.system.sp);
}
