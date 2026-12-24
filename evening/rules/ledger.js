// The Ledger: what Frank knows, how he came to know it, and what he only thinks. Ink for what he saw, did or was told
// to his face; pencil for what he thinks. Nothing is rubbed out: a line that turns out wrong is struck through and
// stays, with what put it right underneath.
export function noteDown(S, page, key, o) {
  const old = S.ledger.find((l) => l.key === key);
  if (old) return old;
  const l = { key, page, min: S.min, line: o.line, fill: o.fill || {}, ink: o.ink !== false, struck: null, under: o.under || null };
  S.ledger.push(l);
  return l;
}
export function strikeOut(S, key, why, o) {
  const l = S.ledger.find((x) => x.key === key && !x.struck);
  if (!l) return null;
  l.struck = { min: S.min, why };
  if (o) return noteDown(S, l.page, key + '/' + why, Object.assign({ under: key }, o));
  return l;
}
export const lineOf = (S, key) => S.ledger.find((l) => l.key === key) || null;
// Frank learns that somebody saw, or knows. how: 'said' (to his face: ink), 'looks' (he saw them looking: pencil), 'heard' (somebody told him)
export function learns(S, who, how, line, fill) {
  const key = 'knows:' + who, f = Object.assign({ who }, fill || {});
  const was = lineOf(S, key);
  if (was && was.ink) return was;
  if (how === 'looks') {
    if (was) return was;
    return noteDown(S, 'day', key, { line, fill: f, ink: false });
  }
  // 'Nobody saw' is struck out only when somebody did. A thing worked out, or told on a guess, goes under it and leaves it standing.
  const eyes = Object.keys(S.holds).some((w) => w !== 'ron' && S.holds[w].some((h) => h.kind === 'window' && h.how === 'saw'));
  if (eyes && lineOf(S, 'nobody') && !lineOf(S, 'nobody').struck) strikeOut(S, 'nobody', who);
  if (was && !was.ink) was.struck = { min: S.min, why: 'sure' };
  const l = noteDown(S, 'day', was ? key + '/sure' : key, { line, fill: f, under: lineOf(S, 'nobody') ? 'nobody' : null });
  return l;
}

// ---------- what Frank has of somebody ----------
// Everything he has seen, done, heard or been told, a few words each, the newest first. It is made out of his own notebook
// and of what was said to him, and of nothing else: what somebody thinks and has not said is not in it, and it never says
// whether a thing is true, only who says so. of: whom it is about, or nobody in particular for all of it.
export function knownOf(S, D, of) {
  const P = D.words.notes, list = [], fresh = {};
  const name = (id) => (id === 'jason' && S.did.ladnamed && D.people.jason ? D.people.jason.name.split(' ')[0] : P.names[id] || (D.people[id] ? D.people[id].name.split(' ')[0] : ''));
  const what = (v) => (typeof v === 'string' ? P.versions[v] || (D.people[v] || P.names[v] ? name(v) : v) : '');
  const add = (key, n, min, fill) => {
    if (n.until && S.min >= n.until) return; // over and done with
    if (n.off && n.off.some((x) => laterIs(S, x, min, fill))) return; // and so is what something later has settled
    const who = n.of.map((o) => (o[0] === '{' ? fill[o.slice(1).replace('}', '')] : o));
    let t = n.t;
    if (n.v) t = fill.from ? n.from : ['when', 'how', 'took'].some((k) => fill[k]) ? t : n.bare;
    t = t.replace('{version}', versionIn(fill, P));
    t = t.replace(/\{([a-z]+)\}/g, (_, k) => what(fill[k]));
    list.push({ key, of: who, name: name(who[0]), min, w: n.w, t: t.slice(0, 1).toUpperCase() + t.slice(1) });
  };
  for (const l of S.ledger) if (!l.struck && P.ledger[l.line]) add(l.key, P.ledger[l.line], l.min, l.fill || {});
  for (const id in P.said) if (S.said[id] !== undefined) add(id, P.said[id], S.said[id], {});
  for (const who in S.near) add('near:' + who, Object.assign({ of: [who] }, P.near[S.near[who].to ? S.near[who].what : 'street']), S.near[who].min, Object.assign({ who }, S.near[who]));
  list.sort((a, b) => b.min - a.min || b.w - a.w);
  return list.filter((n) => (!of || n.of.includes(of)) && !fresh[n.t] && (fresh[n.t] = true)); // the same thing twice is once
}
// Has something been written down since that settles it? line, or line@who: the same line about one person ({who}: about the
// same one). With a star at the end it settles it whenever it was written.
function laterIs(S, x, min, fill) {
  const ever = x.endsWith('*'), [line, of] = (ever ? x.slice(0, -1) : x).split('@'), who = of && (of[0] === '{' ? fill[of.slice(1).replace('}', '')] : of);
  return S.ledger.some((l) => l.line === line && !l.struck && (ever || l.min >= min) && (!who || (l.fill || {}).who === who));
}
// The version somebody has given him of it: the hour, how, and what was taken, as far as it was said.
function versionIn(fill, P) {
  return ['when', 'how', 'took'].filter((k) => fill[k]).map((k) => P.versions[fill[k]] || fill[k]).join(', ');
}
// What comes to him first when he looks at somebody: what matters most, and of that the newest.
export function thoughtOf(S, D, of) {
  const l = knownOf(S, D, of).sort((a, b) => b.w - a.w || b.min - a.min);
  return bySelf(l.length ? l[0] : { key: null, of: [of], name: D.words.notes.names[of] || (D.people[of] ? D.people[of].called || D.people[of].name || '' : ''), min: S.min, w: 0, t: D.words.notes.none });
}
// Where it stands by itself it says of whom.
const bySelf = (n) => { const t = n.t.toLowerCase().includes(n.name.toLowerCase()) ? n.t : n.name + '. ' + n.t; return Object.assign({}, n, { t: t.slice(0, 1).toUpperCase() + t.slice(1) }); };
// What he has now that he had not a moment ago.
export function newIn(was, S, D) {
  const had = {};
  for (const n of knownOf(was, D)) had[n.key + n.t] = true;
  return knownOf(S, D).filter((n) => !had[n.key + n.t]).sort((a, b) => b.w - a.w).map(bySelf);
}
