// Builds: L5 TP-08.3 (every person's place and walk goes into the save, so a reload never rerolls).
// A person's record on the page is made of two kinds of field. Some are made again on every load from the
// cast, the map and the saved minds (MADE_AGAIN). The rest are live: where he stands, which way he faces,
// the walk he is on and its legs, what he is waiting for. Every live field is saved as it stands and put
// back as it stood, and a field he did not have when saved is one he does not have after the load.
// Pure data in and out (no clock, no chance, no page), so it is tested under Node
// (test/builder/a1_save_migration.mjs).
const MADE_AGAIN = new Set(['id', 'def', 'mind', 'anim', 'keeper', 'win', 'heed']);

function mindOf(mind) {
  const m = Object.assign({}, mind);
  delete m.by; // the index over mem: made again on load
  return m;
}
function indexed(mind) {
  mind.by = {};
  for (const m of mind.mem || []) mind.by[m.e] = m;
  return mind;
}

// people: every person object the simulation steps (the named and the crowd). Answers plain data.
export function packPeople(people) {
  const out = {};
  for (const P of people) {
    const r = {};
    for (const k of Object.keys(P)) {
      if (MADE_AGAIN.has(k) || typeof P[k] === 'function' || P[k] === undefined) continue;
      r[k] = P[k];
    }
    if (P.anon) {
      // a passer-by, keeper, lad or fare: who he is was drawn by chance at the start and his mind is his
      // own (the saved minds hold only the named), so both travel with him
      r.def = P.def;
      r.mind = mindOf(P.mind);
    } else if (P.mind) r.heed = [P.mind.attn || 0, P.mind.look || 0]; // what a named mind is attending to now
    out[P.id] = r;
  }
  return out;
}

// Puts each saved record back onto the person of the same id, made afresh by the load. Answers how many.
export function unpackPeople(saved, people) {
  if (!saved) return 0;
  let n = 0;
  for (const P of people) {
    const r = saved[P.id];
    if (!r) continue;
    for (const k of Object.keys(P)) if (!MADE_AGAIN.has(k)) delete P[k];
    for (const k of Object.keys(r)) if (!MADE_AGAIN.has(k)) P[k] = r[k];
    if (r.def) P.def = r.def;
    if (r.mind) P.mind = indexed(r.mind);
    if (r.heed && P.mind) {
      P.mind.attn = r.heed[0];
      P.mind.look = r.heed[1];
    }
    n++;
  }
  return n;
}

// A number the save's text cannot carry (not finite) would come back as nothing: name any, so it is a
// fault seen at the save and not a quiet difference after the load.
export function unsavable(packed) {
  const bad = [];
  const walk = (v, where, depth) => {
    if (typeof v === 'number') {
      if (!Number.isFinite(v)) bad.push(where);
    } else if (v && typeof v === 'object' && depth < 6) for (const k of Object.keys(v)) walk(v[k], where + '.' + k, depth + 1);
  };
  for (const id of Object.keys(packed || {})) {
    const r = packed[id];
    for (const k of Object.keys(r)) if (k !== 'mind' && k !== 'def') walk(r[k], id + '.' + k, 0);
  }
  return bad;
}
