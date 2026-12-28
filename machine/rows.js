// A row of data in words -> checked -> numbers -> the finished movement.
import { ACTS } from './acts.js';
import './acts2.js';
import './acts3.js';
import { PLACES, THINGS, SPOTS, thing } from './room.js';
import { viewOf } from './view.js';
import { gauge } from './measure.js';
const TOPS = ['floor', 'low shelf', 'chair', 'bench', 'low table', 'desk', 'table', 'counter', 'shelf', 'high shelf'], names = f => Object.keys(THINGS).filter(n => f(thing(n)));
const HEAVY = names(t => t.grip === 'heavy'), LIGHT = names(t => t.grip !== 'heavy'), SMALL = names(t => ['paper', 'pinch'].includes(t.grip) && t.size[0] <= .24 && t.size[1] < .05), POCKETS = ['pocket', 'back pocket', 'coat'];
const S = 'stand', T = 'sit', F = 'floor';
// what each act takes. who, whom: the ways they may be; thing; from, to: the words allowed there; whom2: with another person these words are allowed instead
export const SPEC = {
  give: { who: [S, T], whom: [S, T], thing: LIGHT },
  take: { who: [S, T], whom: [S, T], thing: LIGHT },
  place: { who: [S, T], thing: LIGHT, to: TOPS, on: { whom: [S], thing: SMALL, to: POCKETS } },
  pick: { who: [S, T], thing: LIGHT, from: TOPS, on: { whom: [S], thing: SMALL, from: POCKETS } },
  carry: { who: [S], thing: LIGHT, from: TOPS, to: TOPS },
  sit: { who: [S], to: ['chair', 'stool', 'bench', 'sofa', 'low table', 'box'] },
  rise: { who: [S], from: ['chair', 'stool', 'bench', 'sofa', 'low table', 'box'] },
  reach: { who: [S], to: ['door', 'wall', 'window', 'table', 'desk', 'counter', 'shelf', 'high shelf'] },
  knock: { who: [S], to: ['door', 'wall', 'window', 'table', 'counter'] },
  push: { who: [S], thing: HEAVY, on: { whom: [S], to: ['chest', 'shoulder', 'shoulder front', 'back', 'belly'] } },
  pull: { who: [S], thing: HEAVY, on: { whom: [S], from: ['hand', 'wrist', 'forearm', 'elbow', 'arm', 'collar', 'shoulder'] } },
  lead: { who: [S], whom: [S], from: ['hand', 'wrist', 'forearm', 'elbow', 'arm'] },
  grab: { who: [S], whom: [S, T, F], to: ['hand', 'wrist', 'forearm', 'elbow', 'arm', 'shoulder', 'collar', 'neck', 'throat', 'hair', 'back'] },
  hold: { who: [S], whom: [S, T, F], to: ['shoulder', 'arm', 'back', 'hand', 'cheek', 'neck', 'chest', 'knee'] },
  help: { who: [S], whom: [T, F], from: ['hand', 'wrist', 'forearm', 'elbow', 'arm'] },
  strike: { who: [S], whom: [S, T], to: ['jaw', 'cheek', 'belly', 'chest', 'back', 'side', 'arm', 'shoulder', 'neck', 'ear'] } };
export const SIDES = ['front', 'behind', 'left', 'right'];
const say = (e, ok) => { throw new Error(e + (ok ? ' Possible here: ' + ok.join(', ') + '.' : '')); };
const body = (w, name, poses) => { w = w || {}; const height = +(w.height ?? 1.72), hand = w.hand ?? 'right', pose = w.pose ?? poses[0], girth = +(w.girth ?? 1); if (!(height >= 1.45 && height <= 2.05)) say(`${name}.height must lie between 1.45 and 2.05 metres.`); if (!['left', 'right', 'both'].includes(hand)) say(`${name}.hand is unknown.`, ['left', 'right', 'both']); if (!poses.includes(pose)) say(`${name}.pose "${pose}" does not go with this act.`, poses); return { height, hand, pose, girth: Math.min(1.35, Math.max(.85, girth)) }; };
// -> the row in numbers, or an error that says in words what is wrong
export function check(row) { const act = row.act, s0 = SPEC[act]; if (!s0) say(`There is no act "${act}".`, Object.keys(SPEC)); const s = row.whom && s0.on ? { ...s0, thing: undefined, from: undefined, to: undefined, ...s0.on } : s0, r = { act, will: 0, force: .5, seed: 1 };
  for (const k of Object.keys(row)) if (!['act', 'who', 'whom', 'thing', 'from', 'to', 'side', 'will', 'force', 'seed', 'note'].includes(k)) say(`Unknown field "${k}".`, ['act', 'who', 'whom', 'thing', 'from', 'to', 'side', 'will', 'force', 'seed']);
  r.who = body(row.who, 'who', s.who); if (s.whom) { if (!row.whom) say(`"${act}" needs whom.`); r.whom = body(row.whom, 'whom', s.whom); } else if (row.whom) say(`"${act}" is done alone here.`);
  if (s.thing) { if (!row.thing) say(`"${act}" needs a thing${s0.on && !row.whom ? ' or a person (whom)' : ''}.`, s.thing); if (!s.thing.includes(row.thing)) say(`The thing "${row.thing}" does not go with "${act}".`, s.thing); r.thing = thing(row.thing); } else if (row.thing) say(`"${act}" takes no thing here.`);
  for (const k of ['from', 'to']) { if (s[k]) { if (!row[k]) say(`"${act}" needs "${k}".`, s[k]); if (!s[k].includes(row[k])) say(`"${k}": "${row[k]}" does not go with "${act}".`, s[k]); r[k] = row[k]; } else if (row[k] !== undefined && row[k] !== null) { if (act === 'give' || act === 'take') continue; say(`"${act}" takes no "${k}" here.`); } }
  if (row.side !== undefined && row.side !== null) { if (!r.whom || !['push', 'grab', 'hold', 'strike', 'pick', 'place'].includes(act)) say(`"side" goes only with push, grab, hold, strike, pick, place on another person.`); if (!SIDES.includes(row.side)) say(`side "${row.side}" is unknown.`, SIDES); if (row.side !== 'front') r.side = row.side; else if (r.whom.pose !== S) r.side = 'front'; }
  for (const [k, lo] of [['will', -1], ['force', 0]]) if (row[k] !== undefined) { const v = +row[k]; if (!(v >= lo && v <= 1)) say(`"${k}" must lie between ${lo} and 1.`); r[k] = v; } if (row.seed !== undefined) r.seed = +row.seed || 1;
  return special(r); }
// what does not go together
function special(r) { const a = r.act, t = r.thing, both = r.who.hand === 'both';
  if ((a === 'give' || a === 'take') && r.who.pose === T && r.whom.pose === T) say('Of the two who give and take at most one may sit.');
  if (a === 'take' && r.will < -.3 && (r.who.pose !== S || r.whom.pose !== S)) say('A tug-of-war (take with will below -0.3) needs two standing people.');
  if (both && !r.whom && t && t.grip !== 'two' && t.size[1] < .06) r.who.hand = 'right'; // what is small and flat is taken with one hand
  if (t && t.grip === 'two') r.who.hand = 'both'; if (r.whom && both && ['give', 'take', 'lead', 'help', 'strike', 'pull', 'pick', 'place'].includes(a) && t?.grip !== 'two') r.who.hand = 'right';
  if (r.whom && t?.grip === 'two') r.whom.hand = 'both'; if ((a === 'give' || a === 'take') && r.whom.hand === 'both' && t.grip !== 'two') r.whom.hand = 'right'; if (r.who.pose === T && ['pick', 'place'].includes(a) && !['table', 'desk', 'low table', 'counter', 'floor', 'chair', 'bench', 'low shelf', undefined].includes(a === 'pick' ? r.from : r.to)) say('A seated person does not reach that high.');
  for (const w of [r.from, r.to]) if (t && PLACES[w] && !r.whom) { const top = PLACES[w].h + (t.grip === 'two' ? t.size[1] * .6 : t.grip === 'handle' ? t.size[1] + .05 : .03); if (top > 1.13 * r.who.height || t.grip === 'two' && t.size[1] > .1 && PLACES[w].h > .97 * r.who.height) say(`A person of ${r.who.height} metres cannot reach the ${w} with this thing.`); if (t.kg > 10 && PLACES[w].h > .8 * r.who.height) say(`Nobody lifts something of ${t.kg} kilos as high as the ${w}.`); }
  if (r.whom?.pose === F && ['back', 'collar', 'throat', 'chest', 'belly'].includes(r.to) && r.side === 'behind' && r.to !== 'back') say('From behind that place is out of reach.'); return r; }
// The machine looks at its own work: what a finished movement falls short of (0: it holds every measure)
const ARM = new Set(['LeftArm', 'LeftForeArm', 'LeftHand', 'RightArm', 'RightForeArm', 'RightHand']);
export function fault(g, act, on = null, off = 0) { const blow = k => k.who === 1 && on !== null && ['strike', 'push', 'grab'].includes(act) && k.t > on - 5 && k.t < on + 26 || act === 'knock' && ARM.has(k.name) && k.t > on - 9 && k.t < off + 5 ? (act === 'strike' && !/Leg|Foot|Hips/.test(k.name) ? 5 : 2.2) : act === 'strike' && k.who === 0 && ARM.has(k.name) && k.t > on - 6 && k.t < on + 8 ? 2.2 : 1.15; const over = (x, lim) => x > lim ? .3 + (x - lim) / lim : 0; return 3 * over(g.hand, .005) + 1.5 * over(g.inside.d, .01) + 1.2 * over(g.things.d, .02) + 1.2 * over(g.edge.d, .02) + .5 * over(g.legs?.d ?? 0, .03) + 1.5 * over(g.slide, .01) + g.over.reduce((s, o) => s + .3 + 3 * (o.x - 1), 0) + g.kinks.reduce((s, k) => s + (k.x > blow(k) ? .12 + .5 * (k.x / blow(k) - 1) : 0), 0) + (g.tips || []).reduce((s, w) => s + Math.min(.5, .07 + .3 * (w.x - 1)), 0) + (g.pull && !g.pull.ok ? 1.5 : 0); }
// every number of a movement is a number
const whole = m => { for (const b of m.bodies) for (const A of [b.pose, b.fingers]) for (let i = 0; i < A.length; i++) if (!(A[i] - A[i] === 0)) return false; for (const t of m.things) if (t.path) for (let i = 0; i < t.path.length; i++) if (!(t.path[i] - t.path[i] === 0)) return false; return true; };
// row -> finished movement. Several are made, each from other pieces of recordings, until one holds every measure; time: how long it may look (ms)
const within = g => !g.over.length && g.inside.d <= .01 && g.things.d <= .04 && g.slide <= .01 && g.hand <= .005 && (!g.pull || g.pull.ok !== false);
export function make(lib, row, { look = true, tries = 12, time = 1500 } = {}) { const r = check(row), t0 = performance.now(), real = !!lib.real; let best = null, n = 0, full = 0, last = 0, bad = null; if (!real) tries = 1; else lib.prior.turns ||= lib.real.joints;
  while ((full < tries || real && best && (best.fault > .25 || !best.within)) && n < 90) { /* whoever is not clean yet goes on until the time is up */ const t1 = performance.now(), spent = t1 - t0; if (best && spent + (best.fault > 1 ? .4 : 1.1) * last > time) break; const anyway = !best && (spent > .55 * time || n > 24); let m; /* where two hands find no place on somebody, one does it */ const one = r.whom && r.who.hand === 'both' && r.thing?.grip !== 'two' && ['grab', 'hold', 'lead'].includes(r.act) && (best ? best.fault > 1 && spent > .4 * time : anyway); try { m = ACTS[r.act](lib, { ...r, who: { ...r.who, ...(one ? { hand: 'right' } : {}) }, whom: r.whom && { ...r.whom }, seed: r.seed + 1009 * n, anyway: anyway || !real }); if (!whole(m)) throw new Error('This movement fell apart: ' + r.act + ' seed ' + (r.seed + 1009 * n)); } catch (e) { n++; if (e.poor) continue; full++; bad ||= e; if (full >= tries && !best) throw bad; continue; }
    m.row = row; const g = real ? gauge(m, lib.real) : null, f = g ? fault(g, r.act, m.marks.on, m.marks.off) : 0; m.gauge = g; m.fault = f; m.go = n; m.within = !g || within(g); if (!best || m.within && !best.within || m.within === best.within && f < best.fault) best = m; last = performance.now() - t1; n++; if (best.within && best.fault < [.02, .05, .12, .25, .4, .6][Math.min(full, 5)]) break; full++; }
  best.tries = n; if (look) best.view = { yaw: viewOf(best).yaw }; return best; }
// the first movements of a fresh program are slow because its code is still being translated: a few are made and thrown away at the start
export function warm(lib, rows = WARM) { for (const r of rows) { try { make(lib, r, { time: 700 }); } catch (e) { /* only warming up */ } } }
const WARM = [{ act: 'give', thing: 'envelope', whom: {}, seed: 1 }, { act: 'pick', thing: 'box', from: 'floor', seed: 2 }, { act: 'help', whom: { pose: 'floor' }, from: 'hand', seed: 3 }, { act: 'strike', whom: {}, to: 'jaw', seed: 4 }, { act: 'grab', whom: { pose: 'sit' }, to: 'shoulder', seed: 5 }, { act: 'reach', to: 'shelf', seed: 6 }];
