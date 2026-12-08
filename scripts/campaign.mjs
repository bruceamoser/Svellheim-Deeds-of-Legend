import assert from "node:assert/strict";
import { access, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { compilePack } from "@foundryvtt/foundryvtt-cli";
import { marked } from "marked";
import { checkTokenArt } from "./check-token-art.mjs";

export async function buildCampaign({ manifest, id, temp, output }) {
  const actors = new Map();
  const folders = new Set();
  const names = new Set();
  const modulePrefix = `modules/${manifest.id}/`;
  const load = async file => JSON.parse(await readFile(file, "utf8"));
  for (const file of await readdir("content/campaign-actors")) {
    const doc = await load(path.join("content/campaign-actors", file));
    if (doc._key === `!folders!${doc._id}`) {
      assert.equal(doc.type, "Actor");
      assert(!folders.has(doc._id), doc.name);
      folders.add(doc._id);
      continue;
    }
    assert.equal(doc._key, `!actors!${doc._id}`);
    assert.equal(doc.type, "creature", doc.name);
    assert.equal(doc.ownership.default, 0, doc.name);
    await checkTokenArt(doc, "campaign", path.basename(file, ".json"), modulePrefix);
    await access(doc.img.slice(modulePrefix.length));
    assert(!names.has(doc.name), doc.name);
    names.add(doc.name);
    actors.set(path.basename(file, ".json"), doc);
  }
  assert.equal(new Set([...actors.values()].map(a => a._id)).size, actors.size);
  for (const doc of actors.values()) assert(folders.has(doc.folder), doc.name);

  const targets = new Map();
  for (const [slug, doc] of actors) {
    targets.set(slug, `Compendium.${manifest.id}.campaign-actors.Actor.${doc._id}`);
  }
  for (const file of await readdir("content/bestiary")) {
    const doc = await load(path.join("content/bestiary", file));
    targets.set(`bestiary/${path.basename(file, ".json")}`, `Compendium.${manifest.id}.bestiary.Actor.${doc._id}`);
  }

  const journalDir = path.join(temp, "campaign-journals");
  await mkdir(journalDir);
  const journalFiles = await readdir("content/campaign-journals");
  for (const file of journalFiles) {
    const slug = path.basename(file, ".md");
    const markdown = await readFile(path.join("content/campaign-journals", file), "utf8");
    const [heading, ...sections] = markdown.trim().split(/^## /m);
    const journalId = id("campaign-journal", slug);
    assert(heading.startsWith("# ") && sections.length, file);
    const pages = sections.map((section, index) => {
      const [name, ...lines] = section.split("\n");
      const linked = lines.join("\n").trim().replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, (_, target, label) => {
        assert(targets.has(target), `Unknown campaign actor link in ${file}: ${target}`);
        return `@UUID[${targets.get(target)}]{${label}}`;
      });
      assert(linked && !linked.includes("[["), file);
      const pageId = id("campaign-page", slug, name);
      return { _id: pageId, _key: `!journal.pages!${journalId}.${pageId}`, name, type: "text", sort: (index + 1) * 1000,
        text: { format: 1, content: marked.parse(linked) } };
    });
    for (const page of pages) {
      for (const [, image] of page.text.content.matchAll(/<img[^>]* src="([^"]+)"/g)) {
        assert(image.startsWith(modulePrefix), image);
        await access(image.slice(modulePrefix.length));
      }
    }
    assert.equal(new Set(pages.map(p => p._id)).size, pages.length);
    const doc = { _id: journalId, _key: `!journal!${journalId}`, name: heading.slice(2).trim(), pages,
      ownership: { default: 0 } };
    await writeFile(path.join(journalDir, slug + ".json"), JSON.stringify(doc));
  }

  await compilePack("content/campaign-actors", path.join(output, "packs/campaign-actors"));
  await compilePack(journalDir, path.join(output, "packs/campaign-journals"));
  console.log(`Built ${actors.size} campaign Actors in ${folders.size} folders and ${journalFiles.length} GM journals.`);
}
