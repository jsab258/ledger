// C5 builder's probe (5.12.2 Switches, AX-03; not an oracle): the motion blur switch. It reaches play as the oracles
// do, stands at a street stand and turns the fixed view by a few degrees between drawn frames, first with the switch
// as the game starts (off), then with it set on the Settings page by keys alone, as a player sets it. It reads the
// picture's fine detail (the mean step between neighbouring pixels across a row) in the street's part of the frame
// and the pass's own state. With the switch off the frame drawn from a turn is as sharp as the same view at rest;
// with it on that frame's detail falls, and the view at rest is sharp again.
// Pictures go to OUT, a folder outside the repository; nothing is committed.
//   node test/builder/c5_motion_probe.mjs DIST OUT [--seed N]
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { openInPlay, standAt, PLACES, REPO } from '../oracles/C5/c5lib.mjs';

const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const dist = resolve(args[0] || ''),
  out = resolve(args[1] || '');
if (!args[0] || !args[1] || out === REPO || out.startsWith(REPO + '/')) {
  console.log('usage: node test/builder/c5_motion_probe.mjs DIST OUT [--seed N]   (OUT outside the repository)');
  process.exit(2);
}
mkdirSync(out, { recursive: true });
const seed = Number(argOf('--seed') || 1990);
const g = await openInPlay(dist, seed, 'c5-motion');
const press = (k) => g.door.press({ device: 'keyboard', control: k, action: 'tap' });
const state = () => g.page.evaluate(() => { const l = window.LEDGER.look({ motion: true }); return { set: window.LEDGER.G.settings.motionBlur, motion: l.motion, exposure: +l.exposure.toFixed(4) }; });
// Edge sharpness (the mean squared step of luma between neighbours across, over the street's band), read from
// the game's own canvas in the page straight after the game drew it, so each read is of one known drawn frame:
// the still view, then the one frame drawn from the turned view, then that view at rest. No step runs meanwhile.
const turnRead = (from, to) =>
  g.page.evaluate(
    ([a, b]) =>
      new Promise((done) => {
        const cv = document.getElementById('c'), oc = new OffscreenCanvas(cv.width, cv.height), x = oc.getContext('2d', { willReadFrequently: true });
        const drawn = () => window.LEDGER.look({ motion: true }).motion;
        const detail = () => {
          if (oc.width !== cv.width || oc.height !== cv.height) { oc.width = cv.width; oc.height = cv.height; }
          x.drawImage(cv, 0, 0);
          const W = oc.width, H = oc.height, y0 = Math.floor(0.45 * H), y1 = Math.floor(0.95 * H), d = x.getImageData(0, y0, W, y1 - y0).data;
          // luma averaged down runs of 16 rows first, so the film grain (drawn after the blur) nearly cancels and
          // upright edges stay; then the mean squared step between neighbours across (a blur spreads an edge's one
          // tall step into many low ones, which the squares show and a plain sum of steps would not)
          const R = 16, row = new Float32Array(W);
          let s = 0, n = 0;
          for (let y = 0; y + R <= y1 - y0; y += R) {
            row.fill(0);
            for (let j = 0; j < R; j++) for (let i = 0; i < W; i++) { const p = ((y + j) * W + i) * 4; row[i] += (0.2126 * d[p] + 0.7152 * d[p + 1] + 0.0722 * d[p + 2]) / R; }
            for (let i = 1; i < W; i++) { s += (row[i] - row[i - 1]) * (row[i] - row[i - 1]); n++; }
          }
          return +(s / n).toFixed(4);
        };
        const out = { reads: [] }, t0 = performance.now();
        let stage = 0, last = drawn().drawn;
        window.__ledgerReads.view(a);
        // the read runs straight after each of the game's own frame calls, in the same task, so the canvas still
        // holds the frame just drawn
        const raf = window.requestAnimationFrame.bind(window);
        let ended = false;
        const finish = (v) => { ended = true; window.requestAnimationFrame = raf; done(v); };
        const after = () => {
          const m = drawn();
          if (performance.now() - t0 > 40000) return finish({ ...out, timedOut: true });
          if (m.drawn === last) return;
          // a frame has just been drawn: stages 0 and 1 settle on the first view, 2 reads it still, 3 is the one
          // frame drawn from the turn, 4 and 5 the turned view at rest
          last = m.drawn;
          const read = { stage, drawn: m.drawn, shutter: m.shutter == null ? null : +m.shutter.toFixed(5), cut: m.cut == null ? null : m.cut, width: cv.width, detail: stage >= 2 ? detail() : null };
          // a blank read of a view at rest (the canvas already handed on) waits for the next drawn frame; the one
          // frame drawn from the turn cannot be read again, so a blank there sends the whole pass round again
          if ((stage === 2 || stage >= 4) && read.detail === 0) return;
          out.reads.push(read);
          if (stage === 2) window.__ledgerReads.view(b);
          if (stage === 5) return finish(out);
          stage++;
        };
        window.requestAnimationFrame = (cb) => raf((t) => { cb(t); if (!ended) after(); });
      }),
    [from, to],
  );
const stand = PLACES.stands.find((s) => !/inside/.test(s.id));
// the stand's view turned by deg about the eye
const turned = (deg) => {
  const [ex, ey, ez] = stand.eye, [lx, ly, lz] = stand.look, a = (deg * Math.PI) / 180, dx = lx - ex, dz = lz - ez;
  return { ...stand, look: [ex + dx * Math.cos(a) - dz * Math.sin(a), ly, ez + dx * Math.sin(a) + dz * Math.cos(a)] };
};
const rows = [];
let fail = 0;
const check = (name, ok, got) => { rows.push({ check: name, ok, got }); if (!ok) fail++; };
const TURN_DEG = 60;
const viewOf = (st) => ({ eye: st.eye, look: st.look, fovDeg: st.fovDeg || 50 });
async function pass(label) {
  let got = null;
  // a pass is read again (three times at most) when a read came back blank or the picture's size changed under it
  for (let n = 0; n < 3; n++) {
    await standAt(g, stand);
    await g.door.tick({ steps: 30 });
    const r = await turnRead(viewOf(stand), viewOf(turned(TURN_DEG)));
    const by = (k) => (r.reads.find((q) => q.stage === k) || {});
    const s1 = await state();
    rows.push({ label, attempt: n + 1, reads: r.reads, timedOut: !!r.timedOut, state_after: s1 });
    got = { still: by(2).detail, moving: by(3).detail, after: by(5).detail, turn: by(3), rest: by(5), sameSize: by(3).width === by(5).width, s1 };
    if (got.sameSize && got.moving > 0 && got.after > 0) break;
  }
  return got;
}
// the Settings page by keys alone: Escape opens the pause menu, the arrows walk to Settings and then to the row,
// Space turns it, Escape twice goes back to play
const focused = () => g.page.evaluate(() => { const e = document.activeElement; return e ? { words: (e.textContent || '').trim().slice(0, 40), set: e.dataset ? e.dataset.set || null : null } : null; });
async function setByKeys(want) {
  await press('Escape');
  await g.door.tick({ steps: 2 });
  let f = await focused(), n = 0;
  while (!(f && /^Settings$/i.test(f.words)) && n++ < 14) { await press('ArrowDown'); await g.door.tick({ steps: 1 }); f = await focused(); }
  await press('Enter');
  await g.door.tick({ steps: 1 });
  f = await focused(); n = 0;
  while (!(f && f.set === 'motionBlur') && n++ < 80) { await press('ArrowDown'); await g.door.tick({ steps: 1 }); f = await focused(); }
  const reached = !!(f && f.set === 'motionBlur');
  const label = await g.page.evaluate(() => { const e = document.querySelector('#book [data-set="motionBlur"]'); return e && e.closest('label') ? { words: e.closest('label').textContent.trim(), line: e.closest('label').title } : null; });
  if (reached && (await state()).set !== want) { await press('Space'); await g.door.tick({ steps: 1 }); }
  const set = (await state()).set;
  // back to play: Escape until Frank has control again
  let back = false;
  for (let i = 0; i < 5 && !back; i++) {
    const c = await g.door.control();
    back = !!(c && c.movesFrank);
    if (!back) { await press('Escape'); await g.door.tick({ steps: 2 }); }
  }
  await g.door.tick({ steps: 10 });
  return { reached, set, back, label, focus: f };
}
try {
  const s = await state();
  check('the switch is off to begin with and the pass is not in the chain', s.set === false && s.motion && s.motion.on === false, s);
  // let the eye settle on the street first, so the three passes are drawn at one exposure
  await standAt(g, stand);
  await g.door.tick({ steps: 600 });
  // and let the picture's size settle: on a slow renderer the game lowers its resolution step by step through its
  // first seconds (Settings, hold the frame rate), and a frame read across such a step is not like for like
  for (let n = 0, was = -1; n < 12; n++) {
    const w = await g.page.evaluate(() => document.getElementById('c').width);
    if (w === was) break;
    was = w;
    await g.door.tick({ steps: 30 });
    await g.page.waitForTimeout(2500);
  }
  const off = await pass('off');
  const k1 = await setByKeys(true);
  check('the Settings page has the Motion blur row with its one plain line', !!k1.label && /Motion blur/.test(k1.label.words) && k1.label.line.length > 0, k1.label);
  check('the row is reached and switched on by keys alone, and Escape goes back to play', k1.reached && k1.set === true && k1.back, k1);
  const on = await pass('on');
  check('with the switch on the pass is in the chain', !!(on.s1.motion && on.s1.motion.on), on.s1);
  const k2 = await setByKeys(false);
  check('the row is switched off again by keys alone', k2.reached && k2.set === false && k2.back, k2);
  const off2 = await pass('off again');
  check('switched off again the pass is out of the chain', !!(off2.s1.motion && off2.s1.motion.on === false), off2.s1);
  // the stepped clock draws frames most of a second apart, so the shutter's share of a turn is small here (about
  // 0.006; at 60 frames a second it is 0.32) and the turn is wide to make up for it
  // The measure wobbles from one frame to the next by itself (rain streaks, grain, walkers): with the switch off the
  // turn's frame read 0.84 to 1.15 of the view at rest over eleven passes, with it on 0.59 to 0.76 over six.
  check('with the switch off the frame drawn from a turn is as sharp as the same view at rest (edge sharpness within a fifth)', off.sameSize && Math.abs(off.moving - off.after) <= 0.2 * off.after, [off.moving, off.after]);
  check('with the switch on the frame from the turn was drawn blurred (shutter above nought, no cut)', on.turn.shutter > 0 && on.turn.cut === false, [on.turn, on.rest]);
  check('with the switch on the frame drawn from a turn has lost edge sharpness against the same view at rest (under 0.8 of it; the grain, drawn after the blur, keeps a share of the measure)', on.sameSize && on.moving < on.after * 0.8, [on.moving, on.after]);
  check('switched off again the frame drawn from a turn is as sharp as the view at rest', off2.sameSize && Math.abs(off2.moving - off2.after) <= 0.2 * off2.after, [off2.moving, off2.after]);
  const faults = await g.page.evaluate(() => (window.LEDGER.FAULTS || []).slice(0, 5));
  check('no fault on screen', faults.length === 0, faults);
} finally {
  await g.close();
}
writeFileSync(join(out, 'motion.json'), JSON.stringify(rows, null, 1));
for (const r of rows) console.log(JSON.stringify(r));
console.log(fail ? `FAILED: ${fail} check(s)` : 'pass');
process.exit(fail ? 1 : 0);
