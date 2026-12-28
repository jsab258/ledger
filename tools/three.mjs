// three.mjs out.mp4 view what [same] : the three people side by side, moved by one code. what = slow | walk | brisk | run | stand | start | stop | turnL ... ; same = all three as the same grey figure
import { PEOPLE, NAMES3 } from '../src/people.js'; import { makeBody, NJ } from '../src/body.js'; import { act } from './moves.mjs'; import { film } from './film.mjs'; import { camera } from './shoot.mjs';
const [, , out, view, what, same] = process.argv, plain = makeBody({ height: 1.75 });
const R = NAMES3.map(k => { const p = PEOPLE[k], body = same ? plain : makeBody(p.body); return { p, body, F: act(what, { seed: p.seed, sheet: p.sheet, body }).F }; }), n = R[0].F.length, gap = view.startsWith('side') ? 0 : 1.05, ahead = view.startsWith('side') ? 1.55 : 0;
R.forEach((r, i) => { for (const f of r.F) for (let j = 0; j < NJ; j++) { f[3 * j] += (1 - i) * gap; f[3 * j + 2] += (i - 1) * ahead; } }); const cam = camera(R[1].F, view, { yaw: 0, dist: 5.4 }), per = 6 + 3 * NJ * 7, B = new Float32Array(per * n);
for (let i = 0; i < n; i++) { B.set(cam[i], i * per); R.forEach((r, k) => B.set(r.F[i], i * per + 6 + k * NJ * 7)); }
await film([{ out, w: 900, h: 620, fov: 32, lightOn: 1, figs: R.map(r => ({ body: r.body, build: same ? {} : r.p.build })), frames: B }]);
