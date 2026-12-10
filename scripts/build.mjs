import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { access, cp, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { compilePack } from "@foundryvtt/foundryvtt-cli";
import { marked } from "marked";
import { checkTokenArt } from "./check-token-art.mjs";
import { buildCampaign } from "./campaign.mjs";

process.chdir(fileURLToPath(new URL("../", import.meta.url)));
const json = async file => JSON.parse(await readFile(file, "utf8"));
const manifest = await json("module.json");
const assetPrefix = `modules/${manifest.id}/`;
const output = path.resolve("dist", manifest.id);
const id = (...keys) => createHash("sha256").update([manifest.id, ...keys].join("/")).digest("hex").slice(0, 16);
const folder = type => ({ _id: id("folder", type), type, name: "Svellheim", sorting: "m", color: "#375565" });
const journalFolder = folder("JournalEntry");
const sceneFolder = folder("Scene");

const journals = new Map();
const pageId = (slug, title) => id("journal", slug, title);
function linkedPage(slug, title) {
  const journal = journals.get(slug);
  const page = journal?.pages.find(page => page._id === pageId(slug, title));
  assert(page, `Missing journal page: ${slug} / ${title}`);
  return { entryId: journal._id, pageId: page._id };
}

for (const file of (await readdir("content/gazetteer")).sort()) {
  const slug = path.basename(file, ".md");
  const markdown = await readFile(path.join("content/gazetteer", file), "utf8");
  const [heading, ...sections] = markdown.trim().split(/^## /m);
  const [name, ...intro] = heading.replace(/^# /, "").split("\n");
  if (intro.join("\n").trim()) sections.unshift(["Overview", ...intro].join("\n"));
  const pages = sections.map((section, index) => {
    const [title, ...body] = section.split("\n");
    assert(body.join("").trim(), `Empty page: ${slug} / ${title}`);
    return {
      _id: pageId(slug, title), name: title, type: "text", sort: (index + 1) * 1000,
      text: { format: 1, content: marked.parse(body.join("\n").trim()) }
    };
  });
  assert.equal(new Set(pages.map(page => page._id)).size, pages.length);
  journals.set(slug, { _id: id("journal", slug), name, folder: journalFolder._id, pages,
    ownership: { default: 2 }, sort: journals.size * 1000 });
}

for (const journal of journals.values()) {
  for (const page of journal.pages) {
    page.text.content = page.text.content.replace(/\[\[([^|]+)\|([^|]+)\|([^\]]+)\]\]/g, (_, slug, title, label) => {
      const { entryId, pageId } = linkedPage(slug, title);
      return `@UUID[JournalEntry.${entryId}.JournalEntryPage.${pageId}]{${label}}`;
    });
    for (const [, url] of page.text.content.matchAll(/(?:src|href)="([^"]+)"/g)) {
      assert(url.startsWith(assetPrefix), `Unexpected journal asset: ${url}`);
      await access(url.slice(assetPrefix.length));
    }
  }
}

// Foundry uses document versions to decide whether legacy backgrounds need migrating.
const stats = { coreVersion: manifest.compatibility.verified, systemId: "heroes-of-legend", systemVersion: manifest.relationships.systems[0].compatibility.minimum };
const scenes = [];
for (const slug of ["world", "city", "precinct"]) {
  const map = await json(`content/maps/${slug}.json`);
  await access(map.background);
  const level = { _id: id("level", slug), name: map.name, background: { src: assetPrefix + map.background } };
  for (const icon of new Set(map.pins.map(pin => pin.icon))) await access(`assets/icons/atlas/${icon}.svg`);
  const notes = map.pins.map(pin => {
    assert(pin.x >= 0 && pin.x < map.width && pin.y >= 0 && pin.y < map.height, pin.name);
    return { _id: id("note", slug, pin.name), ...linkedPage(pin.journal, pin.page),
      text: pin.name, x: pin.x, y: pin.y, levels: [level._id],
      texture: { src: `${assetPrefix}assets/icons/atlas/${pin.icon}.svg` }, iconSize: 32, fontSize: 22 };
  });
  assert.equal(new Set(notes.map(note => note._id)).size, notes.length);
  scenes.push({
    _stats: stats, _id: id("scene", slug), name: map.name, folder: sceneFolder._id, sort: scenes.length * 1000,
    thumb: level.background.src, width: map.width, height: map.height, padding: 0, grid: { type: 0 }, levels: [level],
    initialLevel: level._id, journal: journals.get(map.journal)._id, notes, tokenVision: false,
    fog: { mode: 0 }, navigation: false, active: false, ownership: { default: 0 }
  });
}
const atlasId = id("atlas");
const atlas = {
  _stats: stats, _key: `!adventures!${atlasId}`, _id: atlasId, name: "The World of Svellheim",
  img: assetPrefix + "assets/maps/world.webp",
  description: "<p>Import the maps and gazetteer together. Open Svellheim in Scenes to explore the world. Open Hrafnborg for the street directory or the Ever-Ember Precinct for the shrine. Double-click any map note to read its entry.</p>",
  folders: [sceneFolder, journalFolder], journal: [...journals.values()], scenes
};

// Check both the full sheet illustration and the masked ring subject.
for (const file of await readdir("content/bestiary")) {
  const actor = await json(path.join("content/bestiary", file));
  const portrait = `assets/bestiary/${path.basename(file, ".json")}.webp`;
  await checkTokenArt(actor, "bestiary", path.basename(file, ".json"), assetPrefix);
  await access(portrait);
}

const temp = await mkdtemp(path.join(tmpdir(), "svellheim-build-"));
try {
  await rm(output, { recursive: true, force: true });
  await mkdir(path.join(output, "packs"), { recursive: true });
  await cp("assets", path.join(output, "assets"), { recursive: true });
  await cp("runtime", path.join(output, "runtime"), { recursive: true });
  await cp("module.json", path.join(output, "module.json"));
  await writeFile(path.join(temp, "atlas.json"), JSON.stringify(atlas));
  await compilePack(temp, path.join(output, "packs/atlas"));
  await compilePack("content/bestiary", path.join(output, "packs/bestiary"));
  await buildCampaign({ manifest, id, temp, output });
  const zip = path.resolve("dist", manifest.id + ".zip");
  await rm(zip, { force: true });
  execFileSync("zip", ["-q", "-r", zip, "module.json", "assets", "packs", "runtime", "-x", "*/LOCK", "*/LOG", "*/LOG.old"], { cwd: output });
  console.log(`Built ${scenes.length} scenes, ${scenes.reduce((n, s) => n + s.notes.length, 0)} linked notes and ${journals.size} journals.`);
} finally {
  await rm(temp, { recursive: true, force: true });
}
