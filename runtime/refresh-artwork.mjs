const moduleId = "svellheim-deeds-of-legend";
const sources = [
  `Compendium.${moduleId}.campaign-actors.Actor.`,
  `Compendium.${moduleId}.bestiary.Actor.`,
  "Compendium.heroes-of-legend.creatures.Actor."
];

function sourceUuid(actor) {
  const uuid = actor?._stats?.compendiumSource;
  return sources.some(prefix => uuid?.startsWith(prefix)) ? uuid : null;
}

function artworkChanges(token, knownArt, prototype) {
  if (!knownArt.has(token.texture.src) || token.randomImg) return {};
  const updates = {};
  if (token.texture.src !== prototype.texture.src) updates["texture.src"] = prototype.texture.src;
  // A chosen subject or an already-configured ring belongs to the GM.
  if (!token.ring.enabled && !token.ring.subject.texture && token.ring.subject.scale === 1) {
    updates["ring.enabled"] = true;
    updates["ring.subject.texture"] = prototype.ring.subject.texture;
  }
  return updates;
}

export async function refreshArtwork(actor) {
  if (!game.user.isGM || actor?.pack || !sourceUuid(actor)) return;
  const source = await fromUuid(sourceUuid(actor));
  const prototype = source?.prototypeToken;
  if (!prototype?.ring.enabled || !prototype.ring.subject.texture) {
    ui.notifications.info("The installed compendium has no dynamic token artwork for this Actor.");
    return;
  }
  const knownArt = new Set([source.img, prototype.texture.src, source.getFlag(moduleId, "previousPortrait")]);
  const actorChanges = {};
  if (knownArt.has(actor.img) && actor.img !== source.img) actorChanges.img = source.img;
  for (const [key, value] of Object.entries(artworkChanges(actor.prototypeToken, knownArt, prototype))) {
    actorChanges[`prototypeToken.${key}`] = value;
  }
  if (Object.keys(actorChanges).length) await actor.update(actorChanges);
  let placed = 0;
  for (const scene of game.scenes) {
    const changes = [];
    for (const token of scene.tokens) {
      if (token.actorId !== actor.id) continue;
      const update = artworkChanges(token, knownArt, prototype);
      if (Object.keys(update).length) changes.push({ _id: token.id, ...update });
    }
    if (changes.length) {
      await scene.updateEmbeddedDocuments("Token", changes);
      placed += changes.length;
    }
  }
  ui.notifications.info(Object.keys(actorChanges).length || placed
    ? `Updated compendium artwork for ${actor.name} and ${placed} placed token(s).`
    : `${actor.name} has current or customized artwork.`);
}

Hooks.on("getActorContextOptions", (directory, options) => {
  if (!game.user.isGM || directory.collection !== game.actors) return;
  options.push({
    name: "Refresh compendium artwork",
    icon: '<i class="fa-solid fa-image"></i>',
    condition: entry => Boolean(sourceUuid(game.actors.get(entry.dataset.entryId))),
    callback: entry => refreshArtwork(game.actors.get(entry.dataset.entryId))
  });
});
