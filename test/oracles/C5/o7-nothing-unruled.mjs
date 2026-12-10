// C5-O7 Nothing on 5.12.9's list in the look code (regression guard at the opening; see README).
// Source: 5.12.9 Standard and S line ("nothing on this list appears in the build without a ruling. Test: S: at each
// look step, a script finds none of the named parts (lens dirt texture, anamorphic streak, flare ghosts, procedural
// cloud deck, thunder, a weapon camera) in the look code, and the look code is read against the rest of this list");
// STAGE-1-PROMPT 5 C5 Builds 5.12.9 (C5 is the first look step).
// Expected: no file under src/ (the game's code; the look code is src/render/ and src/light.js, and the rest is
// scanned too so a part cannot sit outside them) matches any named part's pattern below, comments included. The
// reading "against the rest of this list" is the verifier's at the audit (README).
// Planted faults (calibration): a line "const lensDirt = loadTexture('lens_dirt.png')" in src/render/effects.js; a
// "thunder" sound call in src/audio.js.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { guarded, report, REPO } from './c5lib.mjs';
const NAME = "C5-O7 nothing on 5.12.9's list in the look code";
const SOURCE = '5.12.9 Standard and S line; STAGE-1-PROMPT 5 C5 Builds 5.12.9';
const PARTS = [
  ['lens dirt texture', /lens[\s_-]*dirt|dirt[\s_-]*mask/i],
  ['anamorphic streak', /anamorph/i],
  ['flare ghosts', /flare[\s_-]*ghost|ghost[\s_-]*flare|lens[\s_-]*flare|LensflareElement|Lensflare\b/i],
  ['procedural cloud deck', /cloud[\s_-]*decks?\b|procedural[\s_-]*cloud|volumetric[\s_-]*cloud|\b(high|low)[\s_-]*deck\b|\bscud\b/i],
  ['thunder', /thunder/i],
  ['a weapon camera', /weapon[\s_-]*cam|gun[\s_-]*cam|view[\s_-]*model|first[\s_-]*person[\s_-]*weapon/i],
];
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : /\.(m?js|glsl|frag|vert|json)$/.test(f) ? [join(d, f)] : []));
await guarded(NAME, SOURCE, async () => {
  const root = process.env.C5_SRC || join(REPO, 'src');
  const misses = [];
  const files = walk(root);
  for (const f of files) {
    const lines = readFileSync(f, 'utf8').split('\n');
    lines.forEach((l, i) => { for (const [name, rx] of PARTS) if (rx.test(l)) misses.push(`${f.slice(root.length + 1)}:${i + 1} ${name}: ${l.trim().slice(0, 100)}`); });
  }
  report(NAME, SOURCE, misses.length === 0, { misses: misses.slice(0, 40), measured: { files: files.length } });
});
