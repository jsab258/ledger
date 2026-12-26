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
