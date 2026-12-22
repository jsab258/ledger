// C2b attempt 3 builder test (recovery brief, mend 3): a placed loop follows Frank, and a spoken line lowers a loop
// without bending the ticks and clinks it is made of. No oracle reads this; it is the builder's own measure.
//   node test/builder/c2b_walk_to_loop.mjs DIST [SEED] [PARTS]     (PARTS: 2,4 when left out; 1 and 3 always run)
// 1. The cold store plant: Frank goes from beyond its range to it at a walk, then is put beside it. The two levels agree
//    within 3 dB, the loop is started once on the way, and no two reads on the way in are more than 3 dB apart.
// 2. By the W key alone, from Quay Street down on to the landing and on to the plant: the water at the quay and the plant,
//    each against its level when Frank is put where the walk ended: the same.
// 3. A line spoken beside the plant: the plant lies at least 6 dB lower under it, stays down through a second line that
//    follows straight on, and is back after; out of its range it is gone within a second or so.
// 4. The office clock and the winch while short lines are spoken over them: each sounds for no more of the time than it
//    does with nobody speaking (a tick held as a tone would sound for longer).
import * as L from '../oracles/C2b/c2blib.mjs';

const dist = process.argv[2] || 'dist';
const seed = Number(process.argv[3] || 1990);
const parts = new Set((process.argv[4] || '2,4').split(','));
const AGREE_DB = 3, STEP_DB = 3, UNDER_DB = 6;
const power = (l) => { const p = l.reduce((a, s) => a + 10 ** (s.levelDb / 10), 0); return p > 0 ? 10 * Math.log10(p) : -120; };
const mid = (r) => (r.length ? [...r].sort((a, b) => a - b)[r.length >> 1] : -120);
const g = await L.openInPlay(dist, seed, 'c2b-walk-to-loop');
const out = {}, fails = [];
const read = async (id) => power((await L.mix(g)).filter((m) => m.name === id));
const settled = async (id, n = 15) => { const r = []; for (let i = 0; i < n; i++) { await g.door.tick({ steps: 6 }); await L.sleep(60); r.push(await read(id)); } return +mid(r).toFixed(1); };
const starts = (id) => g.page.evaluate((k) => window.__c2bStarts[k] || 0, id);
const zero = (id) => g.page.evaluate((k) => { window.__c2bStarts[k] = 0; }, id);
const put = (x, y) => g.page.evaluate(([px, py]) => { const t = window.LEDGER.G.tom; t.x = px; t.z = py; }, [x, y]);
const say = (s) => g.page.evaluate((sec) => {
  const rate = 24000, n = Math.round(rate * sec), a = new Float32Array(n);
  let y = 0, q = 7, p = 0;
  for (let i = 0; i < n; i++) { q = (q * 16807) % 2147483647; y += 0.2 * (q / 1073741823.5 - 1 - y); a[i] = y; p += y * y; }
  const k = 0.1 / Math.sqrt(p / n);
  for (let i = 0; i < n; i++) a[i] *= k;
  window.LEDGER.playLine({ who: 'sheila', samples: a, rate });
}, s);
// reads on the way in, each the middle of five, so one odd read of a noise is not taken for a step in the loudness
const steps = (r) => { const m = r.map((_, i) => mid(r.slice(Math.max(0, i - 2), i + 3))).slice(2, -2); let worst = 0; for (let i = 1; i < m.length; i++) if (m[i - 1] > -70) worst = Math.max(worst, Math.abs(m[i] - m[i - 1])); return +worst.toFixed(1); };
try {
  await L.weather(g, L.DRY);
  await L.clockTo(g, L.DAY + 13 * 60);
  const P = ((await L.ask(g, 'hookPlaces')) || []).find((p) => p.id === 'plant_hum');

  // 1 and 3: the plant, at a walk of about 1.5 m a second, from 3 m beyond its range to half a metre from it
  const from = P.within_m + 3;
  await L.standOut(g, P.x + from, P.y); await g.door.tick({ steps: 60 }); await L.sleep(500); await zero('plant_hum');
  const way = []; let edge = null, spoke = null;
  for (let d = from; d >= 0.5; d -= 0.1) {
    await put(P.x + d, P.y); await g.door.tick({ steps: 4 }); await L.sleep(45);
    const v = await read('plant_hum'); if (v > -70) { way.push(v); if (edge === null && way.length === 8) edge = +mid(way).toFixed(1); }
  }
  const walked = await settled('plant_hum'), n1 = await starts('plant_hum');
  // a line is read while it is heard: a read taken after it has ended says nothing of the bed under it
  const underVoice = async (n = 9) => { const r = []; for (let i = 0; i < 40 && r.length < n; i++) { await g.door.tick({ steps: 6 }); await L.sleep(60); const m = await L.mix(g); if (L.voiceDb(m) > -60) r.push(power(m.filter((x) => x.name === 'plant_hum'))); else if (r.length) break; } return r.length ? +mid(r).toFixed(1) : null; };
  const quietAgain = async () => { for (let i = 0; i < 80 && L.voiceDb(await L.mix(g)) > -60; i++) await L.sleep(100); await L.sleep(1000); };
  await say(6); await L.sleep(500); const under = await underVoice(); await quietAgain(); const after = await settled('plant_hum');
  // an answer straight on the heels of a line: the bed stays down until the second has ended
  await say(1.2); await L.sleep(1150); await say(6); await L.sleep(500); const underTwo = await underVoice(); await quietAgain(); const afterTwo = await settled('plant_hum');
  // out of its range it dies away, and is gone within a second
  await L.standOut(g, P.x + 60, P.y + 60); await g.door.tick({ steps: 6 }); await L.sleep(1200); const gone = await read('plant_hum'); await g.door.tick({ steps: 60 }); await zero('plant_hum');
  await L.standOut(g, P.x + 0.5, P.y); await g.door.tick({ steps: 30 }); await L.sleep(600);
  const beside = await settled('plant_hum'), n2 = await starts('plant_hum');
  out.plant = { atTheEdge: edge, walkedTo: walked, putBeside: beside, apartDb: +Math.abs(walked - beside).toFixed(1), worstStepDb: steps(way), startsWalking: n1, startsPut: n2, underALine: under, afterTheLine: after, underTheSecondOfTwo: underTwo, afterBoth: afterTwo, outOfRange: +gone.toFixed(1) };
  if (!(walked > -70 && beside > -70)) fails.push('the plant is not heard');
  if (!(Math.abs(walked - beside) <= AGREE_DB)) fails.push(`the plant is ${walked} dB walked to and ${beside} dB put beside`);
  if (n1 !== n2) fails.push(`the plant's sources were started ${n1} times on the way in, ${n2} when put beside it`);
  if (!(out.plant.worstStepDb <= STEP_DB)) fails.push(`a step of ${out.plant.worstStepDb} dB on the way in`);
  if (under === null || underTwo === null) fails.push('a spoken line was not heard');
  if (!(walked - under >= UNDER_DB && Math.abs(after - walked) <= AGREE_DB)) fails.push(`under a line the plant goes from ${walked} to ${under} and back to ${after} dB`);

  if (!(walked - underTwo >= UNDER_DB && Math.abs(afterTwo - walked) <= AGREE_DB)) fails.push(`under the second of two lines the plant is at ${underTwo} dB, and ${afterTwo} after both`);
  if (!(gone <= -60)) fails.push(`the plant still sounds at ${gone} dB a second after Frank left its range`);

  if (parts.has('2')) {
    // 2: by the W key alone: from Quay Street down on to the landing, then on towards the plant till he is beside it
    const here = () => g.page.evaluate(() => [window.LEDGER.G.tom.x, window.LEDGER.G.tom.z]);
    const W = ((await L.ask(g, 'hookPlaces')) || []).find((p) => p.id === 'water_quay');
    const far = (p, q) => +Math.hypot(p[0] - q.x, p[1] - q.y).toFixed(1), key = (action) => g.door.press({ device: 'keyboard', control: 'KeyW', action });
    const wet = [], hum = [];
    const legW = async (ang, there, most) => {
      await g.page.evaluate((a) => { window.LEDGER.G.tom.ang = a; window.LEDGER.cam.yaw = a; }, ang); await key('down');
      for (let i = 0; i < most && !there(await here()); i++) { await g.door.tick({ steps: 6 }); await L.sleep(40); wet.push(await read('water_quay')); const v = await read('plant_hum'); if (v > -70) hum.push(v); }
      await key('up');
    };
    await L.standOut(g, 15, 60, Math.PI); await g.door.tick({ steps: 60 }); await L.sleep(1200);
    await L.standOut(g, 15, 14, Math.PI); await g.door.tick({ steps: 30 }); await L.sleep(500); await zero('water_quay'); await zero('plant_hum');
    const at0 = await here(), start = await settled('water_quay');
    await legW(Math.PI, (p) => p[1] < -9, 320);
    const mid1 = await here(); await legW(Math.atan2(P.x - mid1[0], P.y - mid1[1]), (p) => far(p, P) < 1, 160);
    const at1 = await here(), end = await settled('water_quay'), endHum = await settled('plant_hum'), n3 = await starts('water_quay'), n5 = await starts('plant_hum');
    await L.standOut(g, 200, 120); await g.door.tick({ steps: 60 }); await L.sleep(1200); await zero('water_quay');
    await L.standOut(g, ...at1); await g.door.tick({ steps: 30 }); await L.sleep(600);
    const there = await settled('water_quay'), thereHum = await settled('plant_hum'), n4 = await starts('water_quay');
    out.byTheKeys = { water: { metresFrom: [far(at0, W), far(at1, W)], atTheStart: start, walkedTo: end, putThere: there, apartDb: +Math.abs(end - there).toFixed(1), worstStepDb: steps(wet), startedAgain: n3 }, plant: { metresFrom: far(at1, P), walkedTo: endHum, putThere: thereHum, apartDb: +Math.abs(endHum - thereHum).toFixed(1), worstStepDb: steps(hum), starts: n5 } };
    if (!(far(at0, W) - far(at1, W) > 5)) fails.push(`W walked Frank only from ${far(at0, W)} to ${far(at1, W)} m from the water`);
    if (!(Math.abs(end - there) <= AGREE_DB)) fails.push(`the water is ${end} dB walked to and ${there} dB put there`);
    if (!(far(at1, P) < P.within_m / 2)) fails.push(`W brought Frank only to ${far(at1, P)} m from the plant`);
    if (!(Math.abs(endHum - thereHum) <= AGREE_DB)) fails.push(`the plant is ${endHum} dB walked to by the keys and ${thereHum} dB put there`);
    if (n3) fails.push(`the water, playing as the walk began, was started again on it (${n3} sources)`);
    if (n5 !== n2) fails.push(`the plant's sources were started ${n5} times on the walk by the keys, ${n2} when put beside it`);
    if (!n4) fails.push('the water was not started afresh when Frank was put there');
    if (!(steps(wet) <= STEP_DB && steps(hum) <= STEP_DB)) fails.push(`a step of ${steps(wet)} dB in the water or ${steps(hum)} dB in the plant on the walk`);
  }

  if (parts.has('4')) {
    // 4: ticks stay ticks under a line: the share of the time each sounds, alone and with short lines spoken over it
    const share = async (id, lines) => {
      await g.page.evaluate((k) => window.__c2bEar(k), id);
      for (let i = 0; i < 15; i++) { if (lines) await say(0.4); await g.door.tick({ steps: 6 }); await L.sleep(800); }
      await L.sleep(300);
      const h = await g.page.evaluate((k) => window.__c2bHeard(k), id);
      return h && h.blocks ? +(h.up / h.blocks).toFixed(4) : 0;
    };
    if (!(await L.goIn(g, 'mickeys_office'))) fails.push('the office cannot be entered');
    await g.door.tick({ steps: 60 }); await L.sleep(500);
    out.office_clock = { alone: await share('office_clock', false), underLines: await share('office_clock', true) };
    const WI = ((await L.ask(g, 'hookPlaces')) || []).find((p) => p.id === 'winch');
    await L.standOut(g, WI.x, WI.y); await g.door.tick({ steps: 30 }); await L.sleep(500);
    out.winch = { alone: await share('winch', false), underLines: await share('winch', true) };
    for (const id of ['office_clock', 'winch']) {
      if (!(out[id].alone > 0)) fails.push(`${id} is not heard`);
      if (!(out[id].underLines <= out[id].alone * 1.5)) fails.push(`${id} sounds ${out[id].underLines} of the time under lines, ${out[id].alone} alone: held as a tone`);
    }
  }
} catch (e) {
  fails.push('error: ' + String((e && e.message) || e).slice(0, 300));
} finally {
  if (g.errors && g.errors.length) fails.push('page errors: ' + g.errors.slice(0, 2).join('; '));
  await g.close();
}
console.log(JSON.stringify({ test: 'c2b_walk_to_loop', seed, pass: fails.length === 0, fails, ...out }, null, 1));
process.exit(fails.length === 0 ? 0 : 1);
