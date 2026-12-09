// A4a builder's probe (8.11.1 page open to title; A1-O11 records the time to title, judged on his PC). How long the
// page stands still once its title is up: the map's town is built just after the title shows (src/main.js), in one
// piece, and while it is built the page draws nothing and takes no key. A1-O11 reads the title by asking the page
// every 250 ms, so a page that stands still answers late and its reading grows by the wait.
//   node test/builder/a4a_probe_title_block.mjs DIST [--openings 2] [--watch-ms 6000]
// Opens the built game with no door call, as A1-O11 does, and reads from the page itself: when "New game" was first
// there to see (a watcher on the page's own tree, stamped by the page's clock), and every stretch over 50 ms in which
// the page's main thread was held (the browser's own long-task record), from the page's start until --watch-ms after
// the title. Prints one JSON line. Not a driver, not an oracle and not a deciding run: it holds no line of its own
// and judges nothing; times in the cloud's software renderer say little about his PC.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { openGame } from '../oracles/A1/lib.mjs';

const args = process.argv.slice(2);
const argOf = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const dist = args[0];
if (!dist) {
  console.log('usage: node test/builder/a4a_probe_title_block.mjs DIST [--openings 2] [--watch-ms 6000]');
  process.exit(3);
}
const OPENINGS = Number(argOf('--openings', 2));
const WATCH = Number(argOf('--watch-ms', 6000));
const LOGS = process.env.A4A_SCREEN_LOG_DIR || join(tmpdir(), 'ledger-builder-A4a');

// Installed before the game loads (an init script, as A1's oracles install theirs): the long-task record and the
// title's first sight, both on the page's own clock.
const WATCHER = `(() => {
  if (window.__a4aTitle) return;
  const rec = { long: [], titleAt: null };
  window.__a4aTitle = rec;
  try {
    new PerformanceObserver((l) => { for (const e of l.getEntries()) rec.long.push({ at: Math.round(e.startTime), ms: Math.round(e.duration) }); }).observe({ type: 'longtask', buffered: true });
  } catch (e) { rec.noLongTasks = String(e); }
  const seen = () => {
    if (rec.titleAt !== null) return true;
    for (const b of document.querySelectorAll('button')) {
      if (/^\\s*New game\\s*$/i.test(b.textContent || '') && b.offsetParent !== null) { rec.titleAt = Math.round(performance.now()); return true; }
    }
    return false;
  };
  new MutationObserver((_, o) => { if (seen()) o.disconnect(); }).observe(document, { childList: true, subtree: true, attributes: true });
})();`;
mkdirSync(LOGS, { recursive: true });
const WATCHER_FILE = join(LOGS, 'a4a-title-watcher.js');
writeFileSync(WATCHER_FILE, WATCHER);

const out = [];
for (let n = 1; n <= OPENINGS; n++) {
  const g = await openGame(dist, { seed: 1990, clock: 'real', log: join(LOGS, `title-block-${n}.jsonl`), launch: false, extra: [WATCHER_FILE] });
  try {
    const t0 = Date.now();
    let rec = null;
    while (Date.now() - t0 < 120000) {
      rec = await g.page.evaluate(() => window.__a4aTitle);
      if (rec && rec.titleAt !== null) break;
      await g.page.waitForTimeout(100);
    }
    await g.page.waitForTimeout(WATCH);
    rec = await g.page.evaluate(() => window.__a4aTitle);
    const after = rec.long.filter((e) => rec.titleAt !== null && e.at + e.ms > rec.titleAt - 100);
    out.push({
      opening: n,
      titleSeenAtMs: rec.titleAt,
      longestAfterTitleMs: after.reduce((a, e) => Math.max(a, e.ms), 0),
      heldAfterTitleMs: after.reduce((a, e) => a + e.ms, 0),
      longAfterTitle: after.slice(0, 12),
      longBeforeTitle: rec.long.filter((e) => !after.includes(e)).map((e) => e.ms).sort((a, b) => b - a).slice(0, 6),
      noLongTasks: rec.noLongTasks || null,
      pageErrors: g.errors.length,
    });
  } finally {
    await g.close();
  }
}
console.log(JSON.stringify({ probe: 'A4a title block', dist, watchMs: WATCH, openings: out }));
