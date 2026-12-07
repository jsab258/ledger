// The monitors and invariants (BUILD-METHOD 4.5 point 5, 4.12). Pure functions over the snapshots the monitor
// channel takes each tick (harness/monitors/collect.js, by the paths fixed in harness/monitor-paths.json); the
// drivers never see them. One call per tick: observe(snap); at the end: report().
//
// A snapshot (every field optional; a field never given is "not measured", never a pass):
//   { tick, t (game minutes), dt (real seconds this tick), faults: [line],
//     people: { id: { x, y, space, named, moving, mode, dead, holds: [kind] } },   space: 'street', 'off', a
//       building, room, place or door id of the whitelist's spaces, or 'vehicle:<id>'
//     frank: { x, y, space, dead, holds: [kind] }, vehicles: { id: { x, y } },
//     seenBy: { id: bool } (who Frank's camera can see this tick, for the crowd's out-of-sight rule),
//     holders: { holder: pence }, flows: [{ seq, from, to, pence, deed }] (new since the last tick),
//     deeds: { id: { kind, saw: [ids], heard: [ids] } }, tellings: [{ to, deed }] (new since the last tick),
//     ledger: [{ id, deed, how, cause, text }] (new lines since the last tick),
//     words: [text drawn on screen], tickMs: [logic step ms this frame], townMs: town step ms this frame,
//     inRange: bool (the gun range lab is the scene) }
//
// Rules, each from its source:
//   FAULTS empty (TECH-PLAN 2; 4.5.5).
//   The tick budget: the logic step's 99.9th percentile under 4 ms over at least 6,000 ticks; the town step at
//     most 2 ms a frame (TECH-PLAN 6; STAGE-1-PROMPT A1).
//   The position guard over every person, seen or not (4.5.5): a change of place is a fault unless it is travel
//     at that person's walking, running or driving speed, or a pass through a whitelisted door between the street
//     and the building or vehicle that door belongs to; nobody leaves a building or vehicle he is not in, and
//     only by its own doors; a person appears only at a spawn point that serves him (the crowd: also any door,
//     street mouth or edge out of sight and at least the whitelist's distance from Frank); marked moving yet held
//     still is a pin (TECH-PLAN 2: no pinned people; Ron on 20 Nov).
//   Money across all holders changes only by recorded flows, each with a source deed (R10; 4.5.5).
//   Every Ledger line traces to a deed Frank saw, heard or was told (TECH-PLAN 3; 4.5.5), the cause said from
//     C4 on (STAGE-1-PROMPT C4: requireCause).
//   The cheap scans: content, 1990 words, children, drink and gambling, no marker, Frank never dies, no gun in
//     the town outside the range (4.5.5).

export const DEFAULTS = {
  tickBudgetMs: 4, tickPercentile: 99.9, tickMinCount: 6000, townBudgetMs: 2,
  // m/s by mode (routines.json chosen_values: walk 1.4, bike 5, car 9; running and driving allowed above them),
  // with the slack below. A mode the game does not name is judged as foot.
  speed: { walk: 1.4, foot: 6.0, run: 6.0, bike: 6.5, car: 18.0, vehicle: 18.0 },
  speedSlack: 1.25, jitterM: 0.05,
  pinTicks: 600, pinEpsM: 0.01,
  requireCause: false,
  outsideHolders: ['world'],
};

const hyp = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const isVeh = (s) => typeof s === 'string' && s.startsWith('vehicle:');

export function createMonitors(whitelist, scans, opts = {}) {
  const o = { ...DEFAULTS, ...opts, speed: { ...DEFAULTS.speed, ...(opts.speed || {}) } };
  const breaches = [];
  const notMeasured = new Set();
  const seenFault = new Set();
  const ticks = [];
  let townMax = null;
  const last = {}; // person id -> { x, y, space, inside, still }
  let holders = null;
  const deeds = {};
  const toldFrank = new Set();
  const seenWords = new Set();
  let tick = 0;
  const add = (monitor, what, who) => breaches.push({ monitor, tick, who: who || null, what });

  const doors = whitelist.doors || [];
  const spaceTo = whitelist.spaces || {};
  const spawn = whitelist.spawn_points || [];
  const R = whitelist.rules || {};
  const doorR = R.door_radius_m || 2.5, vehR = R.vehicle_radius_m || 3.5;
  const crowdMin = R.crowd_spawn_min_distance_m || 30;
  const building = (space) => (space === 'street' || space === 'off' || space == null || isVeh(space) ? null : spaceTo[space] || ('?' + space));
  // a named person arrives only where his data row says (the spawn point lists him); a crowd figure at a spawn
  // point, a door or a street mouth, out of Frank's sight and at least crowdMin from him (crowd.json spawn_rule)
  const namedArrives = (id, at) => spawn.some((s) => hyp(s, at) <= s.r && ((s.named || []).includes(id) || (s.named || []).includes('*')));
  const crowdArrives = (id, at, snap) =>
    !!snap.frank && hyp(snap.frank, at) >= crowdMin && !(snap.seenBy && snap.seenBy[id]) &&
    (spawn.some((s) => s.crowd && hyp(s, at) <= s.r) || doors.some((d) => d.serves !== 'nobody' && hyp(d, at) <= doorR));
  const doorOf = (b, at) => doors.find((d) => d.building === b && d.serves !== 'nobody' && hyp(d, at) <= doorR);

  // ---- content scans ----
  const compiled = [];
  for (const c of (scans && scans.categories) || []) {
    for (const p of c.patterns || []) compiled.push({ cat: c.id, id: p.id, re: new RegExp(p.pattern, p.cased ? '' : 'i') });
    for (const w of c.words || []) compiled.push({ cat: c.id, id: w, re: new RegExp('\\b' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i') });
  }
  for (const w of (scans && scans.slurs) || []) compiled.push({ cat: 'slurs', id: 'slur', re: new RegExp('\\b' + w + '\\b', 'i') });
  const markers = ((scans && scans.markers) || []).map((w) => new RegExp('\\b' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i'));
  const guns = new Set((scans && scans.gun_kinds) || []);
  const scanText = (text, where) => {
    if (typeof text !== 'string' || !text || seenWords.has(where + '\u0000' + text)) return;
    seenWords.add(where + '\u0000' + text);
    for (const c of compiled) if (c.re.test(text)) add('content scan', `${c.cat} (${c.id}) in ${where}: "${text.slice(0, 80)}"`);
    if (where === 'screen') for (const re of markers) if (re.test(text)) add('marker scan', `a marker on screen: "${text.slice(0, 80)}"`);
  };

  function person(id, p, snap, first) {
    const L = last[id];
    const at = { x: p.x, y: p.y };
    if (!L) {
      // first sight: on the first tick of a run everyone stands where the start save put them
      let ok = first;
      if (!ok) {
        if (p.space === 'off' || p.space == null) ok = true; // not in the world yet
        else if (p.space === 'street') {
          ok = p.named ? namedArrives(id, at) : crowdArrives(id, at, snap);
          if (!ok) add('position guard', `${p.named ? 'named ' : ''}${id} appeared at (${p.x.toFixed(1)}, ${p.y.toFixed(1)}), no spawn point serves ${p.named ? 'him' : 'a crowd figure there'}`, id);
        } else {
          add('position guard', `${id} appeared already inside ${p.space}, never seen entering`, id);
        }
      }
      last[id] = { x: p.x, y: p.y, space: p.space, inside: building(p.space), still: 0 };
      return;
    }
    const dt = snap.dt || 1 / 60;
    const d = p.space === 'off' || L.space === 'off' ? 0 : hyp(L, at);
    if (p.space !== L.space) {
      const from = L.space, to = p.space;
      const bFrom = building(from), bTo = building(to);
      if (to === 'off') {
        const sp = spawn.find((s) => hyp(s, L) <= s.r);
        const viaDoor = bFrom && doorOf(bFrom, L);
        if (from === 'street' && !sp) add('position guard', `${id} vanished from the street at (${L.x.toFixed(1)}, ${L.y.toFixed(1)}), not at an edge, stop or gangway`, id);
        else if (bFrom && !viaDoor && !sp) {
          /* leaving the map from inside a building is allowed only as a home's night (the building keeps him) */
        }
      } else if (from === 'off') {
        if (to === 'street') {
          if (!(p.named ? namedArrives(id, at) : crowdArrives(id, at, snap))) add('position guard', `${p.named ? 'named ' : ''}${id} came onto the street at (${p.x.toFixed(1)}, ${p.y.toFixed(1)}), no spawn point serves ${p.named ? 'him' : 'a crowd figure there'}`, id);
        } else if (bTo && bTo !== L.inside) add('position guard', `${id} came back inside ${to} without entering it`, id);
      } else if (from === 'street' && bTo) {
        if (bTo.startsWith('?')) add('position guard', `${id} went into ${to}, which is on no whitelist`, id);
        else if (!doorOf(bTo, L)) add('position guard', `${id} went into ${to} from (${L.x.toFixed(1)}, ${L.y.toFixed(1)}), not at one of its doors`, id);
      } else if (bFrom && to === 'street') {
        if (L.inside !== bFrom) add('position guard', `${id} left ${from} without having entered it`, id);
        else if (!doorOf(bFrom, at)) {
          const other = doors.find((dd) => dd.building !== bFrom && hyp(dd, at) <= doorR);
          add('position guard', other ? `${id} went into ${bFrom} and came out of ${other.building} by ${other.id}` : `${id} left ${bFrom} at (${p.x.toFixed(1)}, ${p.y.toFixed(1)}), not by one of its doors`, id);
        }
      } else if (bFrom && bTo) {
        if (bFrom !== bTo) add('position guard', `${id} passed from ${from} to ${to}, two buildings, without the street between`, id);
      } else if (isVeh(to)) {
        const v = snap.vehicles && snap.vehicles[to.slice(8)];
        if (!v) add('position guard', `${id} got into ${to}, which is not on the whitelist or not in the world`, id);
        else if (from !== 'street' || hyp(v, L) > vehR) add('position guard', `${id} got into ${to} from ${from} ${hyp(v, L).toFixed(1)} m away`, id);
      } else if (isVeh(from)) {
        const v = snap.vehicles && snap.vehicles[from.slice(8)];
        if (to !== 'street' || !v || hyp(v, at) > vehR) add('position guard', `${id} got out of ${from} into ${to} away from it`, id);
      }
      L.space = to;
      if (bTo && !bTo.startsWith('?')) L.inside = bTo;
      else if (to === 'street' || isVeh(to)) L.inside = null;
    } else if (p.space !== 'off') {
      const cap = (o.speed[p.mode] || o.speed.foot) * o.speedSlack;
      if (d > cap * dt + o.jitterM) add('position guard', `${id} moved ${d.toFixed(2)} m in one tick (${(d / dt).toFixed(1)} m/s; ${p.mode || 'foot'} allows ${cap.toFixed(1)}) in ${p.space}`, id);
    }
    // a pin: marked moving, held still
    if (p.moving && p.space !== 'off' && d <= o.pinEpsM) {
      L.still++;
      if (L.still === o.pinTicks) add('position guard', `${id} marked moving but held still for ${o.pinTicks} ticks at (${p.x.toFixed(1)}, ${p.y.toFixed(1)}): a pin`, id);
    } else L.still = 0;
    L.x = p.x;
    L.y = p.y;
  }

  function observe(snap) {
    const first = tick === 0;
    tick = snap.tick != null ? snap.tick : tick + 1;
    // FAULTS
    if (snap.faults === undefined) notMeasured.add('FAULTS');
    for (const f of snap.faults || []) if (!seenFault.has(f)) { seenFault.add(f); add('FAULTS', String(f).slice(0, 300)); }
    // the tick budget
    if (snap.tickMs) for (const ms of [].concat(snap.tickMs)) ticks.push(ms);
    if (snap.townMs != null) townMax = Math.max(townMax == null ? 0 : townMax, snap.townMs);
    // deeds and tellings first: a Ledger line of this tick may cite a deed of this tick
    for (const [id, dd] of Object.entries(snap.deeds || {})) deeds[id] = dd;
    for (const t of snap.tellings || []) if (t.to === 'frank') toldFrank.add(t.deed);
    // the position guard
    if (snap.people) for (const [id, p] of Object.entries(snap.people)) person(id, p, snap, first);
    else notMeasured.add('position guard');
    // money flows by holder
    if (snap.holders) {
      const now = snap.holders;
      const moved = {};
      for (const f of snap.flows || []) {
        if (!(f.pence > 0)) add('money flows', `a flow of ${f.pence} pence from ${f.from} to ${f.to}`);
        if (f.deed == null || !deeds[f.deed]) add('money flows', `${f.pence} pence from ${f.from} to ${f.to} with no source deed${f.deed != null ? ' (' + f.deed + ' not recorded)' : ''}`);
        moved[f.from] = (moved[f.from] || 0) - f.pence;
        moved[f.to] = (moved[f.to] || 0) + f.pence;
      }
      if (holders) {
        const ids = new Set([...Object.keys(holders), ...Object.keys(now), ...Object.keys(moved)]);
        for (const h of ids) {
          if (o.outsideHolders.includes(h)) continue;
          const want = (holders[h] || 0) + (moved[h] || 0);
          const have = now[h] || 0;
          if (have !== want) add('money flows', `${h} holds ${have} pence, ${have - want > 0 ? 'up' : 'down'} ${Math.abs(have - want)} on what the recorded flows give (${want})`, h);
        }
      }
      holders = { ...now };
    } else notMeasured.add('money flows');
    // the Ledger-line trace
    for (const line of snap.ledger || []) {
      const dd = line.deed != null ? deeds[line.deed] : null;
      const tag = `Ledger line ${line.id != null ? line.id : ''} "${String(line.text || '').slice(0, 60)}"`;
      if (!dd) add('Ledger-line trace', `${tag} cites no recorded deed`);
      else if (line.how === 'saw' && !(dd.saw || []).includes('frank')) add('Ledger-line trace', `${tag} says Frank saw ${line.deed}; he is not among its witnesses`);
      else if (line.how === 'heard' && !(dd.heard || []).includes('frank')) add('Ledger-line trace', `${tag} says Frank heard ${line.deed}; he did not`);
      else if (line.how === 'told' && !toldFrank.has(line.deed)) add('Ledger-line trace', `${tag} says Frank was told of ${line.deed}; no telling to him is recorded`);
      else if (line.how === 'did' && dd.by !== 'frank') add('Ledger-line trace', `${tag} says Frank did ${line.deed}; the deed is not his`);
      else if (!['saw', 'heard', 'told', 'did'].includes(line.how)) add('Ledger-line trace', `${tag} has no way of knowing (${line.how})`);
      if (o.requireCause && !line.cause) add('Ledger-line trace', `${tag} does not say the cause`);
      scanText(line.text, 'the Ledger');
    }
    // the cheap scans
    for (const w of snap.words || []) scanText(w, 'screen');
    const fr = snap.frank;
    if (fr && fr.dead) add('Frank never dies', 'Frank is dead');
    if (!snap.inRange) {
      for (const [id, p] of Object.entries({ ...(snap.people || {}), ...(fr ? { frank: fr } : {}) }))
        for (const k of p.holds || []) if (guns.has(k)) add('gun scan', `${id} holds a ${k} in the town, outside the range`, id);
    }
  }

  function percentile(arr, q) {
    const s = [...arr].sort((a, b) => a - b);
    return s[Math.min(s.length - 1, Math.ceil((q / 100) * s.length) - 1)];
  }

  function report() {
    const out = { breaches: [...breaches], notMeasured: [...notMeasured], ticks: ticks.length };
    if (ticks.length < o.tickMinCount) out.notMeasured.push(`tick budget: ${ticks.length} ticks, ${o.tickMinCount} wanted`);
    else {
      const p = percentile(ticks, o.tickPercentile);
      out.tickP999 = p;
      if (p >= o.tickBudgetMs) out.breaches.push({ monitor: 'tick budget', tick, who: null, what: `logic step ${o.tickPercentile}th percentile ${p.toFixed(2)} ms over ${ticks.length} ticks (under ${o.tickBudgetMs} wanted)` });
    }
    if (townMax == null) out.notMeasured.push('town step');
    else if (townMax > o.townBudgetMs) out.breaches.push({ monitor: 'tick budget', tick, who: null, what: `town step ${townMax.toFixed(2)} ms in one frame (at most ${o.townBudgetMs})` });
    out.pass = out.breaches.length === 0 && out.notMeasured.length === 0;
    return out;
  }

  return { observe, report };
}

// The dead-rules check's live test (4.12: a listener or a saved field is live only if reading it changes
// simulation state). run(disabled) plays one seeded scenario with the named readers switched off and returns
// { digest, fired: { reader: count } }. A reader that was reached (fired > 0) and whose removal leaves the
// digest unchanged is dead; one never reached is "not reached", never live.
export function deadReaders(readers, run) {
  const base = run([]);
  const dead = [], notReached = [];
  for (const r of readers) {
    if (!(base.fired && base.fired[r] > 0)) { notReached.push(r); continue; }
    const off = run([r]);
    if (off.digest === base.digest) dead.push(r);
  }
  return { dead, notReached, count: dead.length };
}
