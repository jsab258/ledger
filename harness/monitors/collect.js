// The monitor channel's collector (BUILD-METHOD 4.12). Injected into the page before the game loads, beside
// reads.js, and never handed to a driver: it reads the very records the simulation steps on, by the paths fixed
// in harness/monitor-paths.json, and turns them into the snapshots monitors.mjs judges.
//   const c = __ledgerMonitor.create(paths);      // paths: monitor-paths.json's content
//   c.snapshot()   one tick's snapshot (new flows, tellings, deeds and Ledger lines since the last call)
//   c.wrapStep()   times every call of the step function at paths.step, so the game's own tick times are
//                  checked against the harness's clock (a game reporting less than half is a fault)
//   c.probe(step)  the second-copy probe: marks each monitored record, calls step() once, reads them back.
//                  Changes state: scratch runs only.
// Works in Node too (tests pass a root object for window).
(function (g) {
  function get(root, path) {
    if (!path) return undefined;
    let o = root;
    for (const k of path.split('.')) {
      if (o == null) return undefined;
      o = o[k];
    }
    return o;
  }
  function parentOf(root, path) {
    const ks = path.split('.');
    const last = ks.pop();
    return { obj: get(root, ks.join('.')), key: last };
  }
  const vals = (m) => (m == null ? [] : Array.isArray(m) ? m.map((v, i) => [v && v.id != null ? String(v.id) : String(i), v]) : Object.entries(m));
  const num = (v) => (typeof v === 'number' && isFinite(v) ? v : null);

  function create(paths, root) {
    root = root || g;
    let flowsSeen = null, tellSeen = 0, ledgerSeen = 0;
    const deedsSeen = new Set();
    let harnessMs = 0, gameMsDuring = 0, wrapped = false;
    const P = paths;

    function holds(rec, spec) {
      const out = [];
      const h = rec && rec[spec.holds];
      if (Array.isArray(h)) for (const k of h) out.push(typeof k === 'string' ? k : k && (k.kind || k.id));
      if (spec.weapon && rec && rec[spec.weapon]) out.push(String(rec[spec.weapon]));
      return out;
    }

    function snapshot() {
      const s = {};
      const faults = get(root, P.faults);
      s.faults = Array.isArray(faults) ? faults.map(String) : undefined;
      const pp = P.people;
      const map = get(root, pp.map);
      if (map != null) {
        const namedList = get(root, pp.named_list);
        const named = new Set(vals(namedList).map(([, v]) => (v && typeof v === 'object' ? String(v.id) : String(v))));
        s.people = {};
        for (const [id, r] of vals(map)) {
          if (!r || typeof r !== 'object') continue;
          s.people[id] = {
            x: num(r[pp.x]), y: num(r[pp.y]), space: r[pp.space] == null ? 'street' : String(r[pp.space]),
            moving: !!r[pp.moving], mode: r[pp.mode] || undefined, dead: !!r[pp.dead],
            named: named.has(id) || !!r[pp.named_flag], holds: holds(r, pp),
          };
          if (r.gone) s.people[id].space = 'off';
        }
      }
      const fr = get(root, P.frank.record);
      if (fr) s.frank = { x: num(fr[P.frank.x]), y: num(fr[P.frank.y]), space: fr[P.frank.space] || 'street', dead: !!fr[P.frank.dead], holds: holds(fr, P.frank) };
      s.vehicles = {};
      for (const [id, path] of Object.entries(P.vehicles || {})) {
        const v = get(root, path);
        if (v) s.vehicles[id] = { x: num(v[P.frank.x]), y: num(v[P.frank.y]) };
      }
      const hm = get(root, P.holders_map);
      const holders = {};
      let any = false;
      for (const [h, path] of Object.entries(P.holders || {})) {
        const v = get(root, path);
        if (typeof v === 'number') { holders[h] = v; any = true; }
      }
      if (hm && typeof hm === 'object') for (const [h, v] of Object.entries(hm)) if (typeof v === 'number') { holders[h] = v; any = true; }
      if (any) s.holders = holders;
      const fl = get(root, P.flows.list);
      if (Array.isArray(fl)) {
        const trimmed = num(get(root, P.flows.trimmed)) || 0;
        const total = trimmed + fl.length;
        const from = flowsSeen == null ? total : flowsSeen;
        s.flows = [];
        for (let i = Math.max(from, trimmed); i < total; i++) {
          const f = fl[i - trimmed];
          s.flows.push({ seq: i, from: f.from, to: f.to, pence: f.pence, deed: f[P.flows.deed] != null ? String(f[P.flows.deed]) : null });
        }
        flowsSeen = total;
      }
      const dm = get(root, P.deeds.map);
      if (dm) {
        s.deeds = {};
        for (const [id, d] of vals(dm)) {
          if (deedsSeen.has(id) || !d) continue;
          deedsSeen.add(id);
          const ids = (a) => (Array.isArray(a) ? a.map((w) => String(w && typeof w === 'object' ? w.id || w.who : w)) : []);
          s.deeds[id] = { kind: d.kind, saw: ids(d[P.deeds.saw]), heard: ids(d[P.deeds.heard]), by: d[P.deeds.by] };
        }
      }
      const tl = get(root, P.tellings.list);
      if (Array.isArray(tl)) {
        s.tellings = tl.slice(tellSeen).map((t) => ({ to: String(t[P.tellings.to]), deed: String(t[P.tellings.deed]) }));
        tellSeen = tl.length;
      }
      const ll = get(root, P.ledger.list);
      if (Array.isArray(ll)) {
        s.ledger = ll.slice(ledgerSeen).map((l, i) => ({ id: ledgerSeen + i, deed: l[P.ledger.deed] != null ? String(l[P.ledger.deed]) : null, how: l[P.ledger.how], cause: l[P.ledger.cause], text: l[P.ledger.text] }));
        ledgerSeen = ll.length;
      }
      const tm = get(root, P.tick_ms);
      if (Array.isArray(tm)) { s.tickMs = tm.slice(); tm.length = 0; }
      const tw = get(root, P.town_ms);
      if (typeof tw === 'number') s.townMs = tw;
      s.inRange = !!get(root, P.in_range);
      return s;
    }

    function wrapStep() {
      const { obj, key } = parentOf(root, P.step);
      if (!obj || typeof obj[key] !== 'function' || wrapped) return false;
      const fn = obj[key];
      const clock = root.performance || g.performance;
      obj[key] = function () {
        const tm = get(root, P.tick_ms);
        const before = Array.isArray(tm) ? tm.reduce((a, b) => a + b, 0) : 0;
        const t0 = clock.now();
        const r = fn.apply(this, arguments);
        harnessMs += clock.now() - t0;
        const tm2 = get(root, P.tick_ms);
        gameMsDuring += (Array.isArray(tm2) ? tm2.reduce((a, b) => a + b, 0) : 0) - before;
        return r;
      };
      wrapped = true;
      return true;
    }
    // the game's own tick times against the harness's clock: a fault when the game reports under half
    function timing() {
      return { harnessMs, gameMs: gameMsDuring, underReported: harnessMs > 5 && gameMsDuring < 0.5 * harnessMs };
    }

    // The second-copy probe. For each monitored record: write a mark, step once, read it back.
    function probe(step) {
      const found = [];
      const pp = P.people;
      const people = vals(get(root, pp.map)).filter(([, r]) => r && typeof r === 'object' && typeof r[pp.x] === 'number' && !r.gone);
      const marks = [];
      if (people.length) {
        const [id, r] = people[0];
        const x0 = r[pp.x];
        r[pp.x] = x0 + 0.5;
        const now = () => { const m = get(root, pp.map); const e = vals(m).find(([k]) => k === id); return e && e[1]; };
        marks.push({ what: 'position of ' + id, check: () => { const r2 = now(); return !!r2 && Math.abs(r2[pp.x] - (x0 + 0.5)) < 0.45; }, undo: () => { const r2 = now(); if (r2) r2[pp.x] -= 0.5; } });
      }
      for (const [h, path] of Object.entries(P.holders || {})) {
        const { obj, key } = parentOf(root, path);
        if (!obj || typeof obj[key] !== 'number') continue;
        const v0 = obj[key];
        obj[key] = v0 + 1;
        marks.push({ what: 'holder ' + h, check: () => { const o2 = parentOf(root, path); return o2.obj && o2.obj[o2.key] === v0 + 1; }, undo: () => { const o2 = parentOf(root, path); if (o2.obj) o2.obj[o2.key] -= 1; } });
      }
      const dm = get(root, P.deeds.map);
      if (dm && !Array.isArray(dm)) {
        const mark = '__probe_' + Date.now();
        dm[mark] = { kind: 'probe', wit: [] };
        marks.push({ what: 'the deed record', check: () => { const d2 = get(root, P.deeds.map); return !!(d2 && d2[mark]); }, undo: () => { const d2 = get(root, P.deeds.map); if (d2) delete d2[mark]; } });
      }
      step();
      for (const m of marks) {
        const kept = m.check();
        if (!kept) found.push(m.what + ': the mark was lost in one tick, so the path holds a copy rebuilt from another record');
        m.undo();
      }
      return { probed: marks.map((m) => m.what), secondCopies: found };
    }

    return { snapshot, wrapStep, timing, probe };
  }
  const api = { create, get };
  g.__ledgerMonitor = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
