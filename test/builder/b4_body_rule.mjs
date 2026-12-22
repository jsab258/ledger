// B4 builder's golden test: the one body rule (1.3.7, CS-05) and what each part of the body does (CS-31).
//   node test/builder/b4_body_rule.mjs        exit 0 when every row holds
// Each row's figure is worked out here from the part's own words (quoted beside it), never from src/body.js: the harm a
// blow does by its force, the weapon, the breath behind it and the zone; the level each amount of harm is; the caps on
// fists, on a man who is down and on limbs; when a man goes down and when he is out; a blade's depth by zone over 4,000
// cuts and fixed to the save; each part's effect; and that nothing the rule answers is a death. Read under Node, with
// data/fight.json's numbers.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { bodyRule, knownBy, LEVELS } from '../../src/body.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROWS = new Map(JSON.parse(readFileSync(join(HERE, '..', '..', 'data', 'fight.json'), 'utf8')).numbers.map((r) => [r.key, r.value]));
const rule = bodyRule((k) => { if (!ROWS.has(k)) throw new Error('data/fight.json holds no number called ' + k); return ROWS.get(k); });
const results = [];
const check = (what, ok, detail) => results.push({ what, ok: !!ok, detail });
const near = (a, b, by = 1e-6) => Math.abs(a - b) <= by;
const man = () => ({ hurt: 0 });
const fist = (more) => Object.assign({ act: 'jab', weapon: 'fists', zone: 'head', side: 'L', wind: 1, hisWind: 1, kind: 'brawler', now: 0, seed: 1990, who: 'terry' }, more);
const until = (P, blow, n) => { let r; for (let i = 0; i < n; i++) r = rule.strike(P, fist(blow)); return r; };

// ---- harm by force, weapon, breath and zone ----
// "jab 1.0, heavy 2.6, kick 1.7, boot on a downed man 1.3, shove into a surface 2.0"; "the head counts a quarter more"
for (const [name, blow, part, want] of [
  ['a jab to the head', {}, 'head', 1.25],
  ['a jab to the body', { zone: 'torso' }, 'torso', 1.0],
  ['a heavy blow to the head', { act: 'heavy' }, 'head', 3.25],
  ['a heavy blow to the body', { act: 'heavy', zone: 'torso' }, 'torso', 2.6],
  ['a jab to his weapon arm', { zone: 'arm', side: 'R' }, 'armR', 1.0],
  ['a low kick to the left leg', { act: 'kick' }, 'legL', 1.7],
  ['the boot on a man down', { act: 'boot', zone: 'torso', onGround: true }, 'torso', 1.3],
  ['a shove into a wall', { act: 'surface', zone: 'torso', weapon: 'cosh' }, 'torso', 2.0],
  // "fists 1.0, knuckleduster 1.35, chair 1.7, cosh 1.9, brick 2.0, bat 2.3"
  ['a jab with a knuckleduster to the body', { weapon: 'knuckleduster', zone: 'torso' }, 'torso', 1.35],
  ['a jab with a chair to the body', { weapon: 'chair', zone: 'torso' }, 'torso', 1.7],
  ['a jab with a cosh to the body', { weapon: 'cosh', zone: 'torso' }, 'torso', 1.9],
  ['a jab with a brick to the body', { weapon: 'brick', zone: 'torso' }, 'torso', 2.0],
  ['a jab with a bat to the body', { weapon: 'bat', zone: 'torso' }, 'torso', 2.3],
  // "force times 0.5 plus half the wind"; "half again on a man who did not see it coming, half again for a counter"
  ['a winded jab to the body', { wind: 0, zone: 'torso' }, 'torso', 0.5],
  ['a half-winded jab to the body', { wind: 0.5, zone: 'torso' }, 'torso', 0.75],
  ['a jab he did not see, to the body', { unseen: true, zone: 'torso' }, 'torso', 1.5],
  ['a counter jab to the body', { counter: true, zone: 'torso' }, 'torso', 1.5],
  // "pulls the blow to a third of its force"; a guarded blow lands on the forearm
  ['a pulled jab to the body', { pulled: true, zone: 'torso' }, 'torso', 1 / 3],
  ['a jab stopped on the guard', { letsThrough: 0.15 }, 'armL', 0.15],
]) {
  const P = man(), r = rule.strike(P, fist(blow));
  check(`${name} puts ${want.toFixed(2)} of harm on ${part} and nowhere else`, r.part === part && near(P.body.harm[part], want, 1e-3) && Object.keys(P.body.harm).length === 1, P.body.harm);
}
// ---- the levels ---- "bruise, hurt from 3, serious from 9.5, critical from 15 on the head or 22.5 on the body"
for (const [part, rows] of Object.entries({
  head: [[0, 'none'], [0.5, 'bruise'], [2.99, 'bruise'], [3, 'hurt'], [9.49, 'hurt'], [9.5, 'serious'], [14.99, 'serious'], [15, 'critical']],
  neck: [[2.99, 'bruise'], [3, 'hurt'], [9.5, 'serious'], [15, 'critical']],
  torso: [[2.99, 'bruise'], [3, 'hurt'], [9.49, 'hurt'], [9.5, 'serious'], [22.49, 'serious'], [22.5, 'critical']],
  armR: [[0.5, 'bruise'], [3, 'hurt'], [5.9, 'hurt'], [6, 'serious']], // "6 on one limb breaks it"
  legL: [[0.5, 'bruise'], [3, 'hurt'], [5.9, 'hurt'], [6, 'serious']],
})) for (const [d, want] of rows) { const P = man(); rule.of(P).harm[part] = d; check(`${d} of harm on ${part} is ${want}`, rule.level(P, part) === want, rule.level(P, part)); }

// ---- fists stop at serious ---- his line of 30 Oct
for (const [name, blow, part, most] of [
  ['fists to the head', { act: 'heavy' }, 'head', 'serious'],
  ['fists to the body', { act: 'heavy', zone: 'torso' }, 'torso', 'serious'],
  ['a shove into a wall', { act: 'surface', zone: 'head' }, 'head', 'serious'],
  ['fists to one arm', { act: 'heavy', zone: 'arm', side: 'R' }, 'armR', 'hurt'], // "fists alone never get there"
]) { const P = man(), r = until(P, blow, 200); check(`200 blows of ${name} never pass ${most}, and he is in no danger`, rule.level(P, part) === most && !r.hospital && !r.broke, [rule.level(P, part), P.body.harm]); }
{ const P = man(); let r; for (let i = 0; i < 40; i++) r = rule.strike(P, fist({ act: 'heavy', weapon: 'cosh' })); check('a weapon to the head can reach critical: he lies out, for hospital, and is not dead', r.level === 'critical' && r.out && r.hospital && !('dead' in P) && !LEVELS.includes('dead'), r); }

// ---- knocked down, and out ---- "a head blow from force 3.4, a body blow from 5"; out "once his head harm reaches 8"
{ const P = man(), a = rule.strike(P, fist({ act: 'heavy' })), b = rule.strike(P, fist({ act: 'heavy' })), c = rule.strike(P, fist({ act: 'heavy' }));
  check('a first heavy to a fresh head (2.6) does not floor him', !a.down, a);
  check('the second does, for the harm the first did makes him less steady (2.6 times 1 plus 3.25 over 6), and he is not out', b.down && !b.out, b);
  check('and he is down 2 to 5 s', b.downS >= 2 && b.downS <= 5, b.downS);
  check('the third puts him out (9.75 on the head), 10 to 60 s', c.down && c.out && c.outS >= 10 && c.outS <= 60, c); }
{ const P = man(), r = rule.strike(P, fist({ act: 'heavy', hisWind: 0.1 })); check('a man with no wind goes down at the first (2.6 times 1.5)', r.down && !r.out, r); }
{ const P = man(), r = rule.strike(P, fist({ act: 'heavy', weapon: 'cosh', zone: 'torso' })); check('a cosh to the body is under 5 and does not floor him', !r.down && near(r.force, 4.94), r); }
{ const P = man(), r = rule.strike(P, fist({ act: 'heavy', weapon: 'bat', zone: 'torso' })); check('a bat to the body floors him (5.98)', r.down && !r.out, r); }
{ const P = man(), r = rule.strike(P, fist({ act: 'heavy', unseen: true, takedown: true })); check('a fist from behind floors a man and does not put him out', r.down && !r.out, r); }
{ const P = man(); rule.of(P).harm.head = 9; const r = rule.strike(P, fist({ act: 'heavy', unseen: true, takedown: true })); check('nor does it when his head was already hurt', r.down && !r.out, r); }
{ const P = man(), r = rule.strike(P, fist({ act: 'heavy', weapon: 'cosh', unseen: true, takedown: true })); check('a weapon he did not see puts him out, 30 s to 5 minutes', r.out && r.outS >= 30 && r.outS <= 300, r); }

// ---- a man who is down ---- "One blow on a downed man raises his harm one level at most, so each step shows"
{ const P = man(), seen = []; for (let i = 0; i < 60; i++) seen.push(rule.strike(P, fist({ act: 'heavy', weapon: 'bat', onGround: true })).level);
  const steps = seen.filter((l, i) => l !== seen[i - 1]);
  check('each blow on a man down raises his head one level at most, every step shown', steps.join() === 'bruise,hurt,serious,critical', steps); }
{ const P = man(); let still = -1; for (let i = 0; i < 40; i++) { rule.strike(P, fist({ act: 'boot', onGround: true })); if (still < 0 && rule.goneStill(P)) still = i; }
  check('he goes still at serious, before the boot can reach critical, and the boot can', still >= 0 && rule.level(P, 'head') === 'critical', [still, rule.level(P, 'head')]); }
{ const P = man(); until(P, { act: 'heavy', onGround: true }, 100); check('fists on a man down never pass serious', rule.level(P, 'head') === 'serious', rule.level(P, 'head')); }

// ---- blades ---- the depth by zone (CS-05), over many cuts; fixed to the save
const EDGE = { thrust: { torso: [0.4, 0.44, 0.16], head: [0.3, 0.45, 0.25], neck: [0.1, 0.4, 0.5], arm: [0.7, 0.27, 0.03], leg: [0.62, 0.32, 0.06] }, slash: { torso: [0.72, 0.25, 0.03], neck: [0.35, 0.4, 0.25], head: [0.7, 0.28, 0.02], arm: [0.85, 0.14, 0.01], leg: [0.8, 0.18, 0.02] } };
for (const [act, zones] of Object.entries(EDGE)) for (const [zone, want] of Object.entries(zones)) {
  const n = { minor: 0, serious: 0, critical: 0 }, N = 4000;
  for (let i = 0; i < N; i++) n[rule.strike(man(), fist({ act: act === 'thrust' ? 'heavy' : 'jab', weapon: 'flick knife', zone, seed: i, who: 'm' + i })).wound]++;
  const got = [n.minor / N, n.serious / N, n.critical / N];
  check(`a ${act} to the ${zone}: minor, serious, critical ${want.join(', ')} within 3 points`, got.every((v, i) => Math.abs(v - want[i]) < 0.03), got);
}
{ const seq = (seed) => { const P = man(); return Array.from({ length: 12 }, () => rule.strike(P, fist({ act: 'heavy', weapon: 'flick knife', seed })).wound).join(); };
  check('the same save and the same stabs give the same wounds, another save others', seq(1990) === seq(1990) && seq(1990) !== seq(20261207), [seq(1990), seq(20261207)]); }
{ const P = man(), r = rule.strike(P, fist({ act: 'jab', weapon: 'flick knife', letsThrough: 0.15 })); check('a slash on a guarding forearm always cuts it', r.part === 'armL' && !!r.wound, r); }

// ---- what each part does (CS-31), blunt and blade ----
const stab = (zone, side, depth) => { for (let s = 1; s < 5000; s++) { const P = man(), r = rule.strike(P, fist({ act: 'heavy', weapon: 'flick knife', zone, side, seed: s })); if (r.wound === depth) return { P, r }; } return null; };
{ const P = man(), r = rule.strike(P, fist({ act: 'heavy', weapon: 'bat', zone: 'arm', side: 'R' })); check('arm, blunt: a full heavy blow of a bat on a forearm breaks it: that arm is out of use for weeks, the other is not', r.broke && rule.armOut(P, 'R', 1) && rule.armOut(P, 'R', 7 * 1440) && !rule.armOut(P, 'L', 1) && !rule.armOut(P, 'R', 40 * 1440), r); }
{ const x = stab('arm', 'R', 'serious'); check('arm, blade: a serious stab puts the arm out of use', x.r.broke && rule.armOut(x.P, 'R', 1), x.r); }
{ const x = stab('arm', 'R', 'minor'); check('and a slight one does not', !x.r.broke && !rule.armOut(x.P, 'R', 1), x.r); }
// "no heavy blow or carrying with it until treated": the hand he holds or carries a thing in
{ const P = man(), arm = (side) => rule.strike(P, fist({ act: 'heavy', weapon: 'bat', zone: 'arm', side })); check('a sound man carries in his right hand', rule.handFor(P, 1) === 'R', rule.handFor(P, 1)); arm('L'); check('with his left arm gone, still in his right', rule.handFor(P, 1) === 'R', rule.handFor(P, 1)); arm('R'); check('with both gone he carries nothing', rule.handFor(P, 1) === null, rule.handFor(P, 1)); check('and carries again when their weeks are up', rule.handFor(P, 40 * 1440) === 'R', rule.handFor(P, 40 * 1440)); }
{ const P = man(); rule.strike(P, fist({ act: 'heavy', weapon: 'bat', zone: 'arm', side: 'R' })); check('with his right arm gone he carries in his left', rule.handFor(P, 1) === 'L' && rule.handFor(P, 7 * 1440) === 'L', rule.handFor(P, 1)); }
{ const P = man(); let n = 0; do { rule.strike(P, fist({ act: 'heavy', zone: 'arm', side: 'R' })); n++; } while (n < 30); check('and thirty heavy blows of a fist on it leave him carrying in it', rule.handFor(P, 1) === 'R', P.body); }
{ const P = man(); let r, n = 0; do { r = rule.strike(P, fist({ act: 'kick' })); n++; } while (!r.broke && n < 20); check('leg, blunt: the fourth low kick to one knee breaks it: he goes down and cannot run', n === 4 && r.down && rule.legOut(P, 1), [n, r]); }
{ const x = stab('leg', 'L', 'serious'); check('leg, blade: a serious stab: he goes down and cannot run', x.r.down && rule.legOut(x.P, 1), x.r); }
{ const P = man(); let r, n = 0; do { r = rule.strike(P, fist({ act: 'heavy', zone: 'torso' })); n++; } while (r.level !== 'serious' && n < 20); check('torso, blunt: the blow that makes it serious drops him, conscious', r.down && !r.out && n === 4, [n, r]); }
{ const x = stab('torso', 'L', 'serious'); check('torso, blade: a serious stab drops him, holding it', x.r.down && !x.r.out && rule.shows(x.P).torso === 'serious', x.r); }
{ const x = stab('torso', 'L', 'critical'); check('and a critical one leaves him lying out, for hospital, never dead', x.r.out && x.r.hospital && !('dead' in x.P), x.r); }
{ const P = man(); until(P, { act: 'heavy' }, 3); check('head and face, blunt: serious harm breaks his nose, a mark he is known by', rule.level(P, 'head') === 'serious' && P.body.mark === 'a broken nose', P.body); }
{ const P = man(); rule.strike(P, fist({ weapon: 'flick knife' })); check('head and face, blade: a slash leaves a cut down his face, and he is called by it', P.body.mark === 'a cut down his face' && knownBy(P) === ' with a cut down his face' && knownBy(man()) === '', P.body); }
{ const x = stab('neck', 'L', 'serious'); check('neck, blade: a serious stab drops him', x.r.down, x.r); }
check('neck: the most dangerous: a stab there is critical more often than anywhere else', Object.entries(EDGE.thrust).every(([z]) => z === 'neck' || ROWS.get(`fight.edge_thrust_${z}_minor`) + ROWS.get(`fight.edge_thrust_${z}_serious`) > ROWS.get('fight.edge_thrust_neck_minor') + ROWS.get('fight.edge_thrust_neck_serious')), null);
{ const P = man(), r = rule.strike(P, fist({ act: 'heavy', armHurt: true, zone: 'torso' })); check('a blow with a hurt arm has 0.6 of its force', near(r.force, 1.56, 1e-3), r.force); }

// ---- one count ---- his condition over his capacity, by kind (CS-04), is what the rest of the game reads as hurt
for (const [kind, cap] of Object.entries({ frank: 12, boxer: 15, brawler: 14, big_man: 21, knife_man: 12, wiry: 12 })) { const P = man(); rule.strike(P, fist({ kind })); check(`a jab to the head of ${kind} is 1.1 over his capacity of ${cap}`, near(P.hurt, 1.1 / cap, 1e-4), P.hurt); }
{ const P = man(); until(P, { zone: 'torso' }, 7); check('from 40% of his capacity he is hurt', rule.state(P) === 'hurt', [P.hurt, rule.state(P)]); until(P, { zone: 'torso' }, 9); check('and at all of it beaten', rule.state(P) === 'beaten', [P.hurt, rule.state(P)]); }
{ const P = man(); until(P, { zone: 'torso' }, 6); const was = P.body.harm.torso; P.hurt /= 2; check('what mends his hurt mends each part in the same share', near(rule.of(P).harm.torso, was / 2, 1e-6), P.body.harm); P.hurt = 0; check('and a man mended whole has no harm left in any part', Object.keys(rule.of(P).harm).length === 0 && P.body.worst === 'none', P.body); }
{ const P = man(); rule.strike(P, fist({ act: 'heavy', weapon: 'bat', zone: 'arm', side: 'R' })); P.hurt = 0; check('but a broken arm waits for its weeks', rule.armOut(P, 'R', 1440), P.body); }
{ const P = man(), Q = man(), blow = { act: 'heavy', weapon: 'bat', kind: 'frank' }; for (let i = 0; i < 30; i++) { rule.strike(P, fist(blow)); rule.strike(Q, fist({ ...blow, who: 'player' })); } check('Frank is hurt by the same rule as any man of his capacity, and nothing in it is a death', near(P.hurt, Q.hurt) && JSON.stringify(P.body) === JSON.stringify(Q.body) && !('dead' in Q), Q.body); }
{ const P = man(); until(P, { act: 'heavy' }, 2); const back = JSON.parse(JSON.stringify(P)); check('his harm goes through a save as it stood', JSON.stringify(back) === JSON.stringify(P) && rule.strike(back, fist({ act: 'heavy' })).out === rule.strike(P, fist({ act: 'heavy' })).out, back.body); }

let failed = 0;
for (const r of results) { if (!r.ok) failed++; if (!r.ok || process.argv.includes('--all')) console.log((r.ok ? 'PASS ' : 'FAIL ') + r.what + (r.ok || r.detail == null ? '' : ' :: ' + JSON.stringify(r.detail).slice(0, 400))); }
console.log(failed ? `${failed} of ${results.length} rows failed` : `all ${results.length} rows hold`);
process.exit(failed ? 1 : 0);
