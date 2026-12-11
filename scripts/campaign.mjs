import assert from "node:assert/strict";
import { access, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { compilePack } from "@foundryvtt/foundryvtt-cli";
import { marked } from "marked";
import { checkTokenArt } from "./check-token-art.mjs";

export async function buildCampaign({ manifest, id, temp, output }) {
  const actors = new Map();
  const companions = new Map([["kaelen", "5cd5d729b85dd018"], ["lew", "a92aa1898016be9b"]]);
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
    const slug = path.basename(file, ".json");
    assert.equal(doc.type, companions.has(slug) ? "character" : "creature", doc.name);
    if (companions.has(slug)) {
      const flags = doc.flags["heroes-of-legend"];
      assert.equal(doc._id, companions.get(slug), doc.name);
      assert.equal(flags.development.level, 3, doc.name);
      assert.equal(flags.creationReceipt.status, "complete", doc.name);
      assert.equal(flags.npc.enabled, true, doc.name);
      assert.equal(doc.prototypeToken.actorLink, true, doc.name);
    }
    assert.equal(doc.ownership.default, 0, doc.name);
    await checkTokenArt(doc, "campaign", slug, modulePrefix);
    await access(doc.img.slice(modulePrefix.length));
    assert(!names.has(doc.name), doc.name);
    names.add(doc.name);
    actors.set(slug, doc);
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
  const shareable = new Set();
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
      const page = { _id: pageId, _key: `!journal.pages!${journalId}.${pageId}`, name, sort: (index + 1) * 1000 };
      const tokens = marked.lexer(linked);
      const inline = tokens[0]?.tokens;
      // A standalone illustration becomes a native image page the GM can show to players.
      if (tokens.length === 1 && tokens[0].type === "paragraph" && inline.length === 1 && inline[0].type === "image") {
        return { ...page, type: "image", src: inline[0].href, image: { caption: inline[0].text } };
      }
      return { ...page, type: "text", text: { format: 1, content: marked.parser(tokens) } };
    });
    for (const page of pages) {
      const images = page.type === "image" ? [page.src] :
        Array.from(page.text.content.matchAll(/<img[^>]* src="([^"]+)"/g), match => match[1]);
      for (const image of images) {
        assert(image.startsWith(modulePrefix), image);
        await access(image.slice(modulePrefix.length));
        if (page.type === "image") shareable.add(image);
      }
    }
    assert.equal(new Set(pages.map(p => p._id)).size, pages.length);
    const doc = { _id: journalId, _key: `!journal!${journalId}`, name: heading.slice(2).trim(), pages,
      ownership: { default: 0 } };
    await writeFile(path.join(journalDir, slug + ".json"), JSON.stringify(doc));
  }

  // Every setting painting also needs a page the GM can share without the nearby notes.
  for (const file of await readdir("assets/artwork", { recursive: true })) {
    const relative = file.split(path.sep).join("/");
    if (!relative.endsWith(".webp") || relative.startsWith("peoples/")) continue;
    assert(shareable.has(`${modulePrefix}assets/artwork/${relative}`), `Missing location handout for ${relative}`);
  }

  await compilePack("content/campaign-actors", path.join(output, "packs/campaign-actors"));
  await compilePack(journalDir, path.join(output, "packs/campaign-journals"));
  console.log(`Built ${actors.size} campaign Actors in ${folders.size} folders and ${journalFiles.length} GM journals.`);
}
