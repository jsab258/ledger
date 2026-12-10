// Builds: 5.12.9 5.12.5 (C5, period lettering: item 12 of what is left out, and the Labels of 5.12.5). The faces the
// world's lettering is drawn in: only those listed in data/letters-and-print.json world_faces, each an OFL font of
// the repository (the licence allowlist's item 7), served from the game's own folder with its licence text beside
// it (build.mjs), and loaded before any sign, plate or notice is drawn. Interface text is AX-01's and not this
// file's. No face is named here: a kind of lettering names the id of its row.
import LP_TEXT from '../../data/letters-and-print.json' with { type: 'text' };

const FACES = new Map(JSON.parse(LP_TEXT).world_faces.map((f) => [f.id, f]));
// which row draws each kind of lettering the town uses
const KIND = {
  cab: ['face_oswald', 700],
  plain: ['face_oswald', 700],
  slab: ['face_alfa_slab_one', 400],
  serif: ['face_marcellus_sc', 400],
  plate: ['face_marcellus_sc', 400],
  round: ['face_fraunces', 600],
  script: ['face_fraunces', 600],
  type: ['face_courier_prime', 700],
};
// a canvas font for a kind of lettering at a size in pixels
export function worldFont(kind, px) {
  const [id, weight] = KIND[kind] || KIND.serif;
  return weight + ' ' + px + 'px "' + FACES.get(id).family + '"';
}
// Every listed face fetched from the game's folder and ready, before the town's textures are drawn. A face that
// will not load is named (the caller puts it on the page as a fault): its lettering would be a fallback's.
export async function loadWorldFaces() {
  const failed = [];
  await Promise.all(
    [...FACES.values()].map(async (f) => {
      try {
        const face = new FontFace(f.family, 'url(' + f.served + ')', { weight: f.weight });
        document.fonts.add(face);
        await face.load();
      } catch (e) {
        failed.push(f.family);
      }
    }),
  );
  return failed;
}
