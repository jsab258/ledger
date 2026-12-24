// Builds: 2.3.1 2.3.2 (a suspicion is what the holder makes of what he holds, never a find; the town's part of 2.4.1's guess).
// LEDGER, the whole game: the system "doubt". WHOM SOMEBODY SUSPECTS when nobody has told him outright. The one whose
// thing was broken or gone, or who was hurt, and who holds that it was done and not by whom, puts together what he holds
// of Frank himself: seen near it that evening, words they had, that he offered to pay, that he denied it, a cut hand.
// The rule is pieces/folk.js suspects, the weights data/tune.json: against Frank stands some lad of the street, as
// always. Two too close to tell are left at that. A firm one is a guess and is held as one: he says it with a might-have-
// been, his regard goes down by that much, and it is never a statement to the police.
import { register, X } from './core.js';
import { G } from '../state.js';
import { KINDS } from '../kinds.js';
import { attached } from '../seeing.js';
import { feel, logLine } from '../events.js';
import { RULES } from '../rules.js';
import { PIECE as FOLK } from './pieces/folk.js';
const N = RULES.game.folk,
  T = N.suspect;
// What he holds that speaks against Frank over this deed, each by its word in the table.
function against(P, E, m) {
  const out = [],
    of = (kinds, from) => P.mind.mem.filter((q) => q !== m && attached(q) && kinds.includes(G.ev[q.e].kind) && G.ev[q.e].t >= from);
  const near = (z, t) => z === E.zone && Math.abs(t - E.t) <= T.nearWithinMinutes;
  if ((P.mind.last && near(P.mind.last.z, P.mind.last.t)) || P.mind.mem.some((q) => q !== m && q.src === 'saw' && attached(q) && near(G.ev[q.e].zone, G.ev[q.e].t))) out.push('seenNear');
  if (of(T.quarrels, E.t - T.quarrelLastsMinutes).some((q) => G.ev[q.e].target === P.id && G.ev[q.e].t <= E.t)) out.push('quarrel');
  if (of(['bribe_try', 'paid_quiet'], E.t).length || (m.noReport === 'put right')) out.push('offeredToPay');
  if (m.shaken || of(['lied'], E.t).length) out.push('denied');
  if (G.tom.hurt > T.cutShowsAboveHurt && G.watch.some((w) => w.P === P)) out.push('cutHand');
  return out;
}
function think(P, E, m) {
  const his = against(P, E, m),
    r = FOLK.fns.suspects({ tom: his, 'some lad': ['someLad'] });
  m.because = his; // what he goes by, for whoever asks him and for his Ledger
  if (r.who !== 'tom' || !r.firm) return;
  delete m.shaken; // whatever he was told that night
  Object.assign(m, { who: 'owner', guess: 1, sure: N.sure.guess });
  feel(P, m);
  logLine(P.def.name + ' has put it together and suspects Tom: ' + KINDS[E.kind].truth(E) + ' (' + his.join(', ') + ')', 'police');
  X('doubt').made.push({ who: P.id, e: E.id, t: Math.round(G.t), because: his });
}
register({
  id: 'doubt',
  fresh: () => ({ made: [] }),
  whileAway: ['hourly'],
  hourly() {
    for (const E of G.events) {
      if (G.t - E.t > T.thinksOverForMinutes) continue;
      const P = G.people[E.owner] || G.people[E.target];
      if (!P || P.anon || P.dead || P.def.police || !P.awake) continue;
      const m = P.mind.by[E.id];
      if (m && m.who === 'man' && KINDS[E.kind].val < 0) think(P, E, m);
    }
  },
  hook: { made: () => X('doubt').made },
});
