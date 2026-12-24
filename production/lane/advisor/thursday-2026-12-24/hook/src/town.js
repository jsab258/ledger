// Puts the Hook together: every plot by its kind, walls, quays, plates; one Batch and one Glass for each stretch of street, as world/town.js does it, so that world.js can join them into one shape.
import { Batch, Glass, SCALE } from '../world/kit.js';
import { HookFrame as Frame, trueBricks } from './bricks.js';
import * as L from './layout.js';
import { rng, seedOf, FINE } from './spec.js';
import { core } from '../world/houses.js';
import { home, SIGNATURE } from './homes.js';
import { wallPiece, sideGate } from './edges.js';
import { shops } from './shops.js';
import { works } from './works.js';
import { marks } from './marks.js';
import { things } from './things.js';
import { covers } from './fine.js'; import { ROADDRAW } from './roads/draw.js'; 
import { onMap } from './fit.js';
export { SIGNATURE };
/** builders by the use of the plot */
const BUILD = { ...shops, ...works, ...marks };
export const COST = [];   // what each plot costs: { id, street, tris, glass }
/** the stretch a point belongs to: roads in pieces of about 60 m, so that each can be left out as a whole */
export function buildHook() {
  trueBricks(SCALE);
  const chunks = new Map(), key = (street, x, z) => { const k = street + ':' + Math.floor((x + 200) / 64) + ',' + Math.floor((z + 220) / 64); let c = chunks.get(k); if (!c) chunks.set(k, c = { street, batch: new Batch(k), glass: new Glass(k) }); return c; }, frame = (street, x, y, z, yaw, gy = y) => { const c = key(street, x, z), F = new Frame(c.batch, c.glass, x, y, z, yaw, gy); return F; };
  const count = c => [c.batch.i.n / 3, c.glass.i.n / 3], H = { chunks, key, frame, L };
  for (const [id, s] of L.SPEC) { const p = L.plot[id], F0 = s.F, street = p.street ?? 'quay_road', c = key(street, F0.cx, F0.cz), F = new Frame(c.batch, c.glass, F0.x, s.base, F0.z, F0.yaw, s.base), a = count(c), fine = FINE.has(street) || id === 'x'; if (s.kind === 'home') home(F, s, H, p.number, fine, ROADDRAW[street]?.finish); else { const f = ROADDRAW[street]?.plots[id] ?? BUILD[id] ?? BUILD[p.use]; if (!f) throw new Error('nobody builds ' + id + ' (use ' + p.use + ')'); f(F, { ...s, w: F0.w, d: F0.d, p, fine, R: rng(seedOf(id)) }, H); } if (s.kind !== 'home' && s.eaves > 4.3 && !['evening_end', 'burned_warehouse', 'dock_gate'].includes(id)) { const w = F0.w, d = F0.d; core(F, .3, w - .3, -s.drop, s.eaves, -d / 2); core(F.at(w, 0, 0, Math.PI / 2), .3, d - .3, -s.drop, s.eaves, -w / 2); } /* what is inside: the low sun must not come in at the back and lie on the street in front */ const b = count(c); COST.push({ id, street, tris: b[0] - a[0], glass: b[1] - a[1] }); }
  const near = w => { const o = {}; L.bandDist(w.x, w.z, o); return o.r?.id ?? 'quay_road'; };
  for (const w of L.WALLS) { const street = w.of && L.plot[w.of]?.street || near(w), F = frame(street, w.x, w.foot, w.z, w.yaw), R = rng(w.i * 7 + 3), fine = FINE.has(street) && !w.of; if (w.k === 'side') sideGate(F, w, R, fine); else wallPiece(F, w, R, fine); }
  things(H, L, near); for (const [id, r] of Object.entries(ROADDRAW)) r.dress({ ...H, frame: (x, y, z, yaw, gy) => H.frame(id, x, y, z, yaw, gy) }, L); void onMap; H.covers = covers(L, FINE); return H;
}
