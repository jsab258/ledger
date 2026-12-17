// B3's drills as the player's checklist (his brief of 17 Dec, part 1 (3)): the Driving yard's six drills (Corners,
// Handbrake, Wet and dry, Chase, Fare stop, Quay edge) played on the pad by following each drill's own cue, as a
// player reads it; getting into a parked car in the yard and driving it; and the engine heard: the game's engine
// note rising with the revs and a dip at each gear change. Each script starts on a fresh page from the title.
import { getOut, walkTo, reset, fail, waitControl, menu, GLYPH } from './checklist.mjs';

const PI = Math.PI;
const hyp = Math.hypot;
const NAMES = ['Corners', 'Handbrake', 'Wet and dry', 'Chase', 'Fare stop', 'Quay edge'];

// From the title on the pad: Labs, then "Driving yard: the six drills", then the drill
export async function enterB3Drill(s, index, device = 'pad') {
  s.label = `getting to the Driving yard's ${NAMES[index]}`;
  await menu(s, device, ['down', 'down', 'ok', 'tick', 'down', 'down', 'ok', 'tick', ...Array(index).fill('down'), 'ok', 'tick']);
  const ok = await waitControl(s, `the drill ${NAMES[index]}`);
  await s.drawNow();
  await s.page.evaluate(() => window.__pt.install());
  return ok;
}
// the drill's banner: its cue, as the screen shows it (the words after the drill's name)
async function cueNow(s, name) {
  const rd = await s.readout();
  const all = [...(rd.panels || []), ...(rd.bars || []), ...(rd.texts || [])].join(' | ');
  // the cue is the banner's words after the drill's own name (the name itself, "Handbrake", is no instruction), up to
  // the Reset reminder
  const bar = (rd.panels || []).find((p) => p.toLowerCase().startsWith(name.toLowerCase())) || '';
  const cue = bar.slice(name.length).replace(/^[\s:]+/, '').replace(/\s+(\u2014|-)\s+reset\b.*$/i, '');
  const low = cue.toLowerCase();
  const done = /\b(complete|completed|done|finished)\b/.test(low);
  return { text: cue || all, low, done, prompts: rd.prompts || [] };
}
// a prompt's button on a DualSense (its glyph), else the button a player would try
function promptButton(p, fallback) {
  const g = p && p.match(/^\[(.+?)\]/);
  return (g && (GLYPH[g[1].toUpperCase()] || GLYPH[g[1]])) || fallback;
}

// Plays a drill by its cues on the pad. Each cue's words say what to do; the pad does it (B3b renames the words to
// the pad's own buttons; both the keys' and the pad's words are read here).
async function playByCues(s, name, { limitS = 60 } = {}) {
  const t0 = s.step;
  const held = { gas: 0, brake: 0, hb: false, steer: 0 };
  const set = async (want) => {
    if (want.gas !== held.gas) { if (want.gas) await s.padValue('PadRT', want.gas); else await s.padUp('PadRT'); held.gas = want.gas; }
    if (want.brake !== held.brake) { if (want.brake) await s.padValue('PadLT', want.brake); else await s.padUp('PadLT'); held.brake = want.brake; }
    if (want.hb !== held.hb) { if (want.hb) await s.padDown('PadB'); else await s.padUp('PadB'); held.hb = want.hb; }
    if (want.steer !== held.steer) { await s.stick('L', want.steer, 0); held.steer = want.steer; }
  };
  let lastCue = '', outTried = 0, inTried = 0;
  while (s.step - t0 < limitS * 60) {
    const c = await cueNow(s, name);
    if (c.done) { await set({ gas: 0, brake: 0, hb: false, steer: 0 }); return { done: true, seconds: (s.step - t0) / 60 }; }
    const st = await s.state();
    const cue = c.low;
    if (cue !== lastCue) { lastCue = cue; await s.keyframe(`${name}: ${c.text.slice(0, 80)}`); }
    const right = /turn right|and d\b|right stick right|stick right|\bd\)/.test(cue), left = /turn left|and a\b|stick left/.test(cue);
    if (/get in|press e|at the door/.test(cue) && !st.tom.inCar) {
      await set({ gas: 0, brake: 0, hb: false, steer: 0 });
      if (inTried++ < 3) {
        const p = c.prompts.find((x) => /get in|drive|cab|door/i.test(x));
        const b = promptButton(p, 'PadA');
        await s.padDown(b); await s.ticks(4); await s.padUp(b);
        for (let t = 0; t < 12 && !(await s.state()).tom.inCar; t++) await s.ticks(15); // getting in takes about 2 s
      }
    } else if (/get out|press f/.test(cue) && st.tom.inCar) {
      if (Math.abs(st.car.v) > 0.3) await set({ gas: 0, brake: 1, hb: false, steer: 0 });
      else if (outTried++ < 3) { await set({ gas: 0, brake: 0, hb: false, steer: 0 }); const r = await getOut(s, 'pad'); if (!r.out) await fail(s, 'cannot-get-out', `${name}: the cue says to get out and pressing ${r.how} did not get Frank out (prompt: ${r.prompt || 'none'})`); }
    } else if (/handbrake/.test(cue)) await set({ gas: 1, brake: 0, hb: true, steer: left ? -1 : 1 });
    else if (/brake|stop|hold s\b|hold l2/.test(cue)) await set({ gas: 0, brake: 1, hb: false, steer: 0 });
    else if (right || left) await set({ gas: 0.6, brake: 0, hb: false, steer: right ? 1 : -1 });
    else if (/hold w|accelerate|drive|keep ahead|hold r2/.test(cue)) await set({ gas: 1, brake: 0, hb: false, steer: 0 });
    // the yard's far side: a player would not drive off it; slow and turn back rather than leave it
    if (st.tom.inCar && st.car.y > 116) await set({ gas: 0, brake: 1, hb: false, steer: 0 });
    await s.ticks(6);
  }
  await set({ gas: 0, brake: 0, hb: false, steer: 0 });
  return { done: false, seconds: limitS };
}

export function b3Scripts({ LABS }) {
  const S = [];
  const drills = LABS.drive_drills || [];
  drills.forEach((d, i) => {
    S.push({ name: `b3-${d.name.toLowerCase().replace(/[^a-z]+/g, '-')}`, device: 'pad', run: async (s) => {
      if (!(await enterB3Drill(s, i, 'pad'))) return;
      s.label = `${d.name}: played by its cues on the pad`;
      await s.keyframe(`${d.name}: at the start`, { force: true });
      const log0 = await s.page.evaluate(() => (window.LEDGER.driveLog ? window.LEDGER.driveLog(0).length : 0));
      // the chasing car's nearest approach, read every 6 steps while the drill runs
      const watch = { chaseMin: Infinity };
      const onBatch = async () => { const c = await s.page.evaluate(() => { const G = window.LEDGER.G, ch = G.lab && G.lab.chase; return ch && Number.isFinite(ch.x) ? Math.hypot(ch.x - G.car.x, ch.z - G.car.z) : null; }); if (c != null) watch.chaseMin = Math.min(watch.chaseMin, c); };
      const keep = s.ticks.bind(s);
      s.ticks = (n, o = {}) => keep(n, Object.assign({}, o, { onBatch }));
      let r;
      try { r = await playByCues(s, d.name, { limitS: 75 }); } finally { s.ticks = keep; }
      await s.keyframe(`${d.name}: ${r.done ? 'done' : 'not done'}`, { force: true });
      if (!r.done) { await fail(s, 'drill-not-done', `${d.name}: followed its cues on the pad for ${r.seconds} s and it never said complete (last cue: "${(await cueNow(s, d.name)).text.slice(0, 120)}")`, { words: d.name }); return; }
      s.notes.push(`${d.name}: complete in ${r.seconds.toFixed(1)} s by its cues on the pad`);
      // Wet and dry: the grip the cab drove on, against the yard's own rule (grip = 1 - 0.31 x wetness)
      if (d.id === 'LAB-DRIVE-WETDRY') {
        const rows = await s.page.evaluate((n) => window.LEDGER.driveLog(n), log0);
        const k = (LABS.drive_yard && LABS.drive_yard.grip_per_wetness) || 0.31;
        const moving = rows.filter((x) => x.mph > 1);
        const bad = moving.filter((x) => Math.abs(x.grip - (1 - k * x.wetness)) > 0.01);
        const at = (w) => moving.filter((x) => Math.abs(x.wetness - w) < 0.001).length;
        s.notes.push(`Wet and dry: ${moving.length} moving rows, ${at(0.4)} at wetness 0.4 and ${at(1)} at 1.0; ${bad.length} off the grip rule`);
        if (bad.length) await fail(s, 'grip-wrong', `Wet and dry: ${bad.length} of ${moving.length} moving rows have grip off 1 - ${k} x wetness by more than 0.01 (first: wetness ${bad[0].wetness}, grip ${bad[0].grip})`);
      }
      if (d.id === 'LAB-DRIVE-CHASE') {
        s.notes.push(`Chase: the police car came within ${Number.isFinite(watch.chaseMin) ? watch.chaseMin.toFixed(1) : '(never seen)'} m of the cab`);
        if (!Number.isFinite(watch.chaseMin)) await fail(s, 'chase-car-missing', 'Chase: no chasing car was seen while the drill ran');
        else if (watch.chaseMin < 1.8) await fail(s, 'chase-car-hits', `Chase: the police car's centre came ${watch.chaseMin.toFixed(1)} m from the cab's (the two bodies overlap)`);
      }
      // Reset: one press of the yard's Reset puts the cab back at the drill's start, Frank at the wheel
      s.label = `${d.name}: Reset after the drill`;
      await reset(s, 'pad', 'drive');
      const st = await s.state();
      const off = hyp(st.car.x - d.start.x, st.car.y - d.start.y);
      const atWheel = !d.start.on_foot; // Fare stop starts with Frank on foot at the cab's door
      const fOff = d.start.on_foot ? hyp(st.tom.x - d.start.on_foot.x, st.tom.y - d.start.on_foot.y) : 0;
      if (off > 1 || st.tom.inCar !== atWheel || fOff > 0.8) await fail(s, 'reset-wrong', `${d.name}: Reset left the cab ${off.toFixed(1)} m from the drill's start${st.tom.inCar === atWheel ? '' : atWheel ? ', Frank not at the wheel' : ', Frank at the wheel, not on foot at the door'}${fOff > 0.8 ? `, Frank ${fOff.toFixed(1)} m from his start` : ''}`);
    } });
  });

  // getting into a parked car in the yard and driving it (1.2.10): out of the cab, to a parked car's driver's door,
  // the prompt's button (held while it forces a locked one), seated, then R2: the car he sits in must move
  S.push({ name: 'b3-take-a-parked-car', device: 'pad', run: async (s) => {
    const { enterYard } = await import('./checklist.mjs');
    if (!(await enterYard(s, 'pad'))) return;
    s.label = 'the yard: out of the cab';
    const o = await getOut(s, 'pad');
    if (!o.out) { await fail(s, 'cannot-get-out', `the yard: pressing ${o.how} did not get Frank out of the cab`); return; }
    const k = LABS.drive_yard.take_car;
    const cars = await s.page.evaluate(() => (window.LEDGER.G.lab && window.LEDGER.G.lab.yardCars || []).map((c) => ({ id: c.id, x: c.x, y: c.z, ang: c.ang, locked: !!c.locked, model: c.model })));
    if (!cars.length) { await fail(s, 'take-car-failed', 'the yard has no parked car to take'); return; }
    const me = await s.state();
    for (const c of cars.sort((a, b) => hyp(a.x - me.tom.x, a.y - me.tom.y) - hyp(b.x - me.tom.x, b.y - me.tom.y)).slice(0, 2)) {
      const sn = Math.sin(c.ang), co = Math.cos(c.ang);
      const door = { x: c.x + co * k.door_side_m + sn * k.door_forward_m, y: c.y - sn * k.door_side_m + co * k.door_forward_m };
      s.label = `the yard: walking to the ${c.model || 'parked car'}'s door (${c.locked ? 'locked' : 'open'})`;
      const best = await walkTo(s, { x: door.x + co * 0.6, y: door.y - sn * 0.6 }, { maxS: 30, within: 0.5 });
      if (best > 1.5) { s.notes.push(`could not walk to the ${c.model || 'parked car'}'s door (best ${best.toFixed(1)} m)`); continue; }
      await walkTo(s, door, { maxS: 4, within: Math.min(0.5, k.door_within_m * 0.5) });
      await s.ticks(10);
      const rd = await s.readout();
      const p = (rd.prompts || []).find((x) => /get in|open|force|break|drive|take/i.test(x));
      await s.keyframe(`at the ${c.model || 'parked car'}'s door: ${p || 'no prompt'}`, { force: true });
      if (!p) { await fail(s, 'take-car-failed', `at the ${c.model || 'parked car'}'s driver's door (${c.locked ? 'locked' : 'open'}) no prompt offers to get in`); continue; }
      const b = promptButton(p, 'PadA');
      const forceS = c.locked ? (k.force_steps || 360) / 60 : 0;
      await s.padDown(b); await s.seconds(c.locked ? forceS + 0.5 : 0.1); await s.padUp(b);
      let seated = false;
      for (let t = 0; t < 12 && !seated; t++) { await s.ticks(15); seated = (await s.state()).tom.inCar; }
      if (!seated) { await fail(s, 'take-car-failed', `pressing ${p} (${b.replace(/^Pad/, '')}${c.locked ? `, held ${forceS.toFixed(1)} s to force it` : ''}) at the ${c.model || 'parked car'}'s door did not seat Frank within 3 s`); continue; }
      const driving = await s.page.evaluate(() => { const G = window.LEDGER.G; return G.lab && G.lab.driving ? (G.lab.driving.id || true) : null; });
      s.label = `driving the ${c.model || 'parked car'} he took`;
      const before = await s.page.evaluate((id) => { const c = (window.LEDGER.G.lab.yardCars || []).find((x) => x.id === id); return c ? { x: c.x, y: c.z } : null; }, c.id);
      await s.padDown('PadRT'); await s.seconds(2); await s.padUp('PadRT'); await s.padDown('PadLT'); await s.seconds(1.5); await s.padUp('PadLT');
      const after = await s.page.evaluate((id) => { const c = (window.LEDGER.G.lab.yardCars || []).find((x) => x.id === id); return c ? { x: c.x, y: c.z } : null; }, c.id);
      await s.keyframe(`after driving the ${c.model || 'parked car'}`, { force: true });
      const moved = before && after ? hyp(after.x - before.x, after.y - before.y) : 0;
      s.notes.push(`took the ${c.model || 'parked car'} (${c.locked ? 'forced' : 'open'}); seated in ${driving || 'unknown'}; it moved ${moved.toFixed(1)} m on 2 s of R2`);
      if (moved < 3) await fail(s, 'take-car-failed', `Frank sat in the ${c.model || 'parked car'} he took and 2 s of R2 moved it ${moved.toFixed(1)} m`);
      return;
    }
  } });

  // the engine heard: Corners' start, R2 held up the yard, the engine's note read from what the game sends the mix
  // each logic step, and the drive log's gear changes
  S.push({ name: 'b3-engine-heard', device: 'pad', feel: true, run: async (s) => {
    if (!(await enterB3Drill(s, 0, 'pad'))) return;
    s.label = 'the engine heard: R2 held from rest up the yard';
    const log0 = await s.page.evaluate(() => window.LEDGER.driveLog(0).length);
    await s.page.evaluate(() => window.__pt.feelStart());
    await s.ticks(30);
    await s.padDown('PadRT');
    for (let t = 0; t < 120; t++) { await s.ticks(6); if ((await s.state()).car.y > 112) break; }
    await s.padUp('PadRT'); await s.padDown('PadLT'); await s.ticks(90); await s.padUp('PadLT');
    const fr = await s.page.evaluate(() => window.__pt.feelStop());
    const log = await s.page.evaluate((n) => window.LEDGER.driveLog(n), log0);
    const byStep = new Map(fr.map((f, i) => [f.step, i]));
    const held = fr.slice(30, fr.length - 90);
    const silent = held.filter((f) => !f.engOn || !(f.eng > 0)).length;
    const changes = log.filter((x) => x.change);
    const res = { steps: held.length, silent, changes: changes.length, perChange: [] };
    if (!held.length || silent > held.length * 0.05) await fail(s, 'engine-silent', `R2 held ${(held.length / 60).toFixed(1)} s from rest: the engine sound (car_engine) had no note on ${silent} of ${held.length} steps`);
    // rising with the revs: within the first gear, the note's last value over its first
    const firstChange = changes.length ? byStep.get(changes[0].step) : null;
    const g1 = fr.slice(32, firstChange != null ? Math.max(33, firstChange - 2) : fr.length - 90).map((f) => f.eng).filter((x) => x > 0);
    const rise = g1.length > 10 ? g1[g1.length - 1] / g1[0] : null;
    res.rise = rise;
    if (rise == null || rise < 1.2) await fail(s, 'engine-flat', `R2 held in first gear: the engine's note went from ${g1.length ? g1[0].toFixed(0) : '?'} to ${g1.length ? g1[g1.length - 1].toFixed(0) : '?'} Hz (it should climb with the revs)`);
    if (!changes.length) await fail(s, 'gear-change-missing', `R2 held ${(held.length / 60).toFixed(1)} s from rest up the yard: the drive log shows no gear change`);
    for (const ch of changes) {
      const i = byStep.get(ch.step);
      if (i == null) continue;
      const dipped = fr.slice(Math.max(0, i - 1), i + 7).some((f, j, a) => j > 0 && f.dips > a[j - 1].dips);
      const before = fr[Math.max(0, i - 2)].eng, after = Math.min(...fr.slice(i, i + 15).map((f) => f.eng || Infinity));
      const drop = before > 0 && Number.isFinite(after) ? 1 - after / before : null;
      res.perChange.push({ step: ch.step, gear: ch.gear, dip: dipped, drop: drop == null ? null : +drop.toFixed(3) });
      if (!dipped) await fail(s, 'gear-dip-missing', `the gear change into ${ch.gear} at step ${ch.step} was not heard: no gear-change dip (car_gear_dip) within 6 steps`);
    }
    s.engine = res;
    s.notes.push(`engine: ${changes.length} gear changes; the note climbed ${rise ? `${((rise - 1) * 100).toFixed(0)}%` : '?'} in first gear; drops at the changes ${res.perChange.map((p) => (p.drop == null ? '?' : `${(p.drop * 100).toFixed(0)}%`)).join(', ') || 'none'}; dips heard ${res.perChange.filter((p) => p.dip).length} of ${res.perChange.length}`);
    if (!s.feel) s.feel = { rows: [], notes: [], drills: [] };
    const drops = res.perChange.map((p) => p.drop).filter((x) => x != null);
    s.feel.rows.push({ id: 'SND_engine_rise_first_gear_share', value: rise == null ? null : +(rise - 1).toFixed(3), verdict: 'no reference yet', standing: 'no reference yet', drill: 'engine heard', input: 'the engine note\'s climb in first gear on R2 held, over its start' });
    const drop = drops.length ? drops.sort((a, b) => a - b)[Math.floor(drops.length / 2)] : null;
    const inside = drop != null && drop >= 0.15 && drop <= 0.25;
    s.feel.rows.push({ id: 'SND_gear_change_drop_share', value: drop, band: [0.15, 0.25], unit: 'share', source: '5.5.5 SND-09 Test A: a change drops the note 15 to 25% (test/oracles/B3/README.md)', standing: 'estimate', verdict: drop == null ? 'not measured' : inside ? 'inside' : 'outside', drill: 'engine heard', input: 'the engine note\'s drop at a gear change, the middle of the changes' });
    s.feel.drills.push({ drill: 'engine heard', steps: 'Corners\' start, R2 held from rest up the yard, braked at its end; the note the game sets on car_engine read each logic step, the gear changes from the drive log', frames: fr.length });
  } });
  return S;
}
