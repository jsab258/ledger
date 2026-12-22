// B4 builder's test (1.3.1 CS-02, 1.3.3, 1.3.7 CS-05, CS-08, CS-31, RT2-11, 5.2.2): the body rule as it is played, on
// the page, in the Fight ring, by the game's own keys and mouse. Everything is pressed through the door; the page is
// read, never set.
//   node test/builder/b4_body_page.mjs DIST SEED [OUTDIR for pictures] [--only "down and up,his blows"]
// exit 0 when every case holds
// Cases: the height held at the press (W or nothing the head, S the body, A his weapon arm, S with the middle mouse a
// kick to the leg); his harm is what the rule gives and P.hurt is that and nothing beside it; he goes down and gets up;
// a blow at a man on the ground lands and never kills; F in a fight takes him by the collar, and he is thrown down or
// shoved off, or works loose; his own blows have a line, high or low; he reels by the side he was hit; Frank is hurt by
// the same rule and goes down by it; the slip goes to the side held.
import { mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { openGame } from '../oracles/A1/lib.mjs';
const at = process.argv.indexOf('--only'),
  only = at > 0 ? process.argv[at + 1].split(',') : null,
  [dist, seedS, outDir] = process.argv.slice(2).filter((a, i) => at < 0 || (i + 2 !== at && i + 2 !== at + 1));
const seed = Number(seedS);
if (outDir) mkdirSync(outDir, { recursive: true });
const results = [];
const check = (what, ok, detail) => { results.push({ what, ok: !!ok, detail }); console.log((ok ? 'PASS ' : 'FAIL ') + what + (ok && !process.argv.includes('--all') ? '' : ' :: ' + JSON.stringify(detail === undefined ? null : detail).slice(0, 420))); };
const read = (g) => g.page.evaluate(() => {
  const L = window.LEDGER, F = L.F, P = L.G.named.find((x) => x.ring), t = L.G.tom;
  return JSON.parse(JSON.stringify({
    clock: F.clock, on: F.on, st: F.st, rung: F.rung, stam: F.stam, hold: F.hold ? { front: !!F.hold.front, who: F.hold.P.id } : null,
    foe: { hurt: P.hurt || 0, body: P.body || null, down: !!P.down, out: !!P.out, dead: !!P.dead, x: P.x, z: P.z, ang: P.ang, st: (F.foes.find((f) => f.P === P) || {}).st || null, fight: P.fight || null },
    frank: { hurt: t.hurt || 0, body: t.body || null, x: t.x, z: t.z, ang: t.ang }, tele: F.tele || [], faults: (window.FAULTS || []).length,
  }));
});
const key = (g, control, action = 'tap') => g.door.press({ device: 'keyboard', control, action });
const mouse = (g, control, action = 'tap') => g.door.press({ device: 'mouse', control, action });
const tick = (g, steps) => g.door.tick({ steps });
// the picture is off but for the moment one is taken: the software renderer costs more than the game (the logic steps on)
const draws = (g, on) => g.page.evaluate((v) => { window.LEDGER_NORENDER = !v; }, on);
async function shot(g, tag) {
  if (!outDir) return;
  await draws(g, true);
  await new Promise((r) => setTimeout(r, 2400)); // the stepped clock's picture is drawn once the steps rest (B-247, B-250)
  writeFileSync(join(outDir, `b4-body-${seed}-${tag}.jpg`), await g.page.screenshot({ type: 'jpeg', quality: 78 }));
  await draws(g, false);
}
// a fresh one on one; at(g) plays it
async function scene(name, at, file = 'one') {
  if (only && !only.includes(name)) return;
  const drv = await import(`../drivers/lab-fight/${file}.mjs`);
  const g = await openGame(dist, { seed, log: join(outDir || tmpdir(), `b4-body-${seed}-${name.replace(/\W+/g, '-')}.door.jsonl`) });
  try {
    await drv.start(g.door, { seed });
    await draws(g, false);
    await tick(g, 30);
    await at(g);
    const r = await read(g);
    check(`${name}: nobody dead, no fault`, !r.foe.dead && r.faults === 0, [r.foe.dead, r.faults]);
  } catch (e) {
    check(`${name}: played to its end`, false, String((e && e.stack) || e).slice(0, 400));
  } finally {
    await g.close();
  }
}
const since = (r, n, ev, actor) => r.tele.slice(n).filter((e) => e.ev === ev && (!actor || e.actor === actor));
// press, with a direction held or none, and play on until the blow has met him or missed
async function blow(g, button, dir) {
  const n = (await read(g)).tele.length;
  if (dir) await key(g, dir, 'down');
  await mouse(g, button);
  if (dir) await key(g, dir, 'up');
  let r = null;
  for (let i = 0; i < 70; i++) {
    await tick(g, 1);
    r = await read(g);
    if (since(r, n, 'hit_contact', 'player').length || since(r, n, 'miss', 'player').length || since(r, n, 'block', 'player').length) break;
  }
  return { r, n, landed: since(r, n, 'hit_contact', 'player').length > 0, blocked: since(r, n, 'block', 'player').length > 0 };
}
const partsOf = (r) => Object.keys((r.foe.body && r.foe.body.harm) || {});

// ---- the height at the press: each from a fresh, calm man, whom a first blow always reaches ----
for (const [name, button, dir, part, harm] of [
  ['a heavy with nothing held', 'MouseMiddle', null, 'head', [2.2, 3.3]],
  ['a jab with W held', 'MouseLeft', 'KeyW', 'head', [1.0, 1.3]],
  ['a jab with S held', 'MouseLeft', 'KeyS', 'torso', [0.8, 1.05]],
  ['a jab with A held', 'MouseLeft', 'KeyA', 'armR', [0.8, 1.05]],
  ['the middle mouse with S held', 'MouseMiddle', 'KeyS', 'leg', [1.4, 1.75]],
]) await scene(name, async (g) => {
  const { r, landed } = await blow(g, button, dir);
  const parts = partsOf(r), h = r.foe.body && r.foe.body.harm[parts[0]];
  check(`${name} lands on his ${part === 'leg' ? 'leg' : part}, by the rule's harm, and nowhere else`, landed && parts.length === 1 && parts[0].startsWith(part) && h >= harm[0] && h <= harm[1], { landed, harm: r.foe.body && r.foe.body.harm });
  const weight = part === 'head' ? 1.1 / 1.25 : part === 'torso' ? 0.9 : 0.5;
  check(`${name}: his hurt is that harm over a boxer's capacity of 15, with no second count`, h && Math.abs(r.foe.hurt - (h * weight) / 15) < 1e-6, [r.foe.hurt, h]);
  check(`${name}: he reels by where it met him`, !!(r.foe.fight && r.foe.fight.reel && r.foe.fight.reel.part === parts[0] && /[LR]/.test(r.foe.fight.reel.side)), r.foe.fight);
  await tick(g, 14); // past the hit-stop, into the reel
  await shot(g, name.replace(/\W+/g, '-'));
});

// ---- blows until he goes down; then the ground ----
await scene('down and up', async (g) => {
  let r = await read(g), went = null;
  for (let i = 0; i < 40 && !went; i++) {
    const b = await blow(g, 'MouseMiddle', null);
    r = b.r;
    if (r.foe.down) went = r;
    else await tick(g, 30);
  }
  const kd = went && went.tele.filter((e) => (e.ev === 'knockdown' || e.ev === 'ko') && e.actor === 'terry').pop();
  check('heavy blows to the head put him on the ground', !!went, [r.foe.hurt, r.foe.body, r.frank.hurt]);
  if (!went) return;
  await tick(g, 24);
  await shot(g, 'on-the-ground');
  const before = went.foe.body.harm.head || 0;
  await tick(g, 20);
  const b = await blow(g, 'MouseLeft', null);
  check('a blow at him where he lies lands by the same rule', b.landed && (b.r.foe.body.harm.head || 0) > before && b.r.foe.down, { landed: b.landed, before, after: b.r.foe.body.harm.head, down: b.r.foe.down });
  const rank = (d) => (d >= 15 ? 4 : d >= 9.5 ? 3 : d >= 3 ? 2 : d > 0 ? 1 : 0);
  check('and raises his harm one level at most', rank(b.r.foe.body.harm.head) - rank(before) <= 1, [before, b.r.foe.body.harm.head]);
  let up = null;
  const beaten = b.r.foe.hurt >= 1;
  for (let i = 0; i < 80 && !up; i++) { await tick(g, 60); const q = await read(g); if (!q.foe.down) up = q; }
  const gu = up && up.tele.filter((e) => e.ev === 'getup' && e.actor === 'terry').pop();
  const wait = gu && kd ? gu.t - kd.t : null;
  check(kd.ev === 'ko' ? 'out, he comes round after 10 to 65 s' : 'knocked down, he is up again within 10 s of it (2 to 5 s from the last blow, and his getting up)', beaten || (wait !== null && (kd.ev === 'ko' ? wait >= 10 && wait <= 65 : wait >= 2 && wait <= 10)), { kd, gu, wait, beaten });
});

// ---- the grab from the front ----
const taken = async (g) => {
  // F fronts up; F again takes him by the collar before any blow (CS-35)
  await key(g, 'KeyF');
  await tick(g, 20);
  await key(g, 'KeyF');
  await tick(g, 6);
  return read(g);
};
await scene('by the collar', async (g) => {
  const r = await taken(g);
  check('F in a front-up takes him by the collar: rung 4, held from the front', r.hold && r.hold.front && r.rung === 4 && !!r.foe.fight && r.foe.fight.mode === 'held', [r.hold, r.rung, r.foe.fight]);
  await shot(g, 'by-the-collar');
  await key(g, 'KeyS', 'down'); await key(g, 'KeyF'); await key(g, 'KeyS', 'up');
  await tick(g, 2);
  const q = await read(g);
  check('F with S throws him down: on the ground, hurt on the body by a throw, not out', q.foe.down && !q.foe.out && !q.hold && q.foe.body && q.foe.body.harm.torso > 0 && q.foe.body.harm.torso < 3, [q.foe.down, q.hold, q.foe.body]);
});
await scene('the knee', async (g) => {
  // in blows a man with his hands up slips the hand on his collar, so he is taken as he reels (CS-08)
  let r = null;
  for (let i = 0; i < 8 && !(r && r.hold); i++) {
    await blow(g, 'MouseLeft', null);
    for (let k = 0; k < 40; k++) { await tick(g, 1); r = await read(g); if (r.st === 'idle') break; }
    await key(g, 'KeyF');
    await tick(g, 1);
    r = await read(g);
  }
  check('in blows F takes him by the collar as he reels', !!(r.hold && r.hold.front), [r.hold, r.foe.st]);
  const was = (r.foe.body && r.foe.body.harm.torso) || 0;
  await mouse(g, 'MouseMiddle');
  await tick(g, 34);
  await shot(g, 'the-knee');
  await tick(g, 14);
  const q = await read(g);
  check('and the heavy comes out as a knee to the body, his hands off him after it', (q.foe.body.harm.torso || 0) - was > 1.2 && !q.hold, [was, q.foe.body.harm, q.hold]);
});
await scene('he works loose', async (g) => {
  await taken(g);
  let free = null;
  for (let i = 0; i < 30 && free === null; i++) { await tick(g, 10); const q = await read(g); if (!q.hold) free = i / 6; }
  check('held from the front and let be, he works loose in about 1 to 3 s', free !== null && free >= 0.5 && free <= 3.2, free);
});
await scene('shoved off', async (g) => {
  const r = await taken(g);
  const d0 = Math.hypot(r.foe.x - r.frank.x, r.foe.z - r.frank.z);
  await key(g, 'KeyW', 'down'); await key(g, 'KeyF'); await key(g, 'KeyW', 'up');
  await tick(g, 1);
  const q = await read(g), d1 = Math.hypot(q.foe.x - q.frank.x, q.foe.z - q.frank.z);
  check('F with W shoves him off a step, unhurt on open ground', !q.hold && d1 - d0 > 0.9 && !q.foe.body, [d0, d1, q.foe.body]);
});

// ---- a wall behind him (CS-07, CS-08, 1.3.3) ----
await scene('into the wall', async (g) => {
  const r = await taken(g);
  await key(g, 'KeyW', 'down'); await key(g, 'KeyF'); await key(g, 'KeyW', 'up');
  await tick(g, 8);
  await shot(g, 'into-the-wall');
  const q = await read(g);
  const h = q.foe.body && q.foe.body.harm.torso;
  check('F with W puts him into the wall behind him: the body hurt by a force of 2.0, less what breath Frank lacks', !!r.hold && !q.hold && h > 1.6 && h <= 2.0, [r.hold, q.foe.body]);
  check('and he has not gone through it', Math.hypot(q.foe.x - r.foe.x, q.foe.z - r.foe.z) < 0.5 && q.foe.z > 24.7, [r.foe.z, q.foe.z]);
}, 'wall');
await scene('pinned', async (g) => {
  await taken(g);
  await key(g, 'KeyD', 'down'); await key(g, 'KeyF'); await key(g, 'KeyD', 'up');
  await tick(g, 90);
  const a = await read(g);
  await shot(g, 'pinned');
  await tick(g, 40);
  const b = await read(g);
  check('F with D pins him to the wall about 2 s, longer than a fresh man is held', !!a.hold && !b.hold && !b.foe.body, [a.hold, b.hold]);
}, 'wall');

// ---- the knee: kicks break it, and a man whose leg is gone goes down and gives in (CS-31) ----
await scene('to the knee', async (g) => {
  let r = await read(g), gone = null;
  for (let i = 0; i < 30 && !gone; i++) {
    r = (await blow(g, 'MouseMiddle', 'KeyS')).r;
    if (r.foe.body && Object.keys(r.foe.body.out).some((k) => k.startsWith('leg'))) gone = r;
    else await tick(g, 20);
  }
  check('low kicks to one knee break it, and he goes down', !!gone && gone.foe.down, [r.foe.body, r.foe.down, r.on]);
  if (!gone) return;
  check('the fight is still the same one: S at the press is a height, not walking away', gone.on, gone.on);
  let up = null;
  for (let i = 0; i < 20 && !up; i++) { await tick(g, 30); const q = await read(g); if (!q.foe.down) up = q; }
  await tick(g, 40);
  const q = await read(g);
  check('up again he does not fight on or run: he gives in where he is', !!up && (q.foe.st === 'flee' || q.foe.st === null) && Math.hypot(q.foe.x - up.foe.x, q.foe.z - up.foe.z) < 0.5, [q.foe.st, q.on]);
  await shot(g, 'leg-gone');
});

// ---- his blows on Frank: a line, a side and the same rule ----
await scene('his blows', async (g) => {
  await blow(g, 'MouseLeft', null);
  const lines = new Set(), parts = new Set();
  let down = null, r = null, low = null, high = null;
  for (let i = 0; i < 900; i++) {
    await tick(g, 4);
    r = await read(g);
    const f = r.foe.fight;
    if (f && (f.mode === 'windup' || f.mode === 'heavy')) {
      lines.add(f.low ? 'low' : 'high');
      if (f.low && !low && outDir) { low = 1; await tick(g, 10); await shot(g, 'his-low-line'); }
      if (!f.low && f.mode === 'heavy' && !high && outDir) { high = 1; await tick(g, 14); await shot(g, 'his-heavy-high'); }
    }
    for (const p of Object.keys((r.frank.body && r.frank.body.harm) || {})) parts.add(p);
    if (!down && r.st === 'down') { down = r; await tick(g, 20); await shot(g, 'frank-down'); }
    if (!r.on) break;
  }
  check('his blows go high and low', lines.has('low') && lines.has('high'), [...lines]);
  check('and Frank is hurt on the head and the body by the same rule', parts.has('head') && parts.has('torso'), [...parts]);
  const kd = r.tele.filter((e) => (e.ev === 'knockdown' || e.ev === 'ko') && e.actor === 'player');
  if (r.st === 'down') {
    const s = await g.door.screen();
    check('and while he lies there nothing is offered him, and no note is made of it', !(s.prompts || []).length && !/took a beating/i.test(JSON.stringify(s)), s.prompts);
  }
  check('Frank, standing there, is put down in the end, or beaten, and never dies', kd.length > 0 || !r.on, [kd.length, r.on, r.frank.hurt]);
});

// ---- the slip goes to the side held ----
for (const [dir, sign] of [['KeyA', -1], ['KeyD', 1]]) await scene(`the slip with ${dir[3]}`, async (g) => {
  await blow(g, 'MouseLeft', null); // the slip is a fight's (verb book key.fight_slip)
  let a = await read(g);
  for (let i = 0; i < 60 && a.st !== 'idle'; i++) { await tick(g, 1); a = await read(g); }
  await key(g, dir, 'down'); await key(g, 'Space'); await key(g, dir, 'up');
  await tick(g, 1);
  const b = await read(g);
  // his right is a bearing a quarter turn on from his facing, clockwise on the map
  const right = (b.frank.x - a.frank.x) * Math.sin(a.frank.ang + Math.PI / 2) + (b.frank.z - a.frank.z) * Math.cos(a.frank.ang + Math.PI / 2);
  check(`Space with ${dir[3]} slips him to his ${sign < 0 ? 'left' : 'right'}`, Math.sign(right) === sign && Math.abs(right) > 0.3, right);
});

const bad = results.filter((r) => !r.ok).length;
console.log(bad ? `${bad} of ${results.length} failed` : `all ${results.length} cases hold`);
process.exit(bad ? 1 : 0);
