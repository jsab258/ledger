// B6-O6's judged half: the light cue at the frame's corners through AX-11's three colour-blind simulations, a fresh
// reviewer naming its meaning (B6 Finish, From C5, LOOK-FIRST-1; AX-11 Standard and Test, as C5-O8 runs them).
// In the light-and-dark drill's run by keys, one seed after another, the first frame at each light value the drill
// shows (doorway 0.12, unlit street 0.25, lamp 0.7, day 1; read by LEDGER.lightOnFrank, within 0.02) is kept, and put
// through the Machado, Oliveira and Fernandes (2009) simulations at severity 1 for protanopia, deuteranopia and
// tritanopia in linear RGB (C5-O8's matrices). The frames and their simulations are left in B6_AX11 (default
// build/artifacts/ax11/B6) with frames.json; B6_AX11_VERDICTS names the fresh reviewer's record, a JSON list with one
// entry per frame and simulation {frame, sim, cue: "light cue", meaning, readable}: every entry names the cue's meaning
// (how lit Frank stands, so how far he can be seen) and readable true. With no record the half reports "judge owed"
// and O6 fails. At least three light values must be kept per seed (the doorway, the unlit street and the lamp).
// Each frame in frames.json carries the build id and its picture's SHA-256; each verdict must carry the same two, so a
// record made for another build or other pictures is refused. The folder is emptied at the start of every run. A
// meaning must speak of light or dark (the cue's meaning: how lit Frank stands).
// The judge is the blind judge of verify.md (its standard names no model or builder). Read-only to the builder.
import { mkdirSync, writeFileSync, existsSync, readFileSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { openGame, REPO, DRILLS, DRIVERS, LIGHTS, LIGHT_NEAR, LOGS, gameRead } from './b6lib.mjs';
const DIR = process.env.B6_AX11 || join(REPO, 'build', 'artifacts', 'ax11', 'B6');
const VERDICTS = process.env.B6_AX11_VERDICTS || null;
const SIMS = {
  protanopia: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deuteranopia: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  tritanopia: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
};
async function simulate(page, png) {
  return page.evaluate(async ([b64, sims]) => {
    const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    const bmp = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
    const out = {};
    const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    const enc = (v) => { v = Math.min(1, Math.max(0, v)); return 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055); };
    for (const [name, m] of Object.entries(sims)) {
      const c = new OffscreenCanvas(bmp.width, bmp.height), x = c.getContext('2d'); x.drawImage(bmp, 0, 0);
      const im = x.getImageData(0, 0, c.width, c.height), d = im.data;
      for (let i = 0; i < d.length; i += 4) {
        const r = lin(d[i]), g = lin(d[i + 1]), b = lin(d[i + 2]);
        d[i] = enc(m[0][0] * r + m[0][1] * g + m[0][2] * b); d[i + 1] = enc(m[1][0] * r + m[1][1] * g + m[1][2] * b); d[i + 2] = enc(m[2][0] * r + m[2][1] * g + m[2][2] * b);
      }
      x.putImageData(im, 0, 0);
      const blob = await c.convertToBlob({ type: 'image/jpeg', quality: 0.85 });
      const buf = new Uint8Array(await blob.arrayBuffer()); let s = ''; for (let i = 0; i < buf.length; i += 32768) s += String.fromCharCode(...buf.subarray(i, i + 32768));
      out[name] = btoa(s);
    }
    return out;
  }, [png.toString('base64'), SIMS]);
}
export async function judgeColourBlind(dist, seeds) {
  rmSync(DIR, { recursive: true, force: true });
  mkdirSync(DIR, { recursive: true });
  const frames = [], misses = [];
  const p = join(DRIVERS, `${DRILLS[0].file}.mjs`);
  if (!existsSync(p)) return { pass: false, misses: [`no driver at test/drivers/lab-stealth/${DRILLS[0].file}.mjs`], dir: DIR };
  const mod = await import(pathToFileURL(p).href);
  for (const seed of seeds) {
    const g = await openGame(dist, { seed, log: join(LOGS, `ax11-${seed}.jsonl`) });
    const kept = new Set();
    try {
      let since = 0;
      const take = async () => {
        const l = await gameRead(g.page, 'lightOnFrank');
        if (typeof l.value !== 'number') return;
        const k = Object.keys(LIGHTS).find((n) => Math.abs(LIGHTS[n] - l.value) <= LIGHT_NEAR);
        if (!k || kept.has(k)) return;
        kept.add(k);
        const png = await g.page.screenshot({ type: 'png' });
        const id = `${seed}-${k}`;
        const sha256 = createHash('sha256').update(png).digest('hex');
        writeFileSync(join(DIR, `${id}-normal.png`), png);
        for (const [s, jpeg] of Object.entries(await simulate(g.page, png))) writeFileSync(join(DIR, `${id}-${s}.jpg`), Buffer.from(jpeg, 'base64'));
        frames.push({ frame: id, light: l.value, cue: 'light cue', build: g.launched && g.launched.build, sha256 });
      };
      const base = {};
      for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') base[c] = (a) => g.door[c](a);
      base.tick = async (a = {}) => { const r = await g.door.tick(a); since += Number.isInteger(a.steps) ? a.steps : Number.isInteger(a.frames) ? a.frames : 1; if (since >= 30) { since = 0; await take(); } return r; };
      const door = Object.freeze({ ...base });
      await mod.start(door, { seed });
      await mod.default(door, { seed });
    } catch (e) {
      misses.push(`${seed}: ${String(e && e.message || e).slice(0, 200)}`);
    } finally { await g.close(); }
    if (!['doorway', 'unlit_street', 'lamp'].every((k) => kept.has(k))) misses.push(`${seed}: frames kept at ${[...kept].join(', ') || 'no light value'}; the doorway, the unlit street and the lamp owed`);
  }
  writeFileSync(join(DIR, 'frames.json'), JSON.stringify(frames, null, 1));
  let judge = 'judge owed: no fresh reviewer record (B6_AX11_VERDICTS)';
  if (VERDICTS) {
    if (!existsSync(VERDICTS)) judge = `no record at ${VERDICTS}`;
    else {
      let v = null; const bad = [];
      try { v = JSON.parse(readFileSync(VERDICTS, 'utf8')); } catch (e) { bad.push(`the record does not parse: ${String(e).slice(0, 100)}`); }
      if (v !== null && !Array.isArray(v)) { bad.push('the record is not a list'); v = null; }
      if (v) for (const f of frames) for (const s of Object.keys(SIMS)) {
        const e = v.find((x) => x && x.frame === f.frame && x.sim === s);
        if (!e) bad.push(`${f.frame} ${s}: no verdict`);
        else if (e.build !== f.build || e.sha256 !== f.sha256) bad.push(`${f.frame} ${s}: the verdict is for another build or picture`);
        else if (typeof e.meaning !== 'string' || !/\b(light|lit|dark|shadow|seen)\b/i.test(e.meaning) || e.readable !== true) bad.push(`${f.frame} ${s}: the light cue not named or not readable`);
      }
      judge = bad.length ? `judged: refused (${bad.slice(0, 6).join('; ')})` : 'judged: passed';
    }
  }
  if (judge !== 'judged: passed') misses.push(judge);
  return { pass: misses.length === 0 && frames.length > 0, misses, frames: frames.length, dir: DIR };
}
