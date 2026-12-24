// LEDGER, the whole game: the system "econ". Money's glue (DESIGN 9; parts 2.7.1 to 2.7.4, 2.7.7): the flows ledger
// (no money from nowhere), the week's rent and wages from the fare book, and what the firm's own drivers bring the
// book without him. The rules are the piece pieces/money.js; the pocket and the tin stay the prototype's G.money.
import { register, X, write, tell, dayNow, hourNow, emit, FAULTS } from './core.js';
import { G } from '../state.js';
import { sub } from './out.js';
import { pay, earn } from '../money.js';
import { RULES } from '../rules.js';
import { PIECE as MONEY } from './pieces/money.js';
import { PIECE as FOLK } from './pieces/folk.js';
import { num } from './data.js';
// numbers from data/tune.json (A3: numbers only in data files, each with its src)
const N_D = num('code.econ.d');
const N_H_23 = num('code.econ.h_23');
const N_H_8 = num('code.econ.h_8');
const N_LENGTH = num('code.econ.length');
const N_SPLICE_ARG_1 = num('code.econ.splice_arg_1');
const N_SUB_FACE_ARG_3 = num('code.econ.sub_face_arg_3');

const T = RULES.game.econ;
const M = MONEY.fns;
const F = FOLK.fns;

function flow(from, to, pence, why, who, hot) {
  const x = X('econ');
  x.flows.push(Object.assign({ from, to, pence, why, t: Math.round(G.t) }, who ? { who } : {}, hot ? { hot: 1 } : {}));
  if (x.flows.length > N_LENGTH) {
    // the oldest lines go; what is left of them in his pocket and the tin stays, still under whoever it came from
    const old = x.flows.splice(0, N_SPLICE_ARG_1);
    x.old += old.length;
    x.flows.unshift(...POTS.flatMap((pot) => cameFrom(pot, old).map((s) => ({ from: 'world', to: pot, pence: s.pence, why: s.why, t: old.at(-1).t, who: s.from, ...(s.hot ? { hot: 1 } : {}) }))));
  }
  if (to !== 'world') x.sum[to] += pence;
  if (from !== 'world') x.sum[from] -= pence;
}
// WHERE THE MONEY ON HIM CAME FROM (pieces/folk.js sources): every pound still in this pot, by who gave it and for what,
// spent money taken off the oldest first. A pound put through the fare book is the book's.
const POTS = ['pocket', 'tin'];
function cameFrom(pot, flows = X('econ').flows) {
  const side = (f, end) => (f[end] === pot ? pot : f.who || f[end]);
  return F.sources(flows.filter((f) => f.from === pot || f.to === pot).map((f) => ({ pence: f.pence, from: side(f, 'from'), to: side(f, 'to'), why: f.why, hot: f.hot })), pot);
}
// What of it he could not explain to a sergeant (2.6.2, RT-17: what his known means explain stays with him, the rest is
// held against a receipt and goes into the file). Taken off him; answers the pence.
export function heldAsUnexplained() {
  const m = G.money,
    of = (pot) => cameFrom(pot).reduce((a, s) => a + (s.hot ? s.pence : 0), 0),
    tin = Math.min(m.dirty, of('tin')),
    pocket = Math.min(m.clean, of('pocket'));
  m.dirty -= tin;
  m.clean -= pocket;
  flow('tin', 'world', tin, 'held by the police against a receipt', 'the station');
  flow('pocket', 'world', pocket, 'held by the police against a receipt', 'the station');
  return tin + pocket;
}
// ER-MONEY-01: the pocket and the tin each equal the sum of their flows.
export function balances() {
  const x = X('econ'),
    m = G.money;
  return { pocket: m.clean, tin: m.dirty, pocketByFlows: x.sum.pocket, tinByFlows: x.sum.tin, holds: m.clean === x.sum.pocket && m.dirty === x.sum.tin };
}
// Money in words, for the Ledger and for anybody who asks him (ER-MONEY-02).
export function inWords() {
  const m = G.money,
    d = dayNow();
  const rent = M.rentState(d % N_D, hourNow(), !!G.story.flags.rent || X('econ').rentPaidWeek === Math.floor(d / N_D));
  return {
    pocket: M.words(m.clean),
    tin: M.words(m.dirty),
    rent: rent === 'paid' ? 'The rent is paid.' : rent === 'late' ? `The rent is late: ${M.words(T.rentPence)}.` : `Rent is ${M.words(T.rentPence)}, due Friday by six.`,
    hide: `The fare book can hide ${M.words(M.washCap(m.sinceWash, X('econ').fronts))}.`,
  };
}
export const fareShare = () => X('econ').fareShare;
export const setFareShare = (share, untilT) => Object.assign(X('econ'), { fareShare: share, fareShareUntilT: untilT });
export const washRoom = () => M.washCap(G.money.sinceWash, X('econ').fronts);

register({
  id: 'econ',
  fresh: () => ({ flows: [], old: 0, sum: { pocket: G.money.clean, tin: G.money.dirty }, fronts: 0, fareShare: 1, fareShareUntilT: null, cars: 2, drivers: 2, unpaidWeeks: 0, rentPaidWeek: -1, wagesWeek: 0, firmDays: {} }),
  loaded(x) {
    // a save from before the flows ledger, or a new game: the ledger opens on what he holds now
    if (!x.flows.length && !x.old) {
      x.sum = { pocket: 0, tin: 0 };
      if (G.money.clean) flow('world', 'pocket', G.money.clean, 'what he came with');
      if (G.money.dirty) flow('world', 'tin', G.money.dirty, 'what was in the tin');
    }
    G.hooks.flow = flow;
  },
  minute() {
    // the other car's takings are on the counter: he has them when he is in the office, and somebody says so
    {
      const y = X('econ');
      if (y.firmDue > 0 && G.tom.space === 'mickeys' && !G.paused) {
        const pence = y.firmDue;
        y.firmDue = 0;
        earn(pence, false, "the firm's own fares", "the firm's drivers");
        G.money.fares += pence;
        G.money.sinceWash += pence;
        const who = ['pauline', 'sheila', 'terry', 'kevin'].map((id) => G.people[id]).find((P) => P && P.space === 'mickeys' && !P.gone);
        sub(`The other car has paid in: ${M.words(pence)}, for the fare book.`, who ? who.def.name : 'A slip on the counter', 'face', N_SUB_FACE_ARG_3);
        write(`The firm's other car paid in ${M.words(pence)}. It is in the fare book and his pocket.`, { key: 'firm-' + dayNow(), how: who ? who.def.name + ' says' : 'A slip on the counter' });
      }
    }
    const b = balances();
    if (!b.holds && !X('econ').faulted) {
      X('econ').faulted = true;
      FAULTS.push(`econ: money from nowhere (pocket ${b.pocket} against ${b.pocketByFlows} by flows, tin ${b.tin} against ${b.tinByFlows})`);
    }
    const x = X('econ');
    if (x.fareShareUntilT != null && G.t >= x.fareShareUntilT) {
      x.fareShare = 1; // the talk has faded: people ring Mickey's again
      x.fareShareUntilT = null;
      tell('The radio is busy again. People have stopped ringing the other firm.', '');
    }
  },
  hourly(h, d) {
    const x = X('econ');
    // the firm drives without him: at the end of each day its own drivers' fares go into the book (the lazy path)
    if (h === N_H_23 && !x.firmDays[d]) {
      x.firmDays[d] = 1;
      const pence = M.firmDay(x.drivers, x.fareShare);
      if (pence > 0) x.firmDue = (x.firmDue || 0) + pence; // paid in at the office: he has it when he is next there
    }
    // Monday morning from the second week: the drivers' wages and the cars' upkeep come out of the fare book
    const week = Math.floor(d / N_D);
    if (d % N_D === 0 && h === N_H_8 && week >= 1 && x.wagesWeek < week) {
      x.wagesWeek = week;
      const due = M.weekCosts(x.cars, x.drivers) - T.rentPence;
      if (pay(due, true, "the week's wages and upkeep", 'the drivers and the garage')) {
        x.unpaidWeeks = 0;
        write(`Sheila paid the drivers and the garage out of the book: ${M.words(due)}.`, { kind: 'money', key: 'wages' + week, who: 'sheila', how: 'Sheila says' });
      } else {
        x.unpaidWeeks++;
        write(`The book could not pay the drivers this week: ${M.words(due)} owed. Sheila says they will not drive for nothing for long.`, { kind: 'money', key: 'wages' + week, who: 'sheila', how: 'Sheila says' });
        tell('"There is not enough in the book for wages. They will not drive for nothing, Mr Nowak."', 'sheila');
      }
      emit('econ.week', { week, unpaid: x.unpaidWeeks });
    }
  },
  hook: {
    balances,
    cameFrom,
    flows: () => X('econ').flows,
    inWords,
    washRoom,
    weekCosts: () => M.weekCosts(X('econ').cars, X('econ').drivers),
    x: () => X('econ'),
    fareShare,
  },
});
