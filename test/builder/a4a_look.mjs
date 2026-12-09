// A4a builder's check (not an oracle): one seed, in play as the A4a oracles reach it; prints each S01 place's drawn
// share, the doors drawn against the whitelist, any page error, and saves a picture from each fixed stand and from
// the game's own camera into OUT (a folder outside the repository: pictures are never committed).
//   node test/builder/a4a_look.mjs DIST OUT [seed]
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PLACES, WHITELIST, REPO, openInPlay, standAt, picture } from '../oracles/A4a/a4alib.mjs';
const RUBRIC = JSON.parse(readFileSync(join(REPO, 'harness', 'keyframe-rubric.json'), 'utf8'));
// the picture as composited (the stepped clock can composite blank frames between ticks: the oracle's own retry), then saved
const save = async (g, file, what) => {
  const m = await picture(g.page, RUBRIC);
  writeFileSync(file, await g.page.screenshot({ type: 'png' }));
  console.log(`${what}: near black ${m.nearBlack}, luma spread ${m.lumaStd}, blank shots ${m.blankShots}`);
};
const [dist, out, seedArg] = process.argv.slice(2);
const seed = Number(seedArg || 1990);
mkdirSync(out, { recursive: true });
const g = await openInPlay(dist, seed, 'look');
try {
  const low = [];
  for (const p of PLACES.places) {
    const r = await g.page.evaluate((s) => window.__ledgerReads.drawn(s), { outline: p.outline, minTop: p.min_top == null ? undefined : p.min_top, maxSpan: p.max_span, centreGrow: p.centre_grow });
    if (!r.ok || r.share < p.min_share) low.push(`${p.id} ${r.ok ? r.share : r.error}`);
  }
  console.log('places under their share:', low.length ? low.join('; ') : 'none of ' + PLACES.places.length);
  const d = await g.page.evaluate(() => window.__ledgerReads.doors());
  const byId = new Map(WHITELIST.doors.map((w) => [w.id, w]));
  const owed = WHITELIST.doors.filter((w) => PLACES.places.some((p) => p.id === w.building)).map((w) => w.id);
  const seen = new Set(d.doors.map((x) => x.id));
  const off = d.doors.filter((x) => !byId.has(x.id) || Math.hypot(x.x - byId.get(x.id).x, x.y - byId.get(x.id).y) > WHITELIST.rules.door_radius_m);
  console.log(`doors drawn ${d.doors.length}, twice ${d.doors.length - seen.size}, off the whitelist or its place ${off.length}, owed and missing ${owed.filter((id) => !seen.has(id)).length} of ${owed.length}`);
  for (const s of PLACES.stands) {
    await standAt(g, s);
    await save(g, join(out, `${seed}-${s.id}.png`), 'stand ' + s.id);
  }
  await g.page.evaluate(() => window.__ledgerReads.view(null));
  await g.door.tick({ steps: 2 });
  await save(g, join(out, `${seed}-own-camera.png`), 'own camera');
  console.log('page errors:', g.errors.length ? g.errors.slice(0, 5).join(' | ') : 'none');
} finally { await g.close(); }
