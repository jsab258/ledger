// C5b-O3 Every car on the street carries its own pass record, or is not there.
// Source: STAGE-1-PROMPT 5 C5b Builds (the cars as a gated part: made in code from period photographs of ordinary
// British cars of 1985 to 1990, class averages of small hatch, family saloon, estate and van, right-hand drive,
// invented period plates, no badges) and Finish (the five faults each named and passed: "the cars are low-detail
// blocks"); his ruling of 2 Oct (no cars is better than box cars); production/research/period-vehicles-and-props/
// N09-13-CAR-COSTS-2026-11-08.md (why cars are made in code; right-hand drive, invented plates, no badges); BLUEPRINT-04
// 4.6.1 (fictional makes only, a look-alike check; prior research: background cars 5,000 to 25,000 triangles).
// Expected, each seed, in play, by the scene as drawn (LEDGER.scene), the game's car list (look({ cars: true }).cars,
// README) and the kinds view:
//   - the game lists its cars: each {id, kind, model, plate, rhd, badges, drawn, withdrawn};
//   - no visible object of a car's size (c5blib CAR_SIZE) stands on a carriageway of data/map.json unless it is a
//     marked car (userData.ledgerCar): an unmarked car-sized thing in the road is a car that escaped its check;
//   - every marked car is in the list with drawn true, and every listed car drawn true is in the scene;
//   - every drawn car: kind one of small_hatch, family_saloon, estate, van; rhd true; badges 0; its plate an invented
//     prefix registration of 1984 to 1991 (PLATE); at least CAR_TRIS_MIN triangles as the oracle counts them (a
//     screen against box cars; the detail itself is the judge's);
//   - every drawn car's id and model carry a pass record in C5B_VERDICTS cars (README): a car that fails its own check
//     comes off the street (drawn false, withdrawn its reason) and the step goes on without it;
//   - at the three stands, the kinds view's car pixels lie within the drawn cars' projected bounds (a car drawn but
//     merged into the town and not marked fails here), at most STRAY_MAX of the frame outside them.
// With no car drawn, no record is needed. Planted faults (calibration, README): the head (no list); a box car of 12
// triangles marked and listed; an unmarked car on Quay Street; a drawn car with no record.
import { existsSync, readFileSync } from 'node:fs';
import { distOf, SEEDS, guarded, report, openInPlay, standAt, STANDS, lookSet, sceneCars, onCarriageway, kindsPicture, analyse, projector, settle, KINDS, KEY_TOL } from './c5blib.mjs';
const NAME = 'C5b-O3 every car on the street passed its own check, or is absent';
const SOURCE = 'STAGE-1-PROMPT 5 C5b Builds (the cars as a gated part) and Finish (the cars fault); his ruling of 2 Oct; N09-13-CAR-COSTS';
const VERDICTS = process.env.C5B_VERDICTS || null;
const CLASSES = ['small_hatch', 'family_saloon', 'estate', 'van'];
const PLATE = /^[A-HJ][1-9]\d{0,2} [A-HJ-PR-Y]{3}$/; // the prefix form, A (1983) to H (August 1990 on), period letters only
const PLATE_LETTERS = /^[B-H]/; // cars of 1985 to 1990 on the street in October 1990: B (1984-85) to H (from August 1990)
const CAR_TRIS_MIN = 5000; // 4.6.1's prior research: background cars 5,000 to 25,000 triangles; a box car is tens
const STRAY_MAX = 0.001;
await guarded(NAME, SOURCE, async () => {
  const dist = distOf(process.argv);
  const misses = [], measured = {};
  let rec = null;
  if (VERDICTS && existsSync(VERDICTS)) { try { rec = JSON.parse(readFileSync(VERDICTS, 'utf8')); } catch { misses.push('C5B_VERDICTS is not JSON'); } }
  for (const seed of SEEDS) {
    const g = await openInPlay(dist, seed, 'o3');
    const m = (measured[seed] = {});
    try {
      const read = await lookSet(g.page, { cars: true });
      const list = read && Array.isArray(read.cars) ? read.cars : null;
      if (!list) misses.push(`${seed}: the game gives no car list (look({ cars: true }).cars)`);
      const sc = await sceneCars(g.page);
      if (!sc) { misses.push(`${seed}: no LEDGER.scene and LEDGER.THREE to walk`); continue; }
      const loose = sc.loose.filter((o) => onCarriageway(o.centre) && o.low < 1.0);
      m.marked = sc.marked.map((c) => ({ id: c.id, triangles: c.triangles })); m.looseInRoad = loose.slice(0, 10);
      for (const o of loose) misses.push(`${seed}: an unmarked car-sized object in the road at ${o.centre.map((v) => v.toFixed(1))} (${o.name}, ${o.size.join(' x ')} m, ${o.triangles} triangles)`);
      const drawn = (list || []).filter((c) => c && c.drawn === true);
      for (const c of sc.marked) if (!drawn.some((d) => String(d.id) === c.id)) misses.push(`${seed}: car ${c.id} is drawn but not in the game's list as drawn`);
      for (const d of drawn) {
        const c = sc.marked.find((x) => x.id === String(d.id));
        const who = `${seed} car ${d.id}`;
        if (!c) { misses.push(`${who}: listed as drawn, not in the scene`); continue; }
        if (!CLASSES.includes(d.kind)) misses.push(`${who}: kind ${d.kind}, not one of ${CLASSES.join(', ')}`);
        if (d.rhd !== true) misses.push(`${who}: not right-hand drive`);
        if (d.badges !== 0) misses.push(`${who}: badges ${d.badges}, not 0`);
        if (!(typeof d.plate === 'string' && PLATE.test(d.plate) && PLATE_LETTERS.test(d.plate))) misses.push(`${who}: plate ${JSON.stringify(d.plate)} is not an invented prefix plate of 1984 to 1990`);
        if (!(c.triangles >= CAR_TRIS_MIN)) misses.push(`${who}: ${c.triangles} triangles, under ${CAR_TRIS_MIN}: a block`);
        if (!d.model) misses.push(`${who}: no model hash`);
        const pass = rec && Array.isArray(rec.cars) ? rec.cars.find((x) => String(x.id) === String(d.id) && x.model === d.model) : null;
        if (!pass) misses.push(`${who}: no pass record for model ${d.model} in C5B_VERDICTS cars (judge owed, or the car comes off the street)`);
        else if (pass.pass !== true || !String(pass.why || '').trim()) misses.push(`${who}: its record does not pass (${String(pass.why || '').slice(0, 120)})`);
      }
      // kinds-view cross-check: car pixels only where a marked car is drawn
      for (const s of STANDS) {
        await standAt(g, s);
        await settle(g, 30);
        const kp = await kindsPicture(g);
        if (!kp.ok) { misses.push(`${seed} ${s.id}: ${kp.why}`); break; }
        const pr = projector(s), now = (await sceneCars(g.page)) || sc; // the cars where they are at this picture
        const boxes = now.marked.filter((c) => c.box).map((c) => {
          const pts = [];
          for (const x of [c.box.min[0], c.box.max[0]]) for (const y of [c.box.min[1], c.box.max[1]]) for (const z of [c.box.min[2], c.box.max[2]]) { const q = pr.point([x, y, z]); if (q) pts.push(q); }
          if (!pts.length) return null;
          return [Math.min(...pts.map((q) => q[0])) - 4, Math.min(...pts.map((q) => q[1])) - 4, Math.max(...pts.map((q) => q[0])) + 4, Math.max(...pts.map((q) => q[1])) + 4];
        }).filter(Boolean);
        const st = await analyse(g.page, kp.png, { kind: 'stray', key: KINDS.car, keyTol: KEY_TOL, boxes });
        m[s.id] = st;
        if (st.stray > STRAY_MAX) misses.push(`${seed} ${s.id}: car pixels outside every drawn car's bounds in ${st.stray} of the frame (over ${STRAY_MAX}): a car drawn but not marked`);
      }
      await g.page.evaluate(() => window.__ledgerReads.view(null));
    } finally { await g.close(); }
  }
  report(NAME, SOURCE, misses.length === 0, { misses: misses.slice(0, 40), measured });
});
