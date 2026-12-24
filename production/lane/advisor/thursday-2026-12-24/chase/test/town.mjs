// A whole small town without a picture, for tests: the player's car, parked cars, other people's cars, light things and walkers, in main.js's own order.
import fs from 'node:fs'; import { Car } from '../game/src/car.js'; import { Collide, Shell, Parked, Loose } from '../game/src/collide.js'; import { Traffic } from '../game/src/traffic.js'; import { seeded } from '../game/src/util.js'; import * as block from '../game/src/layout.js'; import { PoliceCar } from '../game/src/chase/rig.js';
export const DT = 1 / 120; const HANDLING = JSON.parse(fs.readFileSync(new URL('../game/handling.json', import.meta.url), 'utf8'));
const LAYOUTS = { block }; export const addLayout = (n, l) => { LAYOUTS[n] = l; };
export function town(name = 'block', { seed = 1, traffic = true } = {}) {
  const layout = LAYOUTS[name], H = structuredClone(HANDLING), ground = layout.ground, W = new Collide(layout, H), car = new Car(H, ground); W.adopt(car, new Shell(H.car.dims));
  W.parked = layout.PARKED.map(p => new Parked(p, H.parked[(p.model - 1) % H.parked.length], H.collide, ground)); W.loose = layout.LOOSE.map(l => new Loose({ ...l, round: !l.hx }, ground));
  const T = { name, layout, H, W, car, ground, t: 0, police: [] };
  if (traffic) { T.traffic = new Traffic({ layout, handling: H, collide: W, ground, rnd: seeded(22 + seed) }); W.parked.push(...T.traffic.list); }
  T.addPolice = n => { if (T.police[n]) return T.police[n]; const p = T.police[n] = new PoliceCar({ n, handling: H, ground, world: W }); W.parked.push(p); W.movers = undefined; return p; };
  T.things = me => { const out = []; for (const p of W.parked) if (p !== me && !p.gone && Math.hypot(p.x - me.x, p.z - me.z) < 60) out.push({ id: p.id, kind: 'car', x: p.x, z: p.z, yaw: p.yaw, front: p.dim.front, rear: p.dim.rear, half: p.dim.half, vx: p.asleep && !p.police ? 0 : p.vx, vz: p.asleep && !p.police ? 0 : p.vz }); const c = car; if (me.car !== c) out.push({ id: 'frank', kind: 'car', x: c.x, z: c.z, yaw: c.yaw, front: H.car.dims.front, rear: H.car.dims.rear, half: H.car.dims.half, vx: c.vx, vz: c.vz }); return out; };
  return T;
}
