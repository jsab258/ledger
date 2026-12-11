// Builds: 5.12.5 Labels, 5.12.9 item 12 (C5, period lettering).
// Every face that draws the world's lettering is one row of data/letters-and-print.json world_faces: a period
// letter of 4-SIGNAGE-AND-WEAR.md A2, a dated photograph (or an owed one), and an allowlisted licence with its
// text shipped beside the file. The page fetches each file from the game's own folder and adds it as a FontFace;
// a face that will not load is returned as a fault, never left to a system fallback.
import LP from '../../data/letters-and-print.json' with { type: 'json' };

export const WORLD_FACES = Array.isArray(LP.world_faces) ? LP.world_faces : [];
const BY_FAMILY = new Map(WORLD_FACES.map((f) => [String(f.family).toLowerCase(), f]));

// The one mapping from a kind of lettering to its face (core.js's FONTS asks for these kinds).
export function faceFor(family) {
  return BY_FAMILY.get(String(family).toLowerCase()) || null;
}

export async function loadWorldFaces() {
  if (!WORLD_FACES.length || typeof FontFace === 'undefined') return [];
  const jobs = WORLD_FACES.map(async (f) => {
    try {
      const face = new FontFace(f.family, 'url(' + f.served + ')', { weight: String(f.weight || '400'), style: f.style || 'normal' });
      await face.load();
      document.fonts.add(face);
      return null;
    } catch (e) {
      return f.family;
    }
  });
  const out = await Promise.all(jobs);
  return out.filter(Boolean);
}
