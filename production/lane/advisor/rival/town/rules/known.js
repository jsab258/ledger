// Who has to do with him just now: an hour agreed, a matter open, a plan, a job in hand, a story that runs, somebody left out, somebody met lately. The town turns to these first, and to strangers after them.
// Owns: nothing
const DAY = 1440;
export function inPlay(W, D) {
  if (!W.face) return null; const me = D.roles.me, w = {}, add = (p, x) => { if (p && p !== me && D.people[p] && !W.dead[p]) w[p] = Math.max(w[p] ?? 0, x); };
  for (const id in W.dues) { const d = W.dues[id]; if (!d.by && d.asks && d.at > W.now && (d.who === me || d.to === me)) for (const p of [d.who, d.to]) add(p, W.me.keeps[id] ? 1 : 0.6); }
  for (const q of Object.values(W.matters)) if (q.open && q.on === me) add(q.by, q.due ? 0.9 : 0.6);
  { const P = W.foe?.plan; if (P) for (const p of [P.head, P.man, P.about, P.doer]) add(p, 0.8); }
  for (const j of Object.values(W.big?.jobs ?? {})) if (!j.end) { add(j.tip, 0.8); add(j.got?.man?.p, 0.7); add(D.place[j.at]?.owner, 0.6); }
  { const j = W.weeks?.jobs?.[Math.floor(W.now / (7 * DAY))]; if (j) for (const p of [j.p, j.q, j.o, j.other]) add(p, 0.7); }
  for (const t of Object.values(W.threads?.list ?? {})) if (!t.end) { add(t.p, 0.8); add(t.q, 0.6); }
  for (const z of Object.values(W.left?.list ?? {})) if (z.m > W.now - 4 * DAY) add(z.p, 0.8);
  for (const z of Object.values(W.two?.list ?? {})) if (z.m > W.now - 4 * DAY) for (const s of z.sides) add(s.p, 0.6);
  if (!W.near?.lost) add(W.near?.p, 0.8); for (const p in W.threads?.met ?? {}) if (W.threads.met[p] > W.now - 14 * DAY) add(p, 0.5);
  return w;
}
// how long somebody is let alone after a meeting before a small reason brings them again
export const rest = (K, p, days) => (K && K[p] >= 0.5 ? Math.min(days, 1.6) : days) * DAY;
