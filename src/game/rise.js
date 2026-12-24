// LEDGER, the whole game: the system "rise". He rises in position, never in numbers (DESIGN 14; parts 2.12.1 to
// 2.12.5, 7.7): money, crew, property, clothes, access. Four rungs; the name each person uses; greetings by regard;
// an office that changes; doors that open on soft keys. No rung, standing or heat is ever on screen.
import { register, X, write, tell, hourNow, dayNow, here, P_, on } from './core.js';
import { G } from '../state.js';
import { RULES } from '../rules.js';
import { PIECE as RISE } from './pieces/rise.js';
import { PIECE as TALK } from './pieces/talk.js';
import { recruits } from './crew.js';
import { marked } from './foot.js';
import { num } from './data.js';
// numbers from data/tune.json (A3: numbers only in data files, each with its src)
const N_D = num('code.rise.d');
const N_GAME_MINUTES_PER_DAY = num('clock.game_minutes_per_day');
const N_HOUR_NOW_17 = num('code.rise.hour_now_17');
const N_HOUR_NOW_8 = num('code.rise.hour_now_8');
const N_LAST_GREET_PLAYED = num('code.rise.last_greet_played');
const N_M_10 = num('code.rise.m_10');
const N_M_3 = num('code.rise.m_3');
const N_REGARD = num('code.rise.regard');
const N_RUNG_3 = num('code.rise.rung_3');
const N_RUNG_4 = num('code.rise.rung_4');
const N_SOME_ARG_0 = num('code.rise.some_arg_0');
const N_TELL_ARG_2 = num('code.rise.tell_arg_2');

const T = RULES.game.rise;
const R = RISE.fns;

// What he holds, read from the other systems.
export function holdings() {
  const f = G.x.firm.f,
    c = G.x.crew,
    x = X('rise');
  return { cars: f.cars.length, recruits: recruits().length, answeredSheila: !!G.story.flags.choice && G.story.flags.choice !== 'silent', fronts: x.fronts.length, rounds: x.rounds.length, contract: f.accounts.includes(T.accounts[0]), nightDesk: x.nightDesk, menAtTheGate: Object.values(c.men).some((m) => m.in && m.post && /Dock Road|quay/.test(m.post.zone || '')), brief: !!G.x.shops.brief };
}
function climb() {
  const x = X('rise'),
    r = R.rung(holdings());
  const now = R.reached(x.rung, r.rung);
  if (now === x.rung) return;
  x.rung = now;
  write(`The firm is not what it was a month ago: ${T.rungs[now].name}. What opens: ${T.rungs[now].opens.join('; ')}.`, { key: 'rung:' + now, how: 'His own reading' });
}
// Each step up the name ladder is heard within a game day of being reached (ER-RISE-02).
function hearName() {
  const x = X('rise'),
    t = G.tom;
  if (x.heard[x.rung] || x.rung < 2 || G.paused || t.inCar) return;
  const P = G.named.find((Q) => here(Q, RULES.game.law.signHeardWithinMetres) && !Q.def.police && Q.mind.fam > RULES.naming.familiarityAtLeastOnceMet && !(Q.id === 'sheila' && Q.mind.regard < N_REGARD));
  if (!P) return;
  const c = R.calls({ id: P.id, knowsHim: true, close: ['ron', 'darren'].includes(P.id), trusts: P.mind.regard >= N_REGARD, calledBefore: x.calledBy[P.id] || 0 }, x.rung);
  x.calledBy[P.id] = c.level;
  x.heard[x.rung] = { by: P.id, name: c.name, t: Math.round(G.t) };
  tell(`"Morning, ${c.name}."`, P.def.name);
  write(`${P.def.name} called him "${c.name}".`, { who: P.id, how: 'Said to his face', key: 'name:' + x.rung });
}
// How a person greets him (2.12.4): by what they hold of him, and by where he stands.
export function greetingOf(P) {
  const m = marked();
  return TALK.fns.greeting({ knowsHim: P.mind.fam > RULES.naming.familiarityAtLeastOnceMet, fear: P.mind.fear, regard: P.mind.regard, rung: X('rise').rung, marked: m.bruised, coatByDay: G.tom.coat && hourNow() > N_HOUR_NOW_8 && hourNow() < N_HOUR_NOW_17 });
}
const GREET = { afraid: ['He steps off the pavement to let him by.', '"Mr Nowak." Eyes down.'], angry: ['"You have a nerve, walking down here."', 'A door shuts as he passes.'], 'knows and likes him': ['"All right, Tom?"', 'A hand raised from across the road.'], 'his appearance': ['"Somebody has been at your face."', '"That coat again."'], neutral: ['A glance, and on.', '"Morning."'], 'a nod to a man who matters': ['A nod, held a moment longer than a stranger gives.', 'He holds the shop door.'], 'a door held': ['The door is held for him.', '"After you, Mr Nowak."'] };
// Access as soft keys (2.12.3): a door opens on any one of its keys.
const DOORS = { dockgate: { keys: ['rung', 'introduction'], rung: N_RUNG_3 }, harbourcounter: { keys: ['rung', 'dress', 'introduction'], rung: N_RUNG_3, outfit: 2 }, solicitor: { keys: ['rung', 'dress'], rung: N_RUNG_3, outfit: 2 }, realbook: { keys: ['trust'] }, ritaback: { keys: ['rung', 'introduction'], rung: 2 }, sitdown: { keys: ['rung', 'appointment'], rung: N_RUNG_4 } };
export function door(id) {
  const x = X('rise');
  return R.door(DOORS[id], { rung: x.rung, outfit: G.x.shops.outfit, introduction: !!Object.keys(G.x.crew.vouched).length, appointment: !!G.x.rivals.meeting, trust: P_('sheila') && P_('sheila').mind.regard >= N_REGARD && x.rung >= 2 });
}
// Fronts and rounds (A15): held through a named man; money and trouble reach him only through that man.
export function takeFront(id, how) {
  const x = X('rise'),
    F = T.fronts[id];
  if (!F || x.fronts.includes(id)) return false;
  x.fronts.push(id);
  G.x.econ.fronts = x.fronts.length;
  write(`A share of ${F.name} is his now, got by ${how}. It is run by its own keeper, who answers to him.`, { how: 'Agreed it', key: 'front:' + id });
  return true;
}
function weekly() {
  const x = X('rise');
  for (const id of x.fronts) {
    const trouble = G.x.rivals.threats.some((t) => G.t - t.t < N_SOME_ARG_0 * N_GAME_MINUTES_PER_DAY) ? 'two men sat in all afternoon and bought nothing' : null;
    const r = R.front(id, { held: true, manShort: G.x.law && G.x.law.edge, trouble });
    G.money.dirty += r.pence;
    G.money.earnedDirty += r.pence;
    G.hooks.flow('world', 'tin', r.pence, 'the share from ' + T.fronts[id].name, r.through);
    const who = P_(r.through);
    write(`${who && !who.anon ? who.def.name : 'The keeper'} brought the week's share from ${T.fronts[id].name}${r.trouble ? ', and says ' + r.trouble.what : ''}.`, { how: 'Brought to him', kind: 'money' });
  }
  for (const rd of x.rounds) {
    G.money.dirty += T.roundPaysPencePerWeek;
    G.money.earnedDirty += T.roundPaysPencePerWeek;
    G.hooks.flow('world', 'tin', T.roundPaysPencePerWeek, 'the round, by ' + rd.man, rd.id || rd.man);
  }
}

register({
  id: 'rise',
  fresh: () => ({ rung: 1, heard: {}, calledBy: {}, fronts: [], rounds: [], nightDesk: false, greeted: {} }),
  minute(m) {
    if (m % N_M_10 === 0) hearName();
    // greetings by regard: said or done as he passes, at most now and then, and remembered a day (ER-TALK-02)
    const x = X('rise'),
      t = G.tom;
    if (m % N_M_3 || G.paused || t.inCar || t.space !== 'street') return;
    const P = G.named.find((Q) => here(Q, RULES.game.ledgerx.remarkWithinMetres) && !Q.def.police && x.greeted[Q.id] !== dayNow());
    if (!P || G.played - (x.lastGreetPlayed || -N_LAST_GREET_PLAYED) < RULES.game.ledgerx.streetTalkAtMostEveryRealSeconds) return;
    const g = greetingOf(P);
    x.greeted[P.id] = dayNow();
    x.lastGreetPlayed = G.played;
    // what is remarked on is what is there: the face if it is marked, else the coat
    const line = g === 'his appearance' ? GREET[g][marked().bruised ? 0 : 1] : GREET[g][(dayNow() + P.id.length) % 2];
    tell(line, line.startsWith('"') ? P.def.name : '');
  },
  hourly(h) {
    climb();
    const x = X('rise');
    if (G.x.firm.f.cars.length >= RULES.game.firm.nightDeskAtCars && !x.nightDesk) {
      x.nightDesk = true;
      write('With four cars out, Pauline has a girl on the radio nights. There is a night desk now.', { how: 'Pauline says', key: 'nightdesk' });
    }
  },
  daily(d) {
    if (d % N_D === 0) weekly();
  },
  hotspots(out) {
    const t = G.tom,
      x = X('rise');
    if (t.space === 'mickeys') out.push({ k: 'G', t: 'Look round the office', run: () => tell('The office: ' + T.office[x.rung] + '.', '', N_TELL_ARG_2) });
    for (const id in T.fronts) {
      const F = T.fronts[id];
      if (x.rung >= 2 && !x.fronts.includes(id) && t.space === id && G.money.dirty + G.money.clean >= F.sharePence) out.push({ k: 'G', t: 'Buy into ' + F.name, run: () => {
        if (G.hooks.pay && !G.hooks.pay(F.sharePence, 'a share of ' + F.name)) return;
        takeFront(id, 'money');
      } });
    }
  },
  hook: {
    x: () => X('rise'),
    holdings,
    climb,
    rung: () => X('rise').rung,
    greetingOf: (id) => greetingOf(P_(id)),
    door,
    takeFront,
    weekly,
    office: () => T.office[X('rise').rung],
    // ER-RISE-01: the words on screen never hold a number of standing: the test reads the screen for these
    screenWords: () => ['rung', 'loyalty', 'standing', 'heat', 'reputation'],
  },
});
