// Builds: 5.12.5 Labels, 5.12.9 item 12 (period lettering through one face list).
// Every face the world draws text with is a font file the page loads from the game's own folder, listed once in
// data/letters-and-print.json world_faces. A face that will not load is reported, never silently replaced: the
// canvas would otherwise fall back to a system face and draw the lettering in the wrong period.
import LP from '../../data/letters-and-print.json' with { type: 'json' };

export const WORLD_FACES = Array.isArray(LP.world_faces) ? LP.world_faces : [];
export const faceFaults = [];

export async function loadWorldFaces() {
  for (const row of WORLD_FACES) {
    try {
      const face = new FontFace(row.family, `url(${row.served})`, { weight: String(row.weight || '400') });
      await face.load();
      document.fonts.add(face);
    } catch (e) {
      faceFaults.push(`world face ${row.family} did not load from ${row.served}: ${e && e.message ? e.message : e}`);
      console.error(faceFaults[faceFaults.length - 1]);
    }
  }
  return faceFaults;
}
