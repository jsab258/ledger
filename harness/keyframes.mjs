// Keyframe capture and its machine screens (BUILD-METHOD 4.5 and 4.12; STAGE-1-PROMPT heading 7).
// Built by verifier hb-20261208-1344-verify, the harness piece due before A2. Frozen with harness/: only a
// verifier amends it, with an audit line.
//
//   import { openKeyframes } from '../harness/keyframes.mjs';
//   const kf = openKeyframes(page, door, { dir: 'build/artifacts/keyframes', set: 'S01-1990', seed: 1990 });
//   await kf.capture('start', { note: 'New game: the ferry shot' });
//   await kf.capture('checkpoint', { note: 'control back', expect: { control: { movesFrank: true, cutScene: false } } });
//   await kf.capture('failure', { note: 'O3 failed', error, consoleErrors, invariant });   // the diagnostic bundle
//   await kf.capture('end', { note: 'S01 done' });
//   const manifest = kf.finish();   // writes DIR/SET/keyframes.json; manifest.ok false when the set breaks the count
//
// Each keyframe is a full-size PNG of the page as drawn, beside the harness's own reads at that moment
// (screen(), and the door's control()), and the four rubric criteria screened by machine (harness/keyframe-rubric.json):
// pass, fail with its reasons, or unscreened. The judge then looks at the pictures and answers every criterion
// (harness/keyframe_rubric.py checks the answers). Nothing here asks the game what it drew: the picture is the
// browser's screenshot, the words and boxes are read from the page, people from harness/reads/reads.js.
// Keyframes stay in build/artifacts/ (ignored), never in git.
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RUBRIC = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'keyframe-rubric.json'), 'utf8'));
export const THRESHOLDS = Object.freeze({ ...RUBRIC.thresholds });
export const CRITERIA = Object.freeze(RUBRIC.criteria.map((c) => c.id));
const { min: MIN, max: MAX } = RUBRIC.count;
const SHOTS = RUBRIC.count.shots, SHOT_GAP_MS = RUBRIC.count.shot_gap_ms;

// Run in the page: the interface's boxes and the drawn names, read from the page as drawn.
function pageInterface(T) {
  const vw = window.innerWidth || 1, vh = window.innerHeight || 1;
  const visible = (el) => {
    if (!el.isConnected) return false;
    if (el.checkVisibility && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    let op = 1;
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.display === 'none' || cs.visibility === 'hidden') return false;
      op *= parseFloat(cs.opacity || '1');
    }
    if (op < 0.05) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    if (r.right <= 0 || r.bottom <= 0 || r.left >= vw || r.top >= vh) return false;
    return (el.innerText || '').trim().length > 0;
  };
  const rgba = (s) => { const m = /rgba?\(([^)]+)\)/.exec(s || ''); if (!m) return null; const p = m[1].split(',').map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
  const backOf = (el) => { for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const c = rgba(getComputedStyle(e).backgroundColor); if (c && c.a >= 0.9) return c; if (getComputedStyle(e).backgroundImage !== 'none') return null; } return null; };
  const faults = [], boxes = [];
  for (const el of document.querySelectorAll('[data-door]')) {
    if (!visible(el)) continue;
    const kind = el.getAttribute('data-door');
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    const text = (el.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 60);
    const box = { kind, text, left: Math.round(r.left), top: Math.round(r.top), right: Math.round(r.right), bottom: Math.round(r.bottom), fontPx: parseFloat(cs.fontSize || '16') };
    boxes.push(box);
    const where = `${kind} "${text}"`;
    if (r.left < -T.edge_px || r.top < -T.edge_px || r.right > vw + T.edge_px || r.bottom > vh + T.edge_px) faults.push(`${where} reaches outside the frame (${box.left},${box.top} to ${box.right},${box.bottom} in ${vw}x${vh})`);
    const hides = (v) => v === 'hidden' || v === 'clip' || v === 'scroll' || v === 'auto';
    if ((hides(cs.overflowX) && el.scrollWidth > el.clientWidth + T.edge_px) || (hides(cs.overflowY) && el.scrollHeight > el.clientHeight + T.edge_px)) faults.push(`${where} overflows its own box (${el.scrollWidth}x${el.scrollHeight} in ${el.clientWidth}x${el.clientHeight})`);
    else if (cs.textOverflow === 'ellipsis' && el.scrollWidth > el.clientWidth + T.edge_px) faults.push(`${where} is cut with an ellipsis`);
    // every ancestor that clips: the element must sit inside it
    for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
      const acs = getComputedStyle(a);
      if (!(hides(acs.overflowX) || hides(acs.overflowY))) continue;
      const ar = a.getBoundingClientRect();
      if (r.left < ar.left - T.edge_px || r.right > ar.right + T.edge_px || r.top < ar.top - T.edge_px || r.bottom > ar.bottom + T.edge_px) { faults.push(`${where} is clipped by an enclosing box`); break; }
    }
    if (el.children.length === 0 || kind === 'line' || kind === 'key' || kind === 'speaker' || kind === 'title' || kind === 'label') {
      if (box.fontPx < T.font_px_min) faults.push(`${where} is drawn at ${box.fontPx} px, under ${T.font_px_min}`);
      const fg = rgba(cs.color), bg = backOf(el);
      if (fg && bg) {
        const a = lum(fg), b = lum(bg), ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
        if (ratio < T.contrast_min) faults.push(`${where} has contrast ${ratio.toFixed(2)}, under ${T.contrast_min}`);
      }
    }
  }
  const labels = Array.from(document.querySelectorAll('[data-door="label"]')).filter(visible).map((el) => (el.innerText || '').replace(/\s+/g, ' ').trim());
  return { faults, boxes: boxes.slice(0, 60), labels, viewport: { w: vw, h: vh } };
}

// Run in the page: the screenshot's pixels, measured on a 160 by 90 draw of it.
async function pagePixels([b64, blackLevel]) {
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  const bmp = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
  const c = new OffscreenCanvas(160, 90), x = c.getContext('2d');
  x.drawImage(bmp, 0, 0, 160, 90);
  const d = x.getImageData(0, 0, 160, 90).data;
  let dark = 0, sum = 0, sq = 0; const n = d.length / 4;
  for (let i = 0; i < d.length; i += 4) {
    if (Math.max(d[i], d[i + 1], d[i + 2]) <= blackLevel) dark++;
    const l = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; sum += l; sq += l * l;
  }
  const mean = sum / n;
  return { nearBlack: +(dark / n).toFixed(4), lumaMean: +mean.toFixed(2), lumaStd: +Math.sqrt(Math.max(0, sq / n - mean * mean)).toFixed(2), w: bmp.width, h: bmp.height };
}

const asList = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);
const found = (want, texts) => { const re = new RegExp(want, 'i'); return texts.some((t) => re.test(t)); };

// The four machine screens for one frame. Exported for the tests and the rubric checker's selftest.
export function screenFrame({ pixels, iface, screen, control, prevFrame, expect }, T = THRESHOLDS) {
  const out = {};
  const scene = [];
  if (prevFrame != null && !(screen.frame > prevFrame)) scene.push(`the picture is not being drawn: drawn-frame count ${screen.frame}, the same as at the last keyframe`);
  if (pixels.nearBlack > T.near_black_max) scene.push(`near black: ${(pixels.nearBlack * 100).toFixed(1)}% of the screenshot at or under level ${T.black_level}`);
  if (pixels.lumaStd < T.luma_std_min) scene.push(`flat: luma spread ${pixels.lumaStd}, under ${T.luma_std_min}`);
  out.scene_readable = scene.length ? { machine: 'fail', why: scene } : { machine: 'pass', why: [] };
  const named = new Set(screen.people.filter((p) => p.label).map((p) => p.label));
  const floating = iface.labels.filter((l) => l && !named.has(l.slice(0, 80)));
  out.people_grounded = floating.length ? { machine: 'fail', why: floating.map((l) => `the name "${l}" is drawn over no drawn head`) } : { machine: 'pass', why: [] };
  out.interface_legible = iface.faults.length ? { machine: 'fail', why: iface.faults } : { machine: 'pass', why: [] };
  if (!expect || !Object.keys(expect).length) out.action_matches_state = { machine: 'unscreened', why: ['no expectation stated at this capture'] };
  else {
    const miss = [];
    const subs = screen.subtitles.map((s) => `${s.speaker || ''} ${s.text}`), prompts = screen.prompts.map((p) => `${p.control} ${p.text}`), panels = screen.panels.map((p) => `${p.title || ''} ${p.text}`);
    for (const w of asList(expect.subtitles)) if (!found(w, subs)) miss.push(`no subtitle matching /${w}/`);
    for (const w of asList(expect.prompts)) if (!found(w, prompts)) miss.push(`no prompt matching /${w}/`);
    for (const w of asList(expect.panels)) if (!found(w, panels)) miss.push(`no panel matching /${w}/`);
    if (expect.ledgerOpen != null && screen.ledgerOpen !== expect.ledgerOpen) miss.push(`the Ledger is ${screen.ledgerOpen ? 'open' : 'shut'}, expected ${expect.ledgerOpen ? 'open' : 'shut'}`);
    if (expect.peopleMin != null && screen.people.length < expect.peopleMin) miss.push(`${screen.people.length} people drawn, expected at least ${expect.peopleMin}`);
    if (expect.control) for (const [k, v] of Object.entries(expect.control)) if (!control || control[k] !== v) miss.push(`control().${k} is ${control ? control[k] : 'unread'}, expected ${v}`);
    out.action_matches_state = miss.length ? { machine: 'fail', why: miss } : { machine: 'pass', why: [] };
  }
  return out;
}

export function openKeyframes(page, door, { dir, set, seed = null, now = () => Date.now() }) {
  if (!dir || !set || !/^[A-Za-z0-9_.-]{1,80}$/.test(set)) throw new Error('openKeyframes needs dir and a plain set name');
  const folder = join(dir, set);
  mkdirSync(folder, { recursive: true });
  const frames = [];
  let prevFrame = null, n = 0;
  const capture = async (kind, { note = '', expect = null, error = null, consoleErrors = null, invariant = null } = {}) => {
    if (!RUBRIC.count.kinds.includes(kind)) throw new Error(`keyframe kind ${kind} is not one of ${RUBRIC.count.kinds.join(', ')}`);
    if (frames.length >= MAX) {
      if (kind !== 'failure' && kind !== 'end') return null; // the cap: only a failure or the end may still be taken
      let drop = -1;
      for (let i = frames.length - 1; i >= 0; i--) if (frames[i].kind === 'checkpoint') { drop = i; break; }
      if (drop < 0) throw new Error('keyframe cap reached with no checkpoint to give way');
      frames[drop].dropped = true; frames.splice(drop, 1);
    }
    n++;
    // On the stepped clock the page between ticks can composite blank frames in bursts of up to about 1.6 s (seen on
    // the A1 build: runs of one to six blank shots, none on the real clock), so up to SHOTS screenshots, SHOT_GAP_MS
    // apart (about 4 s in all with the shots' own time), are
    // taken and the first that is neither one flat colour nor 98% near black is kept; a picture that stays so through
    // all of them is what the game shows, and its screen fails. The blank shots are counted in the record.
    let png = null, pixels = null, blankShots = 0;
    for (let i = 0; i < SHOTS; i++) {
      png = await page.screenshot({ type: 'png' });
      pixels = await page.evaluate(pagePixels, [png.toString('base64'), THRESHOLDS.black_level]);
      if (pixels.lumaStd >= 0.5 && pixels.nearBlack < 0.98) break;
      blankShots++;
      if (i < SHOTS - 1) await page.waitForTimeout(SHOT_GAP_MS);
    }
    pixels.blankShots = blankShots;
    const file = `${String(n).padStart(2, '0')}-${kind}.png`;
    writeFileSync(join(folder, file), png);
    const screen = await page.evaluate(() => window.__ledgerReads.screen());
    const control = door && door.control ? await door.control() : null;
    const iface = await page.evaluate(pageInterface, THRESHOLDS);
    const clock = await page.evaluate(() => { const c = window.__ledgerClock; return c ? { tick: c.clock.tick, gameMinutes: +c.clock.gameMinutes.toFixed(3) } : null; });
    const machine = screenFrame({ pixels, iface, screen, control, prevFrame, expect });
    prevFrame = screen.frame;
    const frame = { n, kind, file, note: String(note).slice(0, 300), at: new Date(now()).toISOString(), clock, expect, machine, reads: { screen, control }, pixels, interface: { boxes: iface.boxes, viewport: iface.viewport } };
    if (kind === 'failure') {
      // the diagnostic bundle (BUILD-METHOD 4.12): seed, game-clock time, faults and console errors, the invariant breached
      const faults = await page.evaluate(() => { try { const f = window.LEDGER && window.LEDGER.game && window.LEDGER.game.faults; return Array.isArray(f) ? f.map(String).slice(0, 50) : null; } catch { return null; } });
      frame.bundle = { seed, clock, faults, consoleErrors: asList(consoleErrors).map((e) => String(e).slice(0, 300)).slice(0, 30), invariant: invariant ? String(invariant).slice(0, 500) : null, error: error ? String(error && error.message || error).slice(0, 500) : null, screenshot: file };
    }
    frames.push(frame);
    return frame;
  };
  const finish = () => {
    const kinds = frames.map((f) => f.kind);
    const problems = [];
    if (frames.length < MIN) problems.push(`${frames.length} keyframes, under ${MIN}`);
    if (frames.length > MAX) problems.push(`${frames.length} keyframes, over ${MAX}`);
    if (kinds[0] !== 'start') problems.push('the first keyframe is not the start');
    if (!kinds.includes('end') && !kinds.includes('failure')) problems.push('no end keyframe (and no failure standing for it)');
    const manifest = {
      set, seed, made: new Date(now()).toISOString(), rubric: 'harness/keyframe-rubric.json', thresholds: THRESHOLDS,
      ok: problems.length === 0, problems, frames,
      machineFails: frames.flatMap((f) => CRITERIA.filter((c) => f.machine[c].machine === 'fail').map((c) => ({ n: f.n, criterion: c, why: f.machine[c].why }))),
    };
    writeFileSync(join(folder, 'keyframes.json'), JSON.stringify(manifest, null, 1));
    return manifest;
  };
  return Object.freeze({ capture, finish, folder });
}
