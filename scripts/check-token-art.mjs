import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

// A separate translucent WebP subject lets Foundry supply the ring and background.
export async function checkTokenArt(actor, group, slug, prefix) {
  const subject = `assets/tokens/${group}/${slug}.webp`;
  assert.equal(actor.img, prefix + `assets/${group}/${slug}.webp`, actor.name);
  assert.equal(actor.prototypeToken.texture.src, actor.img, actor.name);
  assert.equal(actor.prototypeToken.ring?.enabled, true, actor.name);
  assert.equal(actor.prototypeToken.ring.subject.scale, 1, actor.name);
  assert.equal(actor.prototypeToken.ring.subject.texture, prefix + subject, actor.name);
  const expected = Math.max(actor.prototypeToken.width, actor.prototypeToken.height) > 1 ? 1024 : 512;
  const bytes = await readFile(subject);
  assert.equal(bytes.toString("ascii", 8, 16), "WEBPVP8X", subject);
  assert(bytes[20] & 0x10, `${subject} needs an alpha channel`);
  assert.equal(bytes.readUIntLE(24, 3) + 1, expected, subject);
  assert.equal(bytes.readUIntLE(27, 3) + 1, expected, subject);
}
