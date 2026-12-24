// Who sees what from where, in the living town: a watcher is stood at a measured distance from Frank, by day, under a
// lamp's light, in an unlit street and in a doorway, one who knows him and one who does not, Frank facing him or away;
// what the watcher then holds of a broken window is held against the blueprint's ladder (2.2.2, 2.2.3: a shape at 35 m,
// a mark at 18, a face at 8, himself at 25 and only to one who knows him, all times the light).
//   node evening-town/check/eyes.mjs [--before]     exit 1 when any stands otherwise
const before = process.argv.includes('--before');
if (before) (await import('../lib/before.mjs')).theOldTown();
const { L, G, newTown } = await import('../lib/open.mjs');
const RUNG = ['nothing', 'a noise', 'a shape', 'a mark', 'a face', 'himself'], MARK = 3;
await newTown({ seed: 1 });
const want = (m, light, knows, away, coat) => (!away && knows && m <= 25 * light ? 5 : !away && m <= 8 * light ? 4 : coat && m <= 18 * light ? MARK : m <= 35 * light ? 2 : 0);
let n = 0, ok = 0; const wrong = {};
const [Knows, Not] = [G.people.ada, G.people.june];
Knows.mind.fam = 0.6; Not.mind.fam = 0.1; Not.mind.inh = 0;
for (const [where, light, hour] of [['by day', 1, 12], ['under a lamp', 0.7, 21], ['in an unlit street', 0.25, 21], ['in a doorway', 0.12, 21]]) {
  let line = '';
  for (const P of [Knows, Not]) for (const away of [false, true]) for (const metres of [2, 4, 6, 9, 14, 17, 20, 24, 30, 34, 40]) {
    G.t = 2 * 1440 + hour * 60;
    G.weather.rain = 0; G.weather.mist = 0;
    G.env.lightAt = G.env.lightOn = () => light; G.env.los = () => true;
    Object.assign(G.tom, { space: 'street', x: 0, z: 0, inCar: false, coat: false, ang: away ? 0 : Math.PI, v: 1, still: 0 });
    Object.assign(P, { space: 'street', x: 0, z: -metres, ang: 0, awake: true, dead: false, gone: false, down: false });
    for (const Q of G.named.concat(G.crowd)) if (Q !== P) Q.space = 'off';
    const s = L.sense(P, L.tomTarget());
    let got = s.rung;
    if (before) { const who = s.see ? L.identify(P, s.c, s.d, L.tomTarget()) : null; got = !s.see ? 0 : who === 'tom' || who === 'owner' ? 5 : L.faceScore(P, s.c, s.d, L.tomTarget()) > 0.2 ? 4 : 2; }
    const w = want(metres, light, P === Knows, away, false);
    n++;
    if (got === w) ok++;
    else (wrong[where] ??= []).push(`${P === Knows ? 'knows him' : 'a stranger'}${away ? ', his back' : ''}, ${metres} m: ${RUNG[got]}, should be ${RUNG[w]}`);
  }
}
for (const [k, v] of Object.entries(wrong)) console.log(`${k}: ${v.length} otherwise, as ${v.slice(0, 3).join('; ')}`);
console.log(`who sees what from where: ${ok} of ${n} as the blueprint has it`);
if (ok < n) process.exitCode = 1;
