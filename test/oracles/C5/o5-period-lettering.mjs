// C5-O5 Period lettering.
// Source: STAGE-1-PROMPT 5 C5 Finish "period lettering"; 5.12.9 item 12 ("Lettering in the world uses period faces
// from dated photographs, from fonts on the licence allowlist (5.12.5)"; "Saltline's modern display faces ... are left
// out"); 5.12.5 Labels ("drawn on 2D canvases with period faces"); ledger-v2/research/license-allowlist.md items 7 (OFL
// 1.1, its licence text shipped beside the font) and 14 (Special Elite, Apache 2.0, the browser prototype only).
// Expected, each seed, from New game through 600 ticks of play (the textures the street draws by then):
//   - every face asked for when the game draws text on a texture canvas (fonts-init.js) is listed in
//     data/letters-and-print.json world_faces, each entry {family, photo, photo_date, licence}: photo naming the dated
//     photograph the face is taken from, photo_date a date in 1990 or before (YYYY or YYYY-MM-DD), licence "OFL 1.1",
//     or "Apache 2.0" for Special Elite alone;
//   - every such face is a font face the page has loaded (document.fonts, status "loaded"), so no fallback face
//     (Georgia, Impact, a system face) draws the lettering;
//   - every font file the page fetched came from the game's own folder (no web font service), and the game's folder
//     holds an OFL licence text when any face is OFL (a file whose name has OFL or LICENSE/LICENCE in it).
// Planted faults (calibration): a face missing from world_faces; a face listed but not loaded (the system fallback).
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { distOf, SEEDS, guarded, report, openGame, LOGS, REPO } from './c5lib.mjs';
const here = dirname(fileURLToPath(import.meta.url));
const NAME = 'C5-O5 period lettering';
const SOURCE = 'STAGE-1-PROMPT 5 C5 Finish (period lettering); 5.12.9 item 12; 5.12.5 Labels; licence allowlist items 7 and 14';
const files = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? files(join(d, f)) : [join(d, f)]));
await guarded(NAME, SOURCE, async () => {
  const dist = distOf(process.argv);
  const lp = JSON.parse(readFileSync(join(REPO, 'data', 'letters-and-print.json'), 'utf8'));
  const listed = Array.isArray(lp.world_faces) ? lp.world_faces : [];
  const misses = [], measured = {};
  if (!listed.length) misses.push('data/letters-and-print.json has no world_faces list');
  for (const f of listed) {
    if (!f.family || !f.photo) misses.push(`world_faces ${JSON.stringify(f).slice(0, 80)}: family and photo owed`);
    const y = parseInt(String(f.photo_date || '').slice(0, 4), 10);
    if (!(y >= 1800 && y <= 1990)) misses.push(`world_faces ${f.family}: photo_date ${f.photo_date} not 1990 or before`);
    if (!(f.licence === 'OFL 1.1' || (f.licence === 'Apache 2.0' && /special elite/i.test(f.family || '')))) misses.push(`world_faces ${f.family}: licence ${f.licence} not on the allowlist`);
  }
  const names = new Set(listed.map((f) => String(f.family).toLowerCase()));
  const distFiles = files(dist).map((p) => p.slice(dist.length + 1));
  for (const seed of SEEDS) {
    const g = await openGame(dist, { seed, log: join(LOGS, `o5-${seed}.jsonl`), extra: [join(here, 'fonts-init.js')] });
    try {
      if (!g.launched || g.launched.ok !== true) throw new Error('launch failed');
      await g.door.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
      await g.door.tick({ steps: 1 });
      await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
      await g.door.tick({ steps: 600 });
      const r = await g.page.evaluate(() => ({
        used: [...window.__c5Faces.values()],
        loaded: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/^["']|["']$/g, '')),
        fontFiles: performance.getEntriesByType('resource').map((e) => e.name).filter((u) => /\.(woff2?|ttf|otf)(\?|$)/i.test(u)),
        origin: location.origin,
      }));
      const loaded = new Set(r.loaded.map((x) => x.toLowerCase()));
      measured[seed] = { used: r.used.map((u) => `${u.family} (${u.texts.join(' | ')})`), loaded: r.loaded, fontFiles: r.fontFiles.length };
      if (!r.used.length) misses.push(`${seed}: no lettering drawn on a texture canvas`);
      for (const u of r.used) {
        if (!names.has(u.family.toLowerCase())) misses.push(`${seed}: face "${u.family}" (${u.texts.join(' | ')}) not in world_faces`);
        if (!loaded.has(u.family.toLowerCase())) misses.push(`${seed}: face "${u.family}" not loaded by the page, so a fallback draws it`);
      }
      for (const u of r.fontFiles) if (!u.startsWith(r.origin)) misses.push(`${seed}: font fetched from ${u.slice(0, 80)}, not the game's folder`);
    } finally { await g.close(); }
  }
  if (listed.some((f) => f.licence === 'OFL 1.1') && !distFiles.some((p) => /OFL|LICEN[CS]E/i.test(p))) misses.push("no OFL licence text in the game's folder");
  report(NAME, SOURCE, misses.length === 0, { misses: [...new Set(misses)].slice(0, 40), measured });
});
