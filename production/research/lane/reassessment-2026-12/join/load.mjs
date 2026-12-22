// A new process reads the save and says who still knows. node load.mjs file eventId seed
import fs from 'node:fs'; import { openJoin, L, G } from './join.mjs'; const [, , file, ev, seed] = process.argv, id = +ev;
const J = await openJoin({ seed: +seed, save: fs.readFileSync(file, 'utf8') }), { car, W } = J.D; const memOf = P => { const m = P.mind.by[id]; return m ? { src: m.src, who: m.who, sure: +m.sure.toFixed(3), heat: +m.heat.toFixed(3), from: m.from, hop: m.hop } : null; }, all = () => Object.fromEntries(G.named.filter(P => P.mind.by[id]).map(P => [P.id, memOf(P)]));
const mem = all(), here = { car: [car.x, car.z, car.yaw].map(v => +v.toFixed(3)), dent: +Math.max(...W.car.shell.depth.map(a => Math.max(...a))).toFixed(3), t: +G.t.toFixed(3) }, bodies = J.bodies.size; await J.run(30, { steer: 0, throttle: 0, brake: 0, handbrake: 1 });
console.log(JSON.stringify({ mem, here, bodies, later: all(), faults: L.FAULTS.slice(0, 3), event: G.ev[id]?.kind }));
