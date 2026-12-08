// Deeds 3.8 defaults newly imported creatures to unlinked tokens.
Hooks.on("preCreateActor", (actor, data) => {
  const source = data._stats?.compendiumSource;
  if (actor.pack || !source?.startsWith("Compendium.svellheim-deeds-of-legend.campaign-actors.Actor.")) return;
  if (data.prototypeToken?.actorLink === true) actor.updateSource({ "prototypeToken.actorLink": true });
});
