// places.mjs - grounds to walk on: kerb, stairs. ground(x,z) -> height; boxes for the film. He walks towards +z.
export const GROUNDS = {
  flat: { ground: () => 0, boxes: [] },
  kerb: make([[3.0, 0.12]], 9),
  stairs: make(Array.from({ length: 7 }, (_, i) => [3.0 + i * 0.29, 0.172 * (i + 1)]), 12),
  down: make([[-20, 1.204], ...Array.from({ length: 7 }, (_, i) => [3.0 + i * 0.29, 0.172 * (6 - i)])], 12),
  overkerb: make([[3.0, 0.12], [6.2, 0]], 12),
};
/** steps: from z on, height h */
export function make(st, end, w = 1.6) {
  const ground = (x, z) => { let g = 0; for (const [a, h] of st) if (z >= a) g = h; return g; };
  const boxes = []; st.forEach(([a, h], i) => { const b = i + 1 < st.length ? st[i + 1][0] : end; if (h > 0.001) boxes.push([-w, w, 0, h, a, b]); }); return { ground, boxes, steps: st };
}
