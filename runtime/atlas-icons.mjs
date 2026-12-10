const moduleId = "svellheim-deeds-of-legend";
const mapRoot = `modules/${moduleId}/assets/maps/`;
const iconRoot = `modules/${moduleId}/assets/icons/atlas/`;

Hooks.on("getSceneContextOptions", (directory, options) => {
  if (!game.user.isGM || directory.collection !== game.scenes) return;
  const sceneFor = entry => game.scenes.get(entry.dataset.entryId);
  const background = scene => scene?.initialLevel?.background?.src;
  options.push({
    name: "Refresh Svellheim map pins",
    icon: '<i class="fa-solid fa-map-location-dot"></i>',
    condition: entry => background(sceneFor(entry))?.startsWith(mapRoot),
    callback: async entry => {
      const scene = sceneFor(entry);
      const pack = game.packs.get(moduleId + ".atlas");
      const [atlas] = await pack.getDocuments();
      const source = Array.from(atlas.scenes).find(s => background(s) === background(scene));
      if (!source) return;
      const updates = [];
      for (const original of source.notes) {
        const note = scene.notes.get(original.id);
        const src = original.texture.src;
        if (src.startsWith(iconRoot) && note?.texture.src === "icons/svg/" + src.slice(iconRoot.length)) {
          updates.push({ _id: note.id, "texture.src": src });
        }
      }
      if (updates.length) await scene.updateEmbeddedDocuments("Note", updates);
      ui.notifications.info(`Updated ${updates.length} Svellheim map pins.`);
    }
  });
});
