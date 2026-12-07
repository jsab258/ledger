// A1-O8 No layer calls upward: the simulation never imports presentation.
// Source: blueprint 9.13.1 Standard: "no layer calls upward" (Test: "S: import check"); TP-02.5 "Layer 5:
// Presentation"; TP-05 "Simulation and renderer sharing state" (8.11.2: "the renderer interpolates and never
// writes game state").
// Expected: src/game/ holds at least one simulation file, and no file there imports (static import, export from,
// dynamic import or require) a module under src/render/ or any ui.js or audio.js (the presentation files the
// determinism lint names). A src/game/ with no files fails: an import check that read nothing is not clean.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, dirname, resolve, relative, basename } from 'node:path';
import { REPO, report } from './lib.mjs';
const SOURCE = 'blueprint 9.13.1 ("no layer calls upward"; import check); TP-02.5; TP-05; blueprint 8.11.2';
const GAME = join(REPO, 'src', 'game');
const files = [];
const walk = (d) => { if (!existsSync(d)) return; for (const f of readdirSync(d).sort()) { const p = join(d, f); if (statSync(p).isDirectory()) { if (f !== 'node_modules') walk(p); } else if (/\.m?[jt]s$/.test(f)) files.push(p); } };
walk(GAME);
const upward = [];
const RE = /(?:import\s[^'"]*?from\s*|import\s*\(\s*|export\s[^'"]*?from\s*|require\s*\(\s*|import\s+)['"]([^'"]+)['"]/g;
for (const f of files) {
  const text = readFileSync(f, 'utf8');
  for (const m of text.matchAll(RE)) {
    const spec = m[1];
    if (!spec.startsWith('.') && !spec.startsWith('/')) continue;
    const target = relative(REPO, resolve(dirname(f), spec)).replace(/\\/g, '/');
    if (target.startsWith('src/render/') || target === 'src/render' || /^(ui|audio)\.m?js$/.test(basename(target)) || /^(ui|audio)$/.test(basename(target))) upward.push(`${relative(REPO, f)} imports ${spec}`);
  }
}
report('A1-O8 layers', SOURCE, files.length > 0 && upward.length === 0, { simulationFiles: files.length, upward: upward.slice(0, 20) });
