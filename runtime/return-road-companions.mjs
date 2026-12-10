const pack = "Compendium.svellheim-deeds-of-legend.campaign-actors.Actor.";
const companions = new Set([pack + "5cd5d729b85dd018", pack + "a92aa1898016be9b"]);

Hooks.on("getActorContextOptions", (directory, options) => {
  if (!game.user.isGM || directory.collection !== game.actors) return;
  const actorFor = entry => game.actors.get(entry.dataset.entryId);
  options.push({
    name: "Apply level 3 companion profile",
    icon: '<i class="fa-solid fa-book-open"></i>',
    condition: entry => companions.has(actorFor(entry)?._stats.compendiumSource),
    callback: async entry => {
      const actor = actorFor(entry);
      const uuid = actor?._stats.compendiumSource;
      if (!companions.has(uuid)) return;
      const confirmed = await foundry.applications.api.DialogV2.confirm({
        window: { title: "Apply level 3 companion profile" },
        content: "<p>Replace this companion’s actions, attributes, speed, CV, resource maxima and rules notes with the compendium profile? Your biography, artwork and linked tokens are kept. Current SP stays at its present value. A companion above 0 HP gains any increase in maximum HP.</p>"
      });
      if (!confirmed) return;
      const source = (await fromUuid(uuid)).toObject().system;
      const current = actor.toObject().system;
      const changes = {};
      for (const key of ["attributes", "attributesSource", "speed", "speedSource", "cv", "actions"]) {
        changes["system." + key] = source[key];
      }
      for (const key of ["generalMarkdown", "specialtyMarkdown", "designNotesMarkdown"]) {
        changes["system.details." + key] = source.details[key];
      }
      const gain = Math.max(0, source.health.baseMax - current.health.baseMax);
      changes["system.health"] = { ...source.health,
        value: current.health.value > 0 ? Math.min(source.health.baseMax, current.health.value + gain) : 0 };
      changes["system.sp"] = { max: source.sp.max, value: Math.min(source.sp.max, current.sp.value) };
      await actor.update(changes);
    }
  });
});
