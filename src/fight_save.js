// Builds: L5 8.11.3 TP-08.3 (B4: the fight goes into the save with the world it is fought in, so a reload never
// leaves it behind or rerolls it; an optional field of a version 5 save, B-256).
// The fight's state (src/fight.js) holds the people in it and the street's things by reference. In the save each
// stands as a mark: a person by his id, a thing by its kind and place, a number the text cannot carry by its name;
// everything else goes in as it stands. The load puts each mark back as the loaded person or thing, never the old one.
// Pure data in and out (no clock, no chance, no page), so it is tested under Node (test/builder/b4_save_fight.mjs).
const isPerson = (v) => !!v.def && 'mind' in v;

// markOf(object): a street thing's mark, or undefined for anything that is none. Answers plain data.
export function packFight(state, markOf) {
  const put = (v) => {
    if (typeof v === 'number') return Number.isFinite(v) ? v : { $num: String(v) };
    if (v === undefined || typeof v === 'function') return undefined;
    if (v === null || typeof v !== 'object') return v;
    if (isPerson(v)) return { $who: v.id };
    const mark = markOf(v);
    if (mark !== undefined) return { $thing: mark };
    if (Array.isArray(v)) return v.map((x) => put(x) ?? null);
    const o = {};
    for (const k of Object.keys(v)) {
      const y = put(v[k]);
      if (y !== undefined) o[k] = y;
    }
    return o;
  };
  return put(state);
}

// personOf(id) and thingOf(mark) answer the loaded person and thing, or null when the world has none.
export function unpackFight(saved, personOf, thingOf) {
  const get = (v) => {
    if (v === null || typeof v !== 'object') return v;
    if (Array.isArray(v)) return v.map(get);
    if ('$who' in v) return personOf(v.$who) || null;
    if ('$thing' in v) return thingOf(v.$thing) || null;
    if ('$num' in v) return Number(v.$num);
    const o = {};
    for (const k of Object.keys(v)) o[k] = get(v[k]);
    return o;
  };
  return get(saved);
}

// A save made before the fight was held in it (it has no fight field at all). One made in the middle of a fight held its
// people in it but not the fight, so after a load nobody would ever let them go: a man in the fight or in Frank's hold
// goes free, and one put down by it, whose time to get up was on the fight's own clock or not yet set, gets up as the
// week goes on. His hurts, deeds and memories stand. Changes the save handed in; a save that holds a fight is left alone.
export function letGoOldFight(o) {
  if ('fight' in o) return o;
  for (const r of Object.values(o.people || {})) {
    if (r.fight || r.held) Object.assign(r, { fight: null, held: false, hold: false, goalKey: '' });
    if (r.upAt != null) r.upAt = 0;
    else if (r.down && !r.dead && !r.downT) r.downT = o.t;
  }
  o.fight = null;
  return o;
}
