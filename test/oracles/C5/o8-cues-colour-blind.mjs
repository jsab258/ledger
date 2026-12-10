// C5-O8 Every cue built by now still reads under the three colour-blind simulations.
// Source: AX-11 Standard and Test ("Every cue passes a check under simulated protanopia, deuteranopia and tritanopia:
// the meaning is still readable. Test: S: 40 frames with cues, put through the three simulations; a fresh reviewer
// names each cue's meaning"); STAGE-1-PROMPT 5 C5 Builds AX-11 and Finish ("AX-11's pass covers the cues built by
// now"; its light cue judged at B6, the cab at B2, C1 to C4's cues at C4).
// Expected: 40 frames with cues, 20 a seed, taken while the frozen S01 walk driver walks from New game to Mickey's
// door and the use key takes Frank into the office (a frame when the door's screen() shows at least one prompt,
// subtitle, panel or drawn name, at least 60 steps after the last one kept), each put through the Machado, Oliveira
// and Fernandes (2009) simulations at severity 1 for protanopia, deuteranopia and tritanopia, applied in linear RGB.
// The machine half: 40 frames kept, each with its cues listed, every simulated picture neither flat nor near black
// (keyframe-rubric thresholds). The judged half: the frames and their simulations are left in C5_AX11 (default
// build/artifacts/ax11/C5); C5_AX11_VERDICTS names the fresh reviewer's record, a JSON list with one entry per frame
// and simulation {frame, sim, cues: [{cue, meaning, readable}]}, every listed cue named with a meaning and readable
// true. Without a record O8 reports "judge owed" and fails.
// Planted faults (calibration): a prompt drawn red on green (unreadable under deuteranopia, by the judge); a frame
// cleared to black (machine).
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { distOf, SEEDS, guarded, report, openGame, RUBRIC, watchedDoor, WALK, LOGS, REPO } from './c5lib.mjs';
const NAME = 'C5-O8 cues under three colour-blind simulations';
const SOURCE = 'AX-11 Standard and Test; STAGE-1-PROMPT 5 C5 Builds AX-11 and Finish';
const DIR = process.env.C5_AX11 || join(REPO, 'build', 'artifacts', 'ax11', 'C5');
const VERDICTS = process.env.C5_AX11_VERDICTS || null;
const PER_SEED = 20, GAP = 60;
const SIMS = {
  protanopia: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deuteranopia: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  tritanopia: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
};
async function simulate(page, png) {
  return page.evaluate(async ([b64, sims, lvl]) => {
    const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    const bmp = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
    const out = {};
    const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    const enc = (v) => { v = Math.min(1, Math.max(0, v)); return 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055); };
    for (const [name, m] of Object.entries(sims)) {
      const c = new OffscreenCanvas(bmp.width, bmp.height), x = c.getContext('2d'); x.drawImage(bmp, 0, 0);
      const im = x.getImageData(0, 0, c.width, c.height), d = im.data; let dark = 0, sum = 0, sq = 0; const n = d.length / 4;
      for (let i = 0; i < d.length; i += 4) {
        const r = lin(d[i]), g = lin(d[i + 1]), b = lin(d[i + 2]);
        d[i] = enc(m[0][0] * r + m[0][1] * g + m[0][2] * b); d[i + 1] = enc(m[1][0] * r + m[1][1] * g + m[1][2] * b); d[i + 2] = enc(m[2][0] * r + m[2][1] * g + m[2][2] * b);
        if (Math.max(d[i], d[i + 1], d[i + 2]) <= lvl) dark++; const l = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; sum += l; sq += l * l;
      }
      x.putImageData(im, 0, 0);
      const blob = await c.convertToBlob({ type: 'image/jpeg', quality: 0.85 });
      const buf = new Uint8Array(await blob.arrayBuffer()); let s = ''; for (let i = 0; i < buf.length; i += 32768) s += String.fromCharCode(...buf.subarray(i, i + 32768));
      const mean = sum / n;
      out[name] = { jpeg: btoa(s), nearBlack: dark / n, lumaStd: Math.sqrt(Math.max(0, sq / n - mean * mean)) };
    }
    return out;
  }, [png.toString('base64'), SIMS, RUBRIC.thresholds.black_level]);
}
await guarded(NAME, SOURCE, async () => {
  const dist = distOf(process.argv);
  mkdirSync(DIR, { recursive: true });
  const walk = (await import(WALK)).default;
  const misses = [], frames = [];
  for (const seed of SEEDS) {
    const g = await openGame(dist, { seed, log: join(LOGS, `o8-${seed}.jsonl`) });
    let kept = 0, last = -1e9;
    try {
      if (!g.launched || g.launched.ok !== true) throw new Error('launch failed');
      const take = async (t) => {
        if (kept >= PER_SEED || t - last < GAP) return;
        const sc = await g.door.screen();
        const cues = [...(sc.prompts || []).map((p) => `prompt: ${p.text}`), ...(sc.subtitles || []).map((s) => `subtitle: ${s.text}`), ...(sc.panels || []).map((p) => `panel: ${(p.title || p.text).slice(0, 60)}`), ...(sc.people || []).filter((p) => p.label).map((p) => `name: ${p.label}`)];
        if (!cues.length) return;
        last = t; kept++;
        const png = await g.page.screenshot({ type: 'png' });
        const id = `${seed}-${String(kept).padStart(2, '0')}`;
        writeFileSync(join(DIR, `${id}-normal.png`), png);
        const sims = await simulate(g.page, png);
        for (const [s, r] of Object.entries(sims)) {
          writeFileSync(join(DIR, `${id}-${s}.jpg`), Buffer.from(r.jpeg, 'base64'));
          if (r.nearBlack > RUBRIC.thresholds.near_black_max || r.lumaStd < 0.5) misses.push(`${id} ${s}: picture flat or near black (near black ${r.nearBlack.toFixed(3)}, spread ${r.lumaStd.toFixed(2)})`);
        }
        frames.push({ frame: id, step: t, cues });
      };
      await walk(watchedDoor(g.door, 10, take), { seed });
      await g.door.press({ device: 'keyboard', control: 'KeyE', action: 'tap' });
      for (let i = 0; i < 30 && kept < PER_SEED; i++) { await g.door.tick({ steps: 10 }); await take(100000 + i * 10 * 7); }
    } finally { await g.close(); }
    if (kept < PER_SEED) misses.push(`${seed}: ${kept} frames with cues, ${PER_SEED} owed`);
  }
  writeFileSync(join(DIR, 'frames.json'), JSON.stringify(frames, null, 1));
  let judge = 'judge owed: no fresh reviewer record (C5_AX11_VERDICTS)';
  if (VERDICTS) {
    if (!existsSync(VERDICTS)) judge = `no record at ${VERDICTS}`;
    else {
      const v = JSON.parse(readFileSync(VERDICTS, 'utf8')), bad = [];
      for (const f of frames) for (const s of Object.keys(SIMS)) {
        const e = v.find((x) => x.frame === f.frame && x.sim === s);
        if (!e) { bad.push(`${f.frame} ${s}: no verdict`); continue; }
        if (!Array.isArray(e.cues) || e.cues.length < f.cues.length) bad.push(`${f.frame} ${s}: ${f.cues.length} cues, ${(e.cues || []).length} named`);
        for (const c of e.cues || []) if (!c.meaning || c.readable !== true) bad.push(`${f.frame} ${s}: ${c.cue} not readable`);
      }
      judge = bad.length ? `judged: refused (${bad.slice(0, 6).join('; ')})` : 'judged: passed';
    }
  }
  if (judge !== 'judged: passed') misses.push(judge);
  report(NAME, SOURCE, misses.length === 0, { misses: misses.slice(0, 40), measured: { frames: frames.length, cuesFirst: frames.slice(0, 4) }, dir: DIR });
});
