// The piece of the present Quay Street that stays (shape 'evening'): the game's own builders run as they are, and what stands outside the piece is cut away afterwards.
// So the evening's files need no change: whoever works on Rita's, Mickey's, Ada's, Peart's or Laverack's goes on in world/ and evening/, and sees it here.
import { STRETCH } from './fit.js';
/** what stays, by the middle of a triangle. Halloran's warehouse (X from -50, Z from 35.2) goes; its end with the fish shop's opening is evening_end in marks.js */
export const stays = (x, y, z) => x > STRETCH.x0 - .3 && x < STRETCH.x1 + .16 && z > STRETCH.z0 - .2 && z < STRETCH.z1 + .3 && !(x > -50.03 && z > 35.15) && !(x > -51.7 && z > 35.15 && y > 4.75) && !(x > -45 && z < 13 && x > STRETCH.x1 - .02) && !(x > STRETCH.x1 - .34 && y > 7 && z > 16.35 && z < 17.95);   // the last: the stack shared with the house that is no longer there; rowEnd in parade.js puts one on this side of the line
/** takes out of a Batch or a Glass every triangle that does not stay, and the points nobody uses any more */
export function cut(b, keep = stays) {
  const P = b.p.a, I = b.i.a, n = b.i.n, to = new Int32Array(b.p.n).fill(-1), idx = []; let k = 0;
  for (let i = 0; i < n; i += 3) { const a = I[i], c = I[i + 1], d = I[i + 2]; if (!keep((P[a * 3] + P[c * 3] + P[d * 3]) / 3, (P[a * 3 + 1] + P[c * 3 + 1] + P[d * 3 + 1]) / 3, (P[a * 3 + 2] + P[c * 3 + 2] + P[d * 3 + 2]) / 3)) continue; for (const v of [a, c, d]) { if (to[v] < 0) to[v] = k++; idx.push(to[v]); } }
  for (const G of Object.values(b)) if (G && G.a && G !== b.i) { const A = new G.T(Math.max(1, k) * G.w); for (let v = 0; v < to.length; v++) if (to[v] >= 0) for (let q = 0; q < G.w; q++) A[to[v] * G.w + q] = G.a[v * G.w + q]; G.a = A; G.n = k; }
  b.i.a = Uint32Array.from(idx.length ? idx : [0, 0, 0]); b.i.n = idx.length; return b;
}
/** the same for a finished shape (the washing on its lines) */
export function cutGeometry(g, keep = stays) { const P = g.attributes.position.array, I = g.index ? g.index.array : Array.from({ length: P.length / 3 }, (_, i) => i), o = []; for (let i = 0; i < I.length; i += 3) { const [a, b, c] = [I[i], I[i + 1], I[i + 2]]; if (keep((P[a * 3] + P[b * 3] + P[c * 3]) / 3, (P[a * 3 + 1] + P[b * 3 + 1] + P[c * 3 + 1]) / 3, (P[a * 3 + 2] + P[b * 3 + 2] + P[c * 3 + 2]) / 3)) o.push(a, b, c); } g.setIndex(o.length ? o : [0, 0, 0]); return g; }
/** the game calls this after buildEnds, hang and finish: H = what buildHouses gave back, more = the paint batch and other loose ones */
export function cutPresent(H, ...more) { for (const c of H.chunks.values()) { cut(c.batch); cut(c.glass); } for (const b of more) if (b) cut(b); for (const [k, c] of [...H.chunks]) if (!c.batch.i.n && !c.glass.i.n) H.chunks.delete(k); return H; }
/** only for the pictures and counts here (tools/view, tools/count.mjs): the present stretch without the game's world.js. rects: the old sign sheet's list */
export async function presentStretch({ renderer = null, rects = null } = {}) {
  const [T, S, Y, B, E, F, Z, houses, kit, L] = await Promise.all([import('../world/town.js'), import('../evening/signs.js'), import('../world/yard.js'), import('../world/big.js'), import('../world/ends.js'), import('../evening/build.js'), import('../world/street.js'), import('../world/houses.js'), import('../world/kit.js'), import('../layout0.js')]);
  if (rects) houses.useSigns({ rect: n => { const r = rects.rect[n]; return r ? [r[0] / rects.size, 1 - (r[1] + r[3]) / rects.size, (r[0] + r[2]) / rects.size, 1 - r[1] / rects.size] : null; } });
  const eve = F.sheet(renderer), H = T.buildHouses(L), clear = new kit.Glass('clear'), paint = new kit.Batch('paint'); void S; void E; H.corners(); Y.buildYard(L, H, null, clear); Z.buildStreet(L, H, clear); B.buildBig(L, H, paint); const done = F.finish(H); cutPresent(H, paint, clear);
  const chunks = [...H.chunks.values()]; return { walls: [...chunks.map(c => c.batch), paint].filter(b => b.i.n), eve: done.fixed.map(f => f[1]).filter(b => b.i.n), glass: [...chunks.map(c => c.glass), clear, done.clear].filter(g => g.i.n), things: done.things, tex: eve };
}
