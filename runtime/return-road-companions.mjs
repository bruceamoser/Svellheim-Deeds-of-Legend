const packId = "svellheim-deeds-of-legend.campaign-actors";
const companionSources = new Map(["5cd5d729b85dd018", "a92aa1898016be9b"]
  .map(id => [`Compendium.${packId}.Actor.${id}`, id]));
const importing = new Set();

Hooks.on("getActorContextOptions", (directory, options) => {
  if (!game.user.isGM || directory.collection !== game.actors) return;
  const oldActor = entry => game.actors.get(entry.dataset.entryId);
  const sourceFor = actor => actor?.type === "creature" && companionSources.get(actor._stats?.compendiumSource);

  options.push({
    name: "Import level 3 character companion",
    icon: '<i class="fa-solid fa-book-open"></i>',
    condition: entry => Boolean(sourceFor(oldActor(entry))),
    callback: async entry => {
      const actor = oldActor(entry);
      const id = sourceFor(actor);
      if (!game.user.isGM || !id || importing.has(id)) return;

      importing.add(id);
      try {
        const uuid = actor._stats.compendiumSource;
        const existing = game.actors.find(candidate =>
          candidate.type === "character" && candidate._stats?.compendiumSource === uuid);
        if (existing) {
          ui.notifications.info("A level 3 character companion is already in the Actors directory.");
          return;
        }
        const pack = game.packs.get(packId);
        const source = await pack?.getDocument(id);
        if (source?.type !== "character") {
          ui.notifications.error("The character companion is unavailable in the Svellheim campaign pack.");
          return;
        }
        const confirmed = await foundry.applications.api.DialogV2.confirm({
          window: { title: "Import level 3 character companion" },
          content: "<p>Import a separate character with the compendium build and full starting resources?</p><p>The old Actor, your edits, existing tokens and combatants stay as they are. Move any notes or campaign state you want, then place the new character on scenes between encounters.</p>"
        });
        if (!confirmed || !game.user.isGM) return;
        const replacement = await game.actors.importFromCompendium(pack, id, {}, {
          keepId: false, renderSheet: false
        });
        if (replacement?.type !== "character" || replacement.id === actor.id) {
          ui.notifications.error("The new companion could not be imported. Check the Actors directory.");
          return;
        }
        ui.notifications.info("The level 3 character companion is ready in the Actors directory.");
        replacement.sheet?.render({ force: true });
      } catch (error) {
        console.error("Svellheim companion import failed", error);
        ui.notifications.error("The companion import did not finish. Check the Actors directory before retrying.");
      } finally {
        importing.delete(id);
      }
    }
  });
});
