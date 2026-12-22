// B4 builder's test (verb:strike, verb:guard, verb:grab; route P): the fight's controls played on the pad alone, in the
// Fight ring, on the page. Every press goes through the door's stubbed DualSense; the page is read, never set.
//   node test/builder/b4_pad_page.mjs DIST SEED [OUTDIR for pictures] [--only NAMES]        exit 0 when every case holds
// Cases: Square with the stick at rest, back and to his weapon side strikes the head, the body and the arm; Square held
// is a heavy; R2 is a heavy and with the stick back a kick; R1 guards and with a push of the stick slips; Triangle takes
// him by the collar, and with a direction throws him down, shoves him off or pins him; Cross talks to the man pinned and
// Circle leaves; Triangle behind an unaware man takes hold of him, with a direction chokes him, alone lets go; Create is
// the ring's Reset.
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
const check = (what, ok, detail) => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + what + (ok ? '' : ' :: ' + JSON.stringify(detail === undefined ? null : detail).slice(0, 420))); };
const read = (g) => g.page.evaluate(() => {
  const L = window.LEDGER, F = L.F, P = L.G.named.find((x) => x.ring), t = L.G.tom;
  return JSON.parse(JSON.stringify({ on: F.on, st: F.st, rung: F.rung, act: F.act, clock: F.clock, guard: !!F.guardHeld,
    hold: F.hold ? { front: !!F.hold.front, choke: !!F.hold.choke, pinned: !!F.hold.pinned } : null,
    foe: { body: P.body || null, down: !!P.down, out: !!P.out, x: P.x, z: P.z, fight: P.fight || null }, frank: { x: t.x, z: t.z, ang: t.ang }, tele: F.tele || [], faults: (window.FAULTS || []).length }));
});
const pad = (g, control, action = 'tap', more = {}) => g.door.press({ device: 'pad', control, action, ...more });
const stick = (g, x, y) => pad(g, 'PadStickL', x || y ? 'down' : 'up', x || y ? { stick: { x, y } } : {});
const tick = (g, steps) => g.door.tick({ steps });
const draws = (g, on) => g.page.evaluate((v) => { window.LEDGER_NORENDER = !v; }, on);
async function shot(g, tag) {
  if (!outDir) return;
  await draws(g, true);
  await new Promise((r) => setTimeout(r, 2400));
  writeFileSync(join(outDir, `b4-pad-${seed}-${tag}.jpg`), await g.page.screenshot({ type: 'jpeg', quality: 78 }));
  await draws(g, false);
}
const since = (r, n, ev, actor) => r.tele.slice(n).filter((e) => e.ev === ev && (!actor || e.actor === actor));
async function scene(name, file, play) {
  if (only && !only.includes(name)) return;
  const drv = await import(`../drivers/lab-fight/${file}.mjs`);
  const g = await openGame(dist, { seed, log: join(outDir || tmpdir(), `b4-pad-${seed}-${name.replace(/\W+/g, '-')}.door.jsonl`) });
  try {
    await drv.start(g.door, { seed });
    await draws(g, false);
    await tick(g, 30);
    await play(g);
    const r = await read(g);
    check(`${name}: no fault, no page error`, r.faults === 0 && g.errors.length === 0, [r.faults, g.errors]);
  } catch (e) {
    check(`${name}: played to its end`, false, String((e && e.stack) || e).slice(0, 400));
  } finally {
    await g.close();
  }
}
// a press with the stick held one way, played on until the blow has met him or missed
async function blow(g, control, [x, y], heldSteps = 0) {
  const n = (await read(g)).tele.length;
  if (x || y) await stick(g, x, y);
  await pad(g, control, 'down');
  await tick(g, Math.max(1, heldSteps));
  await pad(g, control, 'up');
  let r = null;
  for (let i = 0; i < 80; i++) {
    r = await read(g);
    if (since(r, n, 'hit_contact', 'player').length || since(r, n, 'miss', 'player').length || since(r, n, 'block', 'player').length) break;
    if (i === 0 && (x || y)) await stick(g, 0, 0);
    await tick(g, 1);
  }
  const hit = since(r, n, 'hit_contact', 'player')[0];
  return { r, action: hit && hit.action, parts: Object.keys((r.foe.body && r.foe.body.harm) || {}) };
}
for (const [name, control, way, held, action, part] of [
  ['Square with the stick at rest', 'PadX', [0, 0], 0, 'jab', 'head'],
  ['Square with the stick back', 'PadX', [0, -0.6], 0, 'jab', 'torso'],
  ['Square with the stick to his weapon side', 'PadX', [-0.6, 0], 0, 'jab', 'armR'],
  ['Square held', 'PadX', [0, 0], 24, 'heavy', 'head'],
  ['R2', 'PadRT', [0, 0], 0, 'heavy', 'head'],
  ['R2 with the stick back', 'PadRT', [0, -0.6], 0, 'kick', 'leg'],
]) await scene(name, 'one', async (g) => {
  const b = await blow(g, control, way, held);
  check(`${name}: a ${action} on his ${part}`, b.action === action && b.parts.length === 1 && b.parts[0].startsWith(part), [b.action, b.parts]);
});
await scene('the guard and the slip', 'one', async (g) => {
  await blow(g, 'PadX', [0, 0]);
  await tick(g, 60);
  await pad(g, 'PadRB', 'down');
  await tick(g, 4);
  let r = await read(g);
  for (let i = 0; i < 60 && r.st !== 'block'; i++) { await tick(g, 2); r = await read(g); }
  check('R1 held: his guard is up', r.st === 'block' && r.guard, [r.st, r.guard]);
  const n = r.tele.length, a = r;
  await stick(g, 1, 0);
  await tick(g, 1);
  const b = await read(g);
  await stick(g, 0, 0);
  const right = (b.frank.x - a.frank.x) * Math.sin(a.frank.ang + Math.PI / 2) + (b.frank.z - a.frank.z) * Math.cos(a.frank.ang + Math.PI / 2);
  check('and a push of the stick to the right slips him that way', since(b, n, 'dodge_start', 'player').length === 1 && right > 0.3, [since(b, n, 'dodge_start'), right]);
  await pad(g, 'PadRB', 'up');
  await tick(g, 40);
  check('let go, his guard comes down', !(await read(g)).guard, null);
});
const taken = async (g) => { await pad(g, 'PadY'); await tick(g, 20); await pad(g, 'PadY'); await tick(g, 6); return read(g); };
const way = async (g, x, y) => { await stick(g, x, y); await pad(g, 'PadY'); await stick(g, 0, 0); await tick(g, 4); return read(g); };
await scene('by the collar', 'one', async (g) => {
  const r = await taken(g);
  check('Triangle fronts up, and Triangle again takes him by the collar', r.hold && r.hold.front && r.rung === 4, [r.hold, r.rung]);
  const s = await g.door.screen();
  check('the names on screen are the pad\'s', !/\b(left mouse|KeyF)\b/i.test(JSON.stringify(s.panels || [])), null);
  const q = await way(g, 0, -1);
  check('Triangle with the stick back throws him down', q.foe.down && !q.hold && q.on, [q.foe.down, q.hold, q.on]);
});
await scene('shoved off', 'one', async (g) => {
  const r = await taken(g), d0 = Math.hypot(r.foe.x - r.frank.x, r.foe.z - r.frank.z), q = await way(g, 0, 1);
  check('Triangle with the stick forward shoves him off', !q.hold && Math.hypot(q.foe.x - q.frank.x, q.foe.z - q.frank.z) - d0 > 0.9, [d0, q.hold]);
});
await scene('pinned, and talked to', 'wall', async (g) => {
  await taken(g);
  const q = await way(g, 1, 0);
  check('Triangle with the stick to the right pins him to the wall', q.hold && q.hold.pinned, q.hold);
  await pad(g, 'PadA');
  await tick(g, 20);
  const c = await g.door.control();
  check('Cross talks to him', c.picksLine && !c.movesFrank, c);
  await shot(g, 'pinned-talk');
  await pad(g, 'PadB');
  await tick(g, 2);
  const d = await read(g), dc = await g.door.control();
  check('Circle leaves it, and he is pinned still', dc.movesFrank && d.hold && d.hold.pinned, [dc, d.hold]);
});
await scene('from behind', 'behind', async (g) => {
  await stick(g, 0, 0.35); // a light touch walks slowly (1.1.1)
  for (let i = 0; i < 400; i++) { await tick(g, 2); const r = await read(g); if (Math.hypot(r.foe.x - r.frank.x, r.foe.z - r.frank.z) <= 0.9) break; }
  await stick(g, 0, 0);
  await tick(g, 10);
  await pad(g, 'PadY');
  await tick(g, 20);
  const a = await read(g);
  check('Triangle within reach behind him takes hold of him', a.hold && !a.hold.front && !a.hold.choke, a.hold);
  await shot(g, 'held-from-behind');
  const b = await way(g, 0, -1);
  check('Triangle and a direction chokes him', b.hold && b.hold.choke, b.hold);
  await tick(g, 200);
  await shot(g, 'choked-from-behind');
  await tick(g, 280);
  const c = await read(g);
  check('he is out, and nobody dies of it', c.foe.out && c.foe.down, [c.foe.out, c.foe.down]);
  await pad(g, 'PadY');
  await tick(g, 2);
  check('Triangle alone lets him go', !(await read(g)).hold, null);
  await pad(g, 'PadBack');
  await tick(g, 20);
  const d = await read(g);
  check('Create starts the scene again', !d.foe.down && !d.hold && !d.on, [d.foe.down, d.hold]);
});
const bad = results.filter((r) => !r).length;
console.log(bad ? `${bad} of ${results.length} failed` : `all ${results.length} cases hold`);
process.exit(bad ? 1 : 0);
