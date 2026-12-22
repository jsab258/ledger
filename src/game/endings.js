// LEDGER, the whole game: the system "endings". The endings are states, never picked from a list (DESIGN 16, A7,
// A39; parts 3.1.4, 3.1.5, 3.2.5, 3.2.7, 7.15): three shown (the Kingdom, the Straight Life, Burn Both), the five
// built states kept underneath. Every cost that decides the ending shows its sign before it decides, and no ending
// lands while Tom's own reading says things are quiet. Then the close, the credits, and the town as it stands.
import { register, X, write, tell, hourNow, dayNow, here, P_, on, PLACES } from './core.js';
import { G, setPaused } from '../state.js';
import { attached } from '../seeing.js';
import { KINDS } from '../kinds.js';
import { choose, scene, say, fade, panel, after } from './out.js';
import { num } from './data.js';
const CREDIT_CARD_REAL_SECONDS = num('screen.ending_card_real_s');
import { advanceTo } from '../work.js';
import { RULES } from '../rules.js';
import { PIECE as STORY } from './pieces/story.js';
import { PIECE as TALK } from './pieces/talk.js';
import { sign, signsShown, reading } from './ledgerx.js';
// numbers from data/tune.json (A3: numbers only in data files, each with its src)
const N_FROM_HOUR_10 = num('code.endings.from_hour_10');
const N_FROM_HOUR_12 = num('code.endings.from_hour_12');
const N_GAME_MINUTES_PER_DAY = num('clock.game_minutes_per_day');
const N_STAGE = num('code.endings.stage');
const N_SURE = num('code.endings.sure');
const N_T = num('code.endings.t');
const N_TELL_ARG_2 = num('code.endings.tell_arg_2');
const N_UNTIL_HOUR_14 = num('code.endings.until_hour_14');
const N_UNTIL_HOUR_20 = num('code.endings.until_hour_20');
const N_X = num('code.endings.x');
const N_Z = num('code.endings.z');

const T = RULES.game.endings;
const S_ = STORY.fns;
// what she asks when nothing is being said about him: [her question, if he tells her a true thing, if he keeps it light]
const ASKS = {
  ada: [
    ['He sat in that chair every Wednesday for nine years and told me nothing. How is that office, really?', 'Well. That is more than I had out of him in nine years. Drink your tea.', 'Aye. That is what he used to say, and all.'],
    ['Sheila was in the shop. She looks worn. What have you got her doing?', 'Then see she is paid for it. She kept that place standing.', 'Hm. She would not say either.'],
    ['Somebody said there are more of your cars about than there were. Whose money is that?', 'I would rather know than not. I think.', 'Cars do not buy themselves, Frank.'],
    ['Do you sleep, in that back room? You do not look as if you do.', 'No. I did not think so. Sit a bit longer, then.', 'If you say so.'],
  ],
  alison: [
    ['Tell me one true thing about that office and I will tell you one about the fire.', 'Right. Mine: the brigade report says the back door of No. 4 was open before the fire.', 'Then I will keep mine as well.'],
    ['Off the record. Who was your uncle afraid of?', 'That fits. The same name is on a planning letter I am not supposed to have.', 'Everybody says that. Somebody always was.'],
    ['Do you know what the Harbour Board wants with Quay Street?', 'Then we are both looking at the same people. Good.', 'No. Nor does anybody who will talk to me.'],
    ['Is it going to be all right, that firm of yours?', 'Thank you for not dressing it up.', 'You would say that to the paper.'],
  ],
};
const FRIENDS = { ada: { place: 'ada', fromHour: N_FROM_HOUR_10, untilHour: N_UNTIL_HOUR_20 }, alison: { place: 'caff', fromHour: N_FROM_HOUR_12, untilHour: N_UNTIL_HOUR_14 } };

// How many people hold his rackets as fact: told or seen, attached to him, a crime (never a number on screen).
function streetHoldsRackets() {
  let n = 0;
  for (const P of G.named) if (P.mind.mem.some((m) => attached(m) && KINDS[G.ev[m.e].kind] && KINDS[G.ev[m.e].kind].crime >= 1 && m.sure > N_SURE)) n++;
  return n >= T.streetHoldsRacketsAsFactAtTellers;
}
// The state the ending is read from.
export function endState() {
  const a = G.x.acts,
    x = X('endings');
  const hunted = G.x.law.ellis.stage >= N_STAGE && G.x.law.charges.some((c) => c.offence === 'killing');
  const business = a.answer !== 'wind' && G.x.firm.f.cars.some((c) => c.driver) && !a.handedOver;
  return { business, booksHold: a.insp ? a.insp.result === 'the books hold' : G.money.booksOff < RULES.game.acts.bookStrainedIfOffUnderPence, friendHolds: TALK.fns.friendship(x.friend) === 'holds', streetHoldsRackets: streetHoldsRackets(), hunted, handedOver: !!a.handedOver, charged: G.x.law.charges.length > 0, under: !!(G.x.rivals.sitDown && G.x.rivals.sitDown.how === 'under') };
}
export const endingNow = () => S_.ending(endState());
// ---- calling on people (A39): only where and when the routine allows; no score; too soon is cooler ----
async function visit(id) {
  const x = X('endings'),
    P = P_(id);
  const lastNight = P.mind.mem.find((m) => attached(m) && KINDS[G.ev[m.e].kind].crime >= 1 && G.t - m.t < 2 * N_GAME_MINUTES_PER_DAY);
  const v = TALK.fns.visit({ routineAllows: true, lastVisitT: x.lastVisit[id] ?? null, knowsOfLastNight: !!lastNight }, G.t);
  x.lastVisit[id] = G.t;
  const cooler = /cooler/.test(v.door);
  let honest = null;
  const t0 = G.played;
  await scene(async () => {
    await say(id, cooler ? 'You again. I have only just washed the cups.' : id === 'ada' ? 'Come in, then. Wipe your feet. You look like him round the eyes when you are tired.' : 'Sit down. I am off the clock, so this is not for the paper.');
    if (v.carries) {
      const i = await choose(id, id === 'ada' ? 'They are saying things about last night. I would sooner hear it from you.' : 'I heard about last night. Is it true?', ['Tell the truth of it.', 'Say it was nothing.']);
      honest = i === 0;
      await say(id, honest ? 'Well. You said it to my face. That is more than he ever did.' : 'I see. I was told otherwise, by somebody with no reason to lie.');
    } else if (!cooler) {
      // nothing is being said about him: she asks after the office, and he may tell her a true thing or keep it light.
      // Only a true thing told counts, and one a day at most: sitting in her chair is not friendship (3.2.5, 3.2.7)
      const n = x.visits.filter((q) => q.id === id).length % ASKS[id].length;
      const i = await choose(id, ASKS[id][n][0], ['Tell her a true thing about it.', 'Keep it light.']);
      honest = i === 0 ? true : null;
      await say(id, i === 0 ? ASKS[id][n][1] : ASKS[id][n][2]);
    }
  });
  const v2 = TALK.fns.visitCounts({ honest, lastCountedT: x.friend.lastCountedT ?? null }, G.t);
  if (v2.counts) {
    x.friend.honestVisits++;
    x.friend.lastCountedT = G.t;
  } else if (honest === true) honest = null; // true, but too soon after the last: it does not add up twice in a day
  else if (honest === false) x.friend.lieCaught = true; // she knew: a lie caught ends it
  x.friend.who = x.friend.who || id;
  x.visits.push({ id, door: v.door, honest, seconds: Math.round(G.played - t0), score: v.score, t: Math.round(G.t) });
  if (TALK.fns.friendship(x.friend) === 'holds' && !x.friendSaid) {
    x.friendSaid = true;
    sign('friend', `${P.def.name} sent word round with a plate of something, unasked.`);
  }
  if (x.friend.lieCaught && !x.lostSaid) {
    x.lostSaid = true;
    write(`${P.def.name} knows he lied to her face. The door is civil now, and no more.`, { who: id, how: 'Saw it himself' });
  }
}
// ---- the ending lands: its owed signs first, then the close, the credits, and control again ----
async function land() {
  const x = X('endings');
  if (x.done) return;
  let end = endingNow();
  let may = S_.mayLand(end, signsShown());
  if (!may.may) {
    // every cost that decides the ending shows its sign before it decides: the sign now, the ending a day later
    for (const s of may.owed) {
      const kind = Object.keys(T.signs).find((k) => T.signs[k] === s);
      sign(kind, kind === 'police' ? 'A police car at the kerb on Quay Street, and his description said aloud.' : kind === 'inspector' ? 'The inspector has stopped being courteous.' : "Sheila: \"I can't make this add up any more, and I'm done trying.\"");
      tell(kind === 'police' ? 'A police car at the kerb on Quay Street, and his description said aloud.' : 'Sheila shuts the fare book. "I can\'t make this add up any more."', '', N_TELL_ARG_2);
    }
    x.landAfterT = G.t + N_GAME_MINUTES_PER_DAY;
    return;
  }
  x.done = { built: end.built, shown: end.shown, turn: end.turn, close: end.close, t: Math.round(G.t), reading: reading().expects, signs: signsShown() };
  setPaused(true, 'the ending');
  const a = S_.after(end);
  await fade(true, `${end.shown}.\n\n${end.close}`);
  await new Promise((r) => after(CREDIT_CARD_REAL_SECONDS, r)); // by the game's steps, never the machine's timer
  await fade(true, 'LEDGER\n\nA town that remembers.\n\nThe Hook, autumn 1990.');
  await new Promise((r) => after(CREDIT_CARD_REAL_SECONDS, r)); // by the game's steps, never the machine's timer
  write(`${end.shown}. ${end.close}`, { key: 'ending', how: 'How it ended' });
  write(a.ledgerLastPage, { key: 'lastpage', how: 'The last page' });
  // after the credits: control returns in the town at the ending's state (ER-AFTER-01)
  const p = PLACES[end.shown === 'The Straight Life' ? 'landing' : 'mickeys'];
  const t = G.tom;
  if (t.space !== 'street' && G.hooks.leaveRoom) G.hooks.leaveRoom();
  Object.assign(t, { space: 'street', inCar: false, x: p.x - N_X, z: p.z + (p.id === 'landing' ? 0 : N_Z) });
  x.done.placed = p.id;
  if (G.hooks.save) G.hooks.save();
  await fade(false);
  setPaused(false, 'after the ending: the town goes on');
  G.story.objective = 'The story is told. The town goes on.';
}

register({
  id: 'endings',
  fresh: () => ({ friend: { honestVisits: 0, lieCaught: false, who: null }, lastVisit: {}, visits: [], done: null, landAfterT: null, friendSaid: false, lostSaid: false }),
  hourly() {
    const x = X('endings');
    if (!x.done && x.landAfterT != null && G.t >= x.landAfterT && !G.paused) land();
  },
  hotspots(out) {
    const t = G.tom;
    for (const id in FRIENDS) {
      const f = FRIENDS[id],
        P = P_(id),
        p = PLACES[f.place];
      if (!P || P.dead || hourNow() < f.fromHour || hourNow() >= f.untilHour) continue; // only where and when her routine allows
      const at = p.room && t.space === p.room && P.space === p.room;
      if (at && G.ledger.met[id]) out.push({ k: 'G', t: 'Sit down with ' + P.def.name.split(' ')[0], run: () => visit(id) });
    }
  },
  hook: {
    x: () => X('endings'),
    state: endState,
    now: endingNow,
    visit,
    land,
    mayLand: () => S_.mayLand(endingNow(), signsShown()),
    after: () => S_.after(endingNow()),
  },
});
on('acts.inspected', () => {
  X('endings').landAfterT = G.t + N_T; // the books open; then it ends as the state says
});
// the evening at Ada's with Ron at the door (Act II's one sure collision): staying is a true thing done in front of her
on('acts.collision', ({ stayed }) => {
  const x = X('endings');
  if (stayed) {
    x.friend.honestVisits++;
    x.friend.who = x.friend.who || 'ada';
  } else if (P_('ada')) P_('ada').mind.regard = Math.max(-1, P_('ada').mind.regard - T.wentFromAdasRegardBy);
});
