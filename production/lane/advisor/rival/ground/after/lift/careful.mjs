// The careful man: elbow and coat, at the first minute after dark when neither window over the road has anybody in it, takes the thing and goes.
import { loadData } from '../../check/load.mjs';
import { begin, step } from '../../rules/evening.js';
import { play } from '../../play/standin.js';
import { atWindow } from '../../rules/stage.js';
import { rowAt } from '../../rules/breakins.js';
const D = loadData();
for (const place of ['ritas', 'pearts', 'adas']) {
  let done = 0, seen = 0, ownerKnows = 0, rang = 0, none = 0;
  for (let seed = 1; seed <= 60; seed++) {
    let S = begin(D, seed, { open: [place] }).state, last;
    const one = (a) => { const r = play(step, S, a, D); S = r.state; last = r.out; let g = 0; while (S.talk && g++ < 9) { const c = last.filter((o) => o.do === 'choices').pop().talk, x = c.find((y) => y.leave) || c[c.length - 1]; const q = play(step, S, { choose: x.id }, D); S = q.state; last = q.out; } };
    let g = 0; while (S.min < 1180 && g++ < 200) one({ until: 1180 });
    one({ go: place === 'ritas' ? 'lane' : place }); g = 0;
    const X = () => ({ S, D, N: D.numbers, out: [] }), others = ['ada', 'peart'].filter((w) => rowAt(D, place).owner !== w);
    while (S.min < 1370 && g++ < 400 && others.some((w) => atWindow(X(), w))) one({ until: S.min + 1 });
    if (others.some((w) => atWindow(X(), w)) || S.min >= 1370) { none++; continue; }
    one({ go: place }); one({ hands: 'break', on: 'window', how: 'coat' }); one({ hands: 'take', on: rowAt(D, place).thing, how: 'straight' }); one({ go: 'quay', run: true });
    g = 0; while (S.min < 1440 && g++ < 200) one({ until: 1440 });
    const ev = S.events.find((e) => e.kind === 'window'); if (!ev) { none++; continue; }
    done++; if (Object.keys(S.holds).some((q) => q !== 'ron' && S.holds[q].some((h) => h.ev === ev.id && h.how === 'saw' && h.by === 'frank'))) seen++;
    if ((S.holds[ev.on] || []).some((h) => h.ev === ev.id && h.by === 'frank' && h.how === 'saw')) ownerKnows++; if (S.officer.calls.length) rang++;
  }
  console.log(`${place}: done in ${done} of 60 evenings; seen and known in ${seen}, by the owner in ${ownerKnows}; somebody rang in ${rang}`);
}
