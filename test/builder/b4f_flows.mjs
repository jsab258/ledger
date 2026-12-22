// The builder's own check for B4f, beside its oracles: the ways through the mended labs no oracle walks.
//   node test/builder/b4f_flows.mjs DIST [--seed N]
// 1 Holds as taps: one click starts the run and another stops it, on the pad and on Shift; off, neither does.
// 2 The box into the cab's boot and out of it by the prompts, then down; never in his hands and elsewhere at once.
// 3 With the box in his hands no car is offered; a parked car got into and out of by its door; the locked one forced.
// 4 A Reset in the middle of a lift and in the middle of getting out leaves him at the start with nothing in his hands.
// 5 Out of the cab with its own door against another car: he comes out by the other.
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Session, serve, openBrowser } from '../../harness/playtest/lib/session.mjs';
import { loadData, solids } from '../../harness/playtest/lib/edges.mjs';
import { enterYard, getOut, walkTo, setResets } from '../../harness/playtest/lib/checklist.mjs';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const args = process.argv.slice(2), dist = args[0], seed = args.includes('--seed') ? Number(args[args.indexOf('--seed') + 1]) : 1990;
if (!dist || dist.startsWith('--')) { console.error('usage: b4f_flows.mjs DIST [--seed N]'); process.exit(2); }
const { MAP, LABS } = loadData(REPO); setResets(LABS);
const Y = LABS.drive_yard, browser = await openBrowser(), server = await serve(dist);
const s = await Session.open({ browser, server, src: REPO, seed, logDir: mkdtempSync(join(tmpdir(), 'ledger-b4f-flows-')), name: 'b4f-flows', lab: 'drive', solids: solids(MAP), renderEvery: 1e9 });
const G = (f, a) => s.page.evaluate(f, a), checks = [], say = (what, pass, got) => { checks.push({ what, pass: !!pass, got }); console.log((pass ? 'ok   ' : 'FAIL ') + what + (pass ? '' : ' :: ' + JSON.stringify(got))); };
const at = () => G(() => { const g = window.LEDGER.G, t = g.tom; return { x: t.x, y: t.z, ang: t.ang, inCar: !!t.inCar, run: !!t.run, carry: t.carry || null, boot: g.car.boot, box: g.lab.yardBox, driving: g.lab.driving ? g.lab.driving.id : null, car: [g.car.x, g.car.z, g.car.ang] }; });
const words = async () => (await s.readout()).prompts || [];
const press = async (re) => { const p = (await words()).find((x) => re.test(x)); if (!p) return null; await s.padTap('PadA'); return p; };
const reset = async () => { await s.padTap(Y.reset.pad); await s.ticks(30); };
try {
  await enterYard(s, 'pad'); await s.ticks(30); await getOut(s, 'pad'); await s.ticks(40);
  // 1
  const ran = async (down, up) => { await down(); await s.ticks(3); await up(); await s.ticks(20); return (await at()).run; };
  await s.stick('L', 0, 1); await s.ticks(20);
  const click = () => ran(() => s.padDown('PadLS'), () => s.padUp('PadLS'));
  const off = await click(); await G(() => { window.LEDGER.G.settings.holdAsTap = true; }); const on = await click(), again = await click();
  await s.stick('L', 0, 0); await s.key('KeyW', 'down'); await s.ticks(10); const shift = () => ran(() => s.key('ShiftLeft', 'down'), () => s.key('ShiftLeft', 'up')), kOn = await shift(), kOff = await shift();
  await s.key('KeyW', 'up'); await G(() => { window.LEDGER.G.settings.holdAsTap = false; });
  say('a click toggles the run only under Holds as taps', !off && on && !again && kOn && !kOff, { off, on, again, kOn, kOff });
  // 2
  await reset(); await getOut(s, 'pad'); await s.ticks(30); const c0 = await at(), back = [c0.car[0], c0.car[1] - Y.boot.back_m];
  await walkTo(s, { x: Y.boot.box.x, y: Y.boot.box.y }, { maxS: 20, within: 1.1 }); await s.releaseAll(); await s.ticks(20);
  const took = await press(/take the box/i); await s.ticks(60); const held = await at(), offers = await words();
  say('the box is in his hands and no car is offered', took && held.carry === 'box' && !offers.some((x) => /get in|parked car/i.test(x)), { took, carry: held.carry, offers });
  await walkTo(s, { x: back[0], y: back[1] }, { maxS: 20, within: 0.9 }); await s.releaseAll(); await s.ticks(20);
  const opened = await press(/open the boot/i); await s.ticks(110); const put = await press(/put the box in/i); await s.ticks(130); const inBoot = await at();
  say('the box goes into the open boot', opened && put && !inBoot.carry && inBoot.boot.contents.length === 1, { opened, put, carry: inBoot.carry, boot: inBoot.boot, offers: await words() });
  const out = await press(/from the boot/i); await s.ticks(130); const outAgain = await at();
  say('and comes out of it into his hands', out && outAgain.carry === 'box' && outAgain.boot.contents.length === 0, { out, carry: outAgain.carry, boot: outAgain.boot });
  await s.stick('L', 0.7, -0.7); await s.ticks(90); await s.stick('L', 0, 0); await s.ticks(20);
  const down = await press(/put the box down/i); await s.ticks(80); const set = await at();
  say('it is put down before his feet', down && !set.carry && Math.hypot(set.box.x - set.x, set.box.y - set.y) < 0.8, { down, carry: set.carry, box: set.box, he: [set.x, set.y] });
  // 4, in the middle of a lift
  await press(/take the box/i); await s.ticks(24); await reset(); const r1 = await at();
  say('a Reset in the middle of a lift', !r1.carry && r1.inCar && r1.box.x === Y.boot.box.x, r1);
  // 4, in the middle of getting out
  await s.padTap('PadY'); await s.ticks(30); await reset(); const r2 = await at(); await s.ticks(60); const r3 = await at();
  say('a Reset in the middle of getting out', r2.inCar && r3.inCar, { r2: r2.inCar, r3: r3.inCar });
  // 3
  const park = async (id) => { const p = Y.parked_cars.find((q) => q.id === id), side = [p.x + 1.7, p.y]; await walkTo(s, { x: side[0], y: side[1] }, { maxS: 25, within: 0.6 }); await s.releaseAll(); await s.ticks(20); };
  await reset(); await getOut(s, 'pad'); await s.ticks(30); await park('yard_parked_open'); const g1 = await press(/get in the parked car/i); await s.ticks(140); const p1 = await at();
  say('into the open parked car', g1 && p1.inCar && p1.driving === 'yard_parked_open', { g1, p1: [p1.inCar, p1.driving], offers: await words() });
  await s.padTap('PadY'); await s.ticks(90); const p2 = await at(), car = Y.parked_cars.find((q) => q.id === 'yard_parked_open');
  say('and out by its right-hand door', !p2.inCar && p2.x - car.x > 1.2 && p2.x - car.x < 1.9, { x: p2.x, y: p2.y });
  await walkTo(s, { x: 14.5, y: 38.5 }, { maxS: 20, within: 0.6 }); await walkTo(s, { x: 12.4, y: 38.5 }, { maxS: 20, within: 0.6 }); // round the tail of the open one
  await park('yard_parked_locked'); const g2 = (await words()).find((x) => /force the door/i.test(x)); await s.padDown('PadA'); await s.ticks(Y.take_car.force_steps + 20); await s.padUp('PadA'); const p3 = await at();
  say('the locked one forced, the button held', g2 && p3.inCar && p3.driving === 'yard_parked_locked', { g2, p3: [p3.inCar, p3.driving, p3.x, p3.y], offers: await words() });
  // 5: the cab put (state set, not played) with its right side against the locked parked car, open ground on its left
  const lock = Y.parked_cars.find((q) => q.id === 'yard_parked_locked');
  await reset(); await G((q) => { const g = window.LEDGER.G; g.car.x = q[0]; g.car.z = q[1]; g.car.ang = 0; g.tom.x = q[0]; g.tom.z = q[1]; }, [lock.x - 1.9, lock.y]); await s.ticks(10);
  const g3 = await getOut(s, 'pad'); await s.ticks(30); const p4 = await at();
  say('out by the other door when his own has no room', g3.out && p4.x < lock.x - 1.9 - 1.2, { x: p4.x, cab: lock.x - 1.9 });
  const faults = await G(() => ((window.LEDGER.game && window.LEDGER.game.faults) || []).slice(0, 3));
  say('no faults and no page errors', !faults.length && !s.consoleErrors.length, { faults, errors: s.consoleErrors.slice(0, 3) });
} catch (e) { say('the play went through', false, String((e && e.stack) || e).slice(0, 500)); }
await s.close(); await browser.close(); await server.close();
const bad = checks.filter((c) => !c.pass).length; console.log(`B4F FLOWS seed ${seed}: ${checks.length - bad} of ${checks.length} pass`); process.exit(bad ? 1 : 0);
