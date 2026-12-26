// What every scene uses: where people are, who can hear, which written line fits, and what is handed to the picture.
// X is one step's working set: { S (the state), D (the data), N (its numbers), out (what the picture is told) }.
import { glassLeft } from './money.js';
import { far, roll, wobble } from './base.js';
import { daylight } from './clock.js';
import { open } from './senses.js';
import { plain } from './hear.js';
import { best, heldBy, hold, named, holdsAny } from './minds.js';
import { feels } from './witness.js';
import { shapeOf } from './shape.js';
import { siteAt, usualPlace, elsewhere, thingSaid, rowAt, wrongPlace } from './breakins.js';

export const put = (X, o) => {
  X.out.push(o);
  return o;
};
export const wed = (X) => X.S.min < X.N.clock.thursdayFrom;
export const person = (X, who) => X.S.people[who];
export const later = (X, minutes, what, arg) => {
  X.S.due.push({ min: X.S.min + minutes, n: X.S.next, what, arg: arg === undefined ? null : arg });
  X.S.next += 1;
};
export const at = (X, min, what, arg) => {
  X.S.due.push({ min, n: X.S.next, what, arg: arg === undefined ? null : arg });
  X.S.next += 1;
};
export const cancel = (X, what) => {
  X.S.due = X.S.due.filter((d) => d.what !== what);
};

// ---------- where people are ----------
export function whereIs(X, who) {
  const S = X.S, C = X.N.day, m = S.min, P = S.people[who], thursday = !wed(X);
  if (P.gone) return 'gone';
  if (P.put && (P.put.until === null || m < P.put.until)) return P.put.at;
  if (who === 'sheila') {
    if (!thursday) return m < C.sheilaBus && !S.did.sheilaGone ? 'mickeys' : 'home';
    if (m < C.sheilaPeart) return 'home';
    if (m < C.sheilaIn) return 'pearts';
    return m >= C.sheilaOut && m < C.sheilaBack ? 'the caff' : 'mickeys';
  }
  if (who === 'pauline') return m < C.paulineHome || m >= C.paulineIn ? 'mickeys' : 'home';
  if (who === 'ron') return (m >= C.ronDoorFrom && m < C.ronHome) || m >= C.ronRank ? 'rank' : m < C.ronDoorFrom ? 'the boat queue' : 'home';
  if (who === 'ada') return 'adas';
  if (who === 'peart') return 'pearts';
  if (who === 'rita') return m < C.paulineSends + 1 || (m < C.ritaWaitsUntil && !S.did.ritaGone) || m >= C.ritaBack ? 'ritas' : 'sisters';
  if (who === 'darren') {
    if (!thursday) return m < C.rank - C.jasonTellsDannyAfter ? 'box' : m < C.darrenAtDanny ? 'rank' : m < C.darrenLeaves ? 'lockups' : m >= C.darrenAtBox && m < C.darrenHome ? 'box' : 'home';
    return m >= C.darrenBack && m < C.darrenGone ? 'rank' : 'about';
  }
  if (who === 'jason') return !thursday && m < C.jasonLeaves && !S.did.jasonGone ? 'box' : 'about';
  if (who === 'haigh') return 'the beat';
  if (who === 'danny') return thursday && m >= C.danny && m < C.danny + C.dannyStays ? 'mickeys' : 'lockups';
  if (who === 'brenda') return m < C.paulineSends || m >= C.brendaIn ? 'laveracks' : 'home';
  return 'home';
}
export function awake(X, who) {
  const m = X.S.min, C = X.N.day;
  if (who === 'ada') return m < C.adaBed || m >= C.adaUp;
  if (who === 'peart') return m < C.peartBed || m >= C.ritaUp;
  if (who === 'rita') return m < C.ritaBed || m >= C.ritaUp;
  return true;
}
// Is somebody standing at a window with a face to the street? The gaps are fixed by the seed.
export function atWindow(X, who) {
  const S = X.S, m = S.min, W = X.N.windows, P = S.people[who];
  if (P.put || P.down || (P.did.struck && wed(X))) return false;
  if ((S.boards || []).includes(indoorsOf[who])) return false;
  if (S.sites && S.sites[indoorsOf[who]] && S.sites[indoorsOf[who]].window === 'boarded') return false; // nobody looks out through a sheet of ply
  if (S.resolve[who] && ['going', 'calling'].includes(S.resolve[who].stage)) return false; // she has gone to her telephone
  if (P.window !== undefined && P.window !== null && m < P.window) return true;
  if (who === 'ada') {
    if (whereIs(X, 'ada') !== 'adas' || !awake(X, 'ada') || m < X.N.day.adaKnocks) return false;
    return !W.adaAway.some((g, i) => {
      const from = wobble(g[0], W.wobble, S.seed, 'adaAway' + i, X.N);
      return m >= from && m < from + g[1];
    });
  }
  if (who === 'peart') {
    if (whereIs(X, 'peart') !== 'pearts' || !awake(X, 'peart')) return false;
    if (m < X.N.day.peartShuts || !wed(X)) return true; // the shop's glass, by day
    return W.peartStands.some((g, i) => {
      const from = wobble(g[0], W.wobble, S.seed, 'peartStands' + i, X.N);
      return m >= from && m < from + g[1];
    });
  }
  return false;
}
export const indoorsOf = { ada: 'adas', peart: 'pearts', rita: 'ritas' };
// Metres between a person's eyes and a place: the picture's own if it sent them, else the street file's.
export function metres(X, who, place) {
  const eyes = X.eyes && X.eyes.find((e) => e.who === who);
  if (eyes && eyes.metres !== undefined) return eyes.metres;
  const St = X.D.street, w = indoorsOf[who] === whereIs(X, who) ? St.windows[who] : null, p = w || St.places[whereIs(X, who)];
  return p && St.places[place] ? far(p, St.places[place]) : Infinity;
}
export function canSee(X, who, place) {
  const eyes = X.eyes && X.eyes.find((e) => e.who === who);
  if (eyes && eyes.clear !== undefined) return eyes.clear;
  const St = X.D.street, here = whereIs(X, who);
  if (indoorsOf[who] === here && St.windows[who]) return St.windows[who].sees.includes(place) && open(here, place, St);
  return !!St.places[here] && !St.places[here].away && open(here, place, St);
}
// In Mickey's, or in its doorway: near enough to hear what is said over the counter.
export const inOffice = (X, who) => ['mickeys', 'rank'].includes(whereIs(X, who));
export const inStreet = (X, place) => !!X.D.street.places[place] && !X.D.street.places[place].away;
// Who, besides the one he talks to, is near enough to hear plain talk at a place.
export function nearby(X, place, but) {
  const list = [];
  if (!X.D.street.places[place]) return list; // in a car: only the one beside him
  if (X.S.talk && X.S.talk.mode === 'tea') return list; // in her front room, with the door shut
  for (const who in X.S.people) {
    if (who === but || X.S.people[who].down) continue;
    const here = whereIs(X, who);
    if (!X.D.street.places[here] || !awake(X, who)) continue;
    const inside = (indoorsOf[who] === here || X.D.street.places[here].indoors) && !['ritas'].includes(place);
    const d = far(X.D.street.places[here], X.D.street.places[place]);
    const r = X.N.sound.talk * (daylight(X.S.min, X.N) === 'dark' ? X.N.sound.nightTimes : 1) * (inside && here !== place ? X.N.sound.throughWindow : 1);
    if (here === place || (d <= r && open(here, place, X.D.street))) list.push(who);
  }
  return list;
}

// ---------- what a person feels and holds ----------
export function warm(X, who, by) {
  X.S.people[who].regard = feels(X.S.people[who].regard, by);
}
// Something Frank says or does in front of people: the one it is done to, and everybody who hears or sees it, holds it.
export function witnessed(X, ev, to, near) {
  if (to) hold(X.S, to, ev, { how: 'party', by: ev.by, sure: X.N.sure.party }, X.N);
  for (const w of near || []) if (w !== to) hold(X.S, w, ev, { how: 'heard', by: ev.by, sure: X.N.sure.heardSaid }, X.N);
}

// ---------- the tokens a line or a choice may ask for ----------
export function tokens(X, who) {
  const S = X.S, T = {}, F = S.frank, W = S.things, other = elsewhere(S, X.D), B = other ? siteAt(S, X.D, other) : W; // B: the window broken tonight
  const on = (k, v) => {
    if (v) T[k] = true;
  };
  const isWed = wed(X), light = daylight(S.min, X.N);
  on('opening:' + S.opening, true);
  on('wed', isWed);
  on('thu', !isWed);
  on(light, true);
  on('late', isWed && S.min >= X.N.constable.beatFrom);
  on('early', isWed && S.min < X.N.constable.beatFrom);
  on('aftereight', isWed && S.min >= X.N.clock.sleepFrom);
  on('bricklate', S.min >= X.N.day.brickFrom);
  on('lessontime', !isWed && S.min >= X.N.day.lessonFrom && S.min < X.N.day.lessonUntil);
  on('canpay:nine', F.pence >= X.N.money.redeem);
  on('brick:' + W.brick, W.brick);
  on('beforenine', !isWed && S.min < X.N.clock.nine);
  on('aftermidnight', isWed && S.min + X.N.constable.ownedUpHome > X.N.day.homeByOneUntil); // too late to be home by one
  on('justrang', S.events.some((x) => x.kind === 'called' && x.by === who && S.min - x.min < X.N.talk.justRang));
  on('pm', !isWed && S.min >= X.N.clock.noon);
  on('afternine', !isWed && S.min >= X.N.clock.nine);
  on('broken', B.window !== 'whole');
  on('ritain', B.window !== 'whole' && (!!other || W.brokeAt >= X.N.day.ritaBack)); // nobody but Rita goes out of an evening
  on('boards', B.window === 'boarded');
  on('how:' + B.how, B.how);
  const gone = other && rowAt(X.D, other).owner !== who ? W : B; // the watch is still the watch to everybody but the one whose other thing is gone
  on('gone', gone.watch !== 'window');
  on('w:' + gone.watch, true);
  on('lampout', B.lamp === 'out');
  on('cut', F.cut);
  on('carcrash', W.car > 0);
  on('carbad', W.car > 1);
  for (const k in S.did) on(k, S.did[k]);
  on('calledname', S.officer.calls.some((c) => c.named)); // somebody gave them his name down a telephone, whatever was signed after
  on('want:' + S.want.kind, S.want.kind);
  on('ownwords', S.want.own);
  on('wanted', S.want.kind);
  on('canpay:glass', F.pence >= X.N.money.glass);
  on('canpay:ticket', F.pence >= X.N.money.ticket);
  on('canpay:five', F.pence >= X.N.witness.jasonPrice);
  on('haspence', F.pence > 0);
  on('short', F.pence < X.N.money.rent && !S.did.rentpaid);
  on('canrent', F.pence >= X.N.money.rent && !S.did.rentpaid);
  on('glasscostit', S.did.glasspaid && S.frank.pence < X.N.money.rent && S.frank.pence + X.N.money.glass >= X.N.money.rent); // he had the rent, and he paid for her window
  on('shortbyone', F.pence < X.N.money.rent && F.pence >= X.N.money.rent - X.N.money.pound);
  on('canpay:four', F.pence >= X.N.money.glassPart);
  on('canpay:rest', F.pence >= glassLeft(S, X.N, other && rowAt(X.D, other).owner));
  on('rich', heard(X, S.want.message).includes('rich'));
  on('ritagone', S.did.ritaGone);
  on('toldshort', S.things.toldConstable && firstOf(S.things.toldConstable).split(' ').length <= X.N.talk.retoldWords);
  on('askedpockets', S.officer.asked);
  on('seenbylaw', S.officer.saw);
  on('second', S.officer.second);
  on('drivingset', S.trip && S.trip.set);
  on('waited', S.did.waited);
  on('step:' + (S.count && S.talk && S.talk.mode === 'count' ? S.count.step : 'none'), true);
  on('tells:' + (S.brenda ? S.brenda.kind : 'nothing'), true);
  on('thing:' + (S.danny ? S.danny.thing : 'none'), true);
  on('thingfrom:' + (S.danny && (heldBy(S, 'danny').find((h) => h.id === S.danny.hold) || {}).from), S.danny && S.danny.hold);
  on('told:tale', S.brenda && (heldBy(S, 'brenda').find((h) => h.id === S.brenda.hold) || {}).from);
  // the pane went in quietly, and it has got to her as a brick
  on('wronghow', S.brenda && B.how === 'coat' && ((heldBy(S, 'brenda').find((h) => h.id === S.brenda.hold) || { slots: { how: 'coat' } }).slots || {}).how !== 'coat');
  if (S.talk) {
    on('talk:' + S.talk.mode, true);
    on('with:' + S.talk.who, true);
    for (const k in S.talk.marks) on(k, S.talk.marks[k]);
    on('maybe', S.talk.maybe);
    on('job', S.talk.job);
    on('haslast', S.talk.last);
    for (const k of heard(X, S.talk.said)) on('said:' + k, true);
    on('fewwords', readBack(S.talk.said, X.D));
    on('law', S.talk.who === 'haigh' && (S.talk.mode === 'knock' || S.talk.mode === 'glass'));
  }
  on('at:' + F.at, true);
  for (const id in S.people) if (whereIs(X, id) === F.at) on('here:' + id, true);
  on('sheilain', whereIs(X, 'sheila') === 'mickeys');
  on('ladthere', isWed && whereIs(X, 'jason') === 'box');
  on('ladtime', isWed && S.min >= X.N.clock.dusk && S.min < X.N.day.ladUntil);
  if (who) {
    const P = S.people[who];
    on('liked', P.regard >= X.N.word.waitsFrom);
    on('sore', P.regard < 0);
    on('afraid', P.afraid);
    on('paid', P.paid);
    on('known', S.knows[who]);
    on('walking', P.put && P.put.walking);
    on('down', P.down);
    for (const k in P.did) on('i:' + k, P.did[k]);
    if (S.resolve[who]) {
      on('signs:' + S.resolve[who].signs, true);
      on('stage:' + S.resolve[who].stage, true);
      on('nameless', S.resolve[who].name !== 'keeps');
      const deed = S.events.find((e) => e.id === S.resolve[who].ev);
      on('deed:' + deed.kind, true); // what she means to tell of
      on('deed:self', deed.kind === 'blow' && deed.on === who); // and it was done to her
      on('kept', S.resolve[who].kept);
    }
    for (const t of S.told) if (t.a === who) on('told:' + t.b, true);
    for (const h of heldBy(S, who)) {
      on('k:' + h.kind, true);
      on('k:' + h.kind + ':' + h.how, true);
      // what of it his own eyes had: the glass going, an arm through it, or only a man walking away
      if (h.kind === 'window' && h.how === 'saw' && h.steps) on(h.steps.includes('broke') ? 'sawbreak' : h.steps.includes('reached') ? 'sawreach' : 'sawleave', true);
      if (h.from) on('from:' + h.from + ':' + h.kind, true);
      const ev = S.events.find((e) => e.id === h.ev);
      if (ev.on) on('k:' + h.kind + '>' + ev.on, true);
      if (h.kind === 'blow' && h.by === 'frank' && !h.shaken) on('k:hisblow', true);
      if (h.slots.of) on('k:' + h.kind + '=' + h.slots.of, true);
      if (h.slots.own) on('own:' + h.kind + '>' + ev.on, true); // in his own words, and not in the list's
      if (h.kind === 'blame' && ev.to) on('k:blame>' + ev.to, true); // to whose face he gave the name
      if (h.kind === 'begged' && ev.min >= X.N.clock.wake) on('k:begged:am', true);
      if (h.slots.hit) on('k:crash=' + h.slots.hit, h.kind === 'crash');
      if (h.from && h.by === 'frank' && !h.shaken && ['window', 'owned', 'sold'].includes(h.kind)) on('names:' + h.from, true);
      if (h.from && h.from !== 'haigh' && h.by === 'frank' && !h.shaken && ['window', 'owned'].includes(h.kind)) on('hadname', true); // had him from somebody already
      if (h.kind === 'window' || h.kind === 'owned') {
        const n = named(h, X.N);
        on('k:window', true);
        if (n === 'frank') on(h.how === 'guess' ? 'k:frank?' : 'k:frank', true);
        if (n === 'the firm') on('k:firm', true);
        if (n === 'a man') on('k:man', true);
        if (h.how === 'guess' && h.by === 'darren') on('k:darren?', true);
        if (h.how === 'guess' && h.by === null) on('k:either?', true);
        if (h.slots.took && h.slots.took !== 'nothing') on('k:gone', true);
        if (h.lost.length) on('k:blurred', true);
      }
    }
    if (T['k:frank']) for (const guess of ['k:frank?', 'k:darren?', 'k:either?']) delete T[guess]; // who knows no longer guesses
  }
  return T;
}
export function fits(cond, T) {
  if (!cond) return true;
  return cond.split(' ').every((c) => c.split('|').some((t) => (t[0] === '!' ? !T[t.slice(1)] : !!T[t])));
}

// ---------- the written line ----------
export function clockWords(min, D) {
  const P = D.words.phrases.clock, C = D.numbers.clock, five = P.step;
  const m = Math.round((min % C.minutesPerHour) / five), h = Math.floor(min / C.minutesPerHour) + (m >= P.toFrom ? 1 : 0);
  const hour = P.hours[h % C.twelve];
  return P.parts[m % P.parts.length].replace('#', hour);
}
export function sumWords(pence, D) {
  const P = D.words.phrases, pound = D.numbers.money.pound, l = Math.floor(pence / pound), p = pence % pound;
  const words = (n) => (n < P.numbers.length ? P.numbers[n] : String(n));
  if (!l) return words(p) + ' ' + P.pence;
  return words(l) + ' ' + (l === 1 ? P.pound : P.pounds) + (p ? ' ' + words(p) : '');
}
export const nameOf = (D, id) => (D.people[id] ? D.people[id].name : D.words.phrases.names[id] || '');
// Frank's own words as the second mouth has them: he for I, and no longer than a man remembers.
export function retold(words, D) {
  const R = D.words.phrases.retell;
  let w = words.trim();
  for (const o of R.opens) if (w.toLowerCase().startsWith(o)) w = w.slice(o.length);
  // it was said to Ron, and it is told to others: his name goes, and what was wanted of him is wanted of Ron
  w = w.replace(/,? (ron|boss)[.!]?$/i, '').replace(/\b(want|need|like) you to\b/i, '$1 Ron to');
  let after = false;
  const out = w.split(/\s+/).map((t) => {
    const bare = t.toLowerCase().replace(/[^a-z']/g, ''), tail = t.slice(t.toLowerCase().indexOf(bare) + bare.length), to = R.says[bare], verb = after && R.verbs[bare];
    after = bare === 'i' || (after && !verb && R.between.includes(bare));
    return verb ? verb + tail : to ? to + tail : t;
  });
  let kept = out.slice(0, D.numbers.talk.retoldWords).join(' ');
  if (out.length > D.numbers.talk.retoldWords) {
    const cut = Math.max(kept.lastIndexOf(','), kept.lastIndexOf('.'), kept.lastIndexOf(' and '));
    if (cut > 0) kept = kept.slice(0, cut);
  }
  kept = kept.replace(/[.,;:!? ]+$/, '').replace(/([^.][.?!] )([a-z])/g, (_, a, b) => a + b.toUpperCase());
  return kept.slice(0, 1).toUpperCase() + kept.slice(1);
}
// Which of the things listed in the words he has just named.
export function heard(X, words) {
  const s = plain(words || ''), H = X.D.words.phrases.hears;
  return Object.keys(H).filter((k) => k !== 'note' && H[k].some((w) => s.includes(' ' + w + ' ')));
}
// What he may have meant, as it is put back to him.
function dealt(X) {
  const M = X.S.talk && X.S.talk.maybe, P = X.D.words.phrases;
  if (!M) return '';
  return (P.deals[M.act + ':' + X.S.talk.who] || P.deals[M.act]).replace('{sum}', sumWords(M.pence || { glass: glassLeft(X.S, X.N), glasspart: Math.min(X.N.money.glassPart, glassLeft(X.S, X.N)) }[M.act] || 0, X.D)).replace('{who}', M.about ? nameOf(X.D, M.about) : '');
}
const firstOf = (words) => (words || '').split(/[.?!]/)[0].trim();
// His first sentence as the constable writes it down, a word at a time; nothing when it is too long to be written so.
export function readBack(words, D) {
  let w = firstOf(words);
  for (const o of D.words.phrases.readback) if (w.toLowerCase().startsWith(o)) { w = w.slice(o.length); break; }
  const each = w.replace(/[,;:"]/g, '').split(/\s+/).filter(Boolean);
  return each.length > 1 && each.length <= D.numbers.talk.readBackWords ? capital(each.join('... ')) : '';
}
const capital = (w) => w.slice(0, 1).toUpperCase() + w.slice(1);
// The marks in curly brackets a line may carry, filled from what the speaker holds.
export function filled(X, who, text) {
  if (!text.includes('{')) return text;
  const S = X.S, D = X.D, P = D.words.phrases, broke = siteAt(S, D, elsewhere(S, D) || usualPlace(D));
  const taleIsOwned = who === 'brenda' && S.brenda && S.brenda.kind === 'owned';
  const win = (taleIsOwned && best(S, who, 'owned')) || best(S, who, 'window', (h) => h.how !== 'guess') || best(S, who, 'owned') || best(S, who, 'window');
  // a line that names its source speaks of what was told; any other of the surest
  const pick = (kind) => (text.includes('{' + kind + 'src}') && best(S, who, kind, (h) => h.from)) || best(S, who, kind);
  const slots = win ? win.slots : {}, want = pick('want'), crash = pick('crash'), blow = pick('blow'), blame = pick('blame'), bribe = best(S, who, 'bribe');
  // the name he has just been given to his face, and the name that is going round, which need not be the same
  const claims = heldBy(S, who).filter((h) => h.kind === 'blame'), saidNow = claims.filter((h) => h.how === 'party').pop() || blame;
  const going = (who === 'brenda' && S.brenda && claims.find((h) => h.id === S.brenda.hold)) || claims.filter((h) => h.how !== 'party').pop() || blame;
  const src = (h) => (h && h.from ? (D.people[h.from] || { called: 'you' }).called : ''); // from Frank himself: he sold it
  const gist = (h) => (h && h.slots.words && h.slots.words !== 'gist' ? h.slots.words : S.want.own ? retold(S.want.words, D) : P.want[(h && h.slots.kind) || S.want.kind] || '');
  const map = {
    how: P.how[slots.how] || P.how.stone, yourhow: P.yourhow[slots.how] || P.yourhow.stone, took: P.took[slots.took] || thingSaid(D, slots.took) || P.took.nothing,
    when: slots.when === 'small hours' ? P.smallhours : slots.when ? P.about + ' ' + clockWords(slots.when, D) : P.smallhours,
    whenexact: slots.when && slots.when !== 'small hours' ? clockWords(slots.when, D) : P.smallhours,
    calledwhat: win ? P.man[named(win, X.N)] : P.man.nobody,
    want: gist(want).replace(/[.\s]+$/, ''), wantsrc: src(want), winsrc: src(win) || src(best(S, who, 'window', (h) => h.from)) || src(best(S, who, 'owned', (h) => h.from)), ownsrc: src(best(S, who, 'owned', (h) => h.from)), takensrc: src(best(S, who, 'taken')), bricksrc: src(best(S, who, 'brick')), talesrc: S.brenda ? src(heldBy(S, who).find((h) => h.id === S.brenda.hold)) : '', crashsrc: src(crash), blowsrc: src(blow), blamesrc: src(blame),
    hit: crash ? P.hit[crash.slots.hit] || P.hit.wall : '', blowhow: blow ? P.blow[blow.slots.how] : '', blowon: blow ? D.people[S.events.find((e) => e.id === blow.ev).on].name : '',
    threat: firstOf((heldBy(S, who).filter((h) => h.kind === 'threat' && h.slots.words).pop() || { slots: {} }).slots.words),
    deal: dealt(X), Deal: capital(dealt(X)),
    asked: S.talk && S.talk.about ? nameOf(D, S.talk.about) : '',
    of: saidNow ? nameOf(D, saidNow.slots.of) : '', ofgoing: going ? nameOf(D, going.slots.of) : '', offered: bribe ? (bribe.slots.sum === 'a lot' ? P.alot : sumWords(bribe.slots.sum, D)) : '',
    last: (S.talk && S.talk.last) || '', now: clockWords(S.min, D), purse: S.frank.pence ? sumWords(S.frank.pence, D) : P.none,
    short: sumWords(Math.max(0, X.N.money.rent - S.frank.pence), D), over: S.frank.pence > X.N.money.rent ? sumWords(S.frank.pence - X.N.money.rent, D) : P.none,
    glassgiven: sumWords(X.N.money.glass - glassLeft(S, X.N), D), glassleft: sumWords(glassLeft(S, X.N), D), paidnow: S.talk && S.talk.paid ? sumWords(S.talk.paid, D) : P.none,
    words: capital(S.want.words || ''), message: S.want.message || '', told: firstOf(S.things.toldConstable), slow: readBack(S.talk && S.talk.said, D), broke: broke.brokeAt ? clockWords(broke.brokeAt, D) : ''
  };
  const done = text.replace(/\{([A-Za-z]+)\}/g, (_, k) => {
    if (!map[k]) S.faults.push({ line: text, claims: 'nothing to put for ' + k, min: S.min });
    return map[k] === undefined ? '{' + k + '}' : map[k];
  });
  // a piece that opens a sentence takes a capital; one that comes after a pause inside it does not
  return done.replace(/(^|[^.][.?!] |(?:^|\s)\.\.\. )([a-z])/g, (_, a, b) => a + b.toUpperCase());
}
// Talk that is only talk is not counted as something that happened.
const SMALLTALK = ['feel', 'tail', 'tail.who', 'tail.when', 'tail.where', 'tail.why', 'tail.how', 'tail.what', 'tail.him', 'tail.her', 'tail.you', 'tail.yours', 'tail.me', 'tail.can', 'tail.guess', 'tail.meant', 'tail.told', 'tail.plan', 'string.open', 'stood.bye', 'set.open', 'setback.bye', 'joke', 'remark', 'comein', 'hush', 'goahead', 'goon', 'exclaim', 'unsure', 'nope', 'reassure', 'praise', 'doubt', 'low', 'bye', 'enough', 'again', 'other', 'small', 'thanks', 'nothing', 'no', 'wait', 'steady', 'quick', 'evening.page', 'evening.when', 'evening.open', 'evening.bye', 'fare.open', 'fare.yes', 'ride.open', 'ride.watch', 'ride.arrive', 'last.open', 'last.yes', 'count.open', 'count.bye', 'count.line', 'counter.open', 'counter.twenty', 'counter.bye', 'counter.leave', 'want.open', 'want.shift', 'want.shifting', 'debt.open', 'debt.news', 'evening.greets', 'evening.bus', 'idle.open'];
// Choose the line that fits best: every condition true, unsaid, the most particular first; the seed settles a tie.
export function choose(X, who, beat) {
  const T = tokens(X, who), list = X.D.words.lines[who].filter((l) => l.b === beat && fits(l.if, T));
  const fresh = list.filter((l) => (!X.S.said[l.id] || l.r) && !wrongPlace(X, who, l));
  let bestLine = null, score = 0;
  for (const l of fresh) {
    const s = (l.if ? l.if.split(' ').length : 0) + (l.p || 0) + (X.S.said[l.id] ? -1 - X.S.said[l.id] / X.N.clock.lastEnd : roll(X.S.seed, l.id, X.N)); // said before: the one longest ago
    if (!bestLine || s > score) {
      score = s;
      bestLine = l;
    }
  }
  if (!bestLine) bestLine = standsIn(X, who, beat, list);
  return { line: bestLine, T };
}
// Nobody has a line of his own that fits a window at this place: the row's stand-in for it, once, or nothing. What was
// written and could not be said is kept count of.
function standsIn(X, who, beat, list) {
  const S = X.S, place = elsewhere(S, X.D), row = place && rowAt(X.D, place);
  if (!place) return null;
  const id = place + '.' + who + '.' + beat, t = (row.lines || {})[who + ' ' + beat] || X.D.facts.breakins.lines[who + ' ' + beat] || (who === row.owner && X.D.facts.breakins.lines['owner ' + beat]);
  if (t && S.said[id] === undefined) return { id, b: beat, t };
  if (!list.some((l) => wrongPlace(X, who, l)) && !(who === row.owner && X.D.facts.breakins.owners.includes(beat.split('.')[0]) && X.D.words.lines[rowAt(X.D, usualPlace(X.D)).owner].some((l) => l.b === beat))) return null;
  S.unsaid = (S.unsaid || []).filter((u) => u !== who + ' ' + beat).concat(who + ' ' + beat);
  return null;
}
// The end of what somebody said, short enough to be said over again.
function lastOf(text, N) {
  const parts = text.split(/(?<=[.?!])\s+/).filter((p) => /[a-z]/i.test(p));
  let got = '';
  for (let i = parts.length - 1; i >= 0; i--) {
    const more = parts[i] + (got ? ' ' + got : '');
    if (got && more.split(' ').length > N.talk.lastWords) break;
    got = more;
  }
  return got && got.split(' ').length <= N.talk.lastAtMost ? got : null;
}
// Names Frank has heard, or seen, or said himself. What nobody has told him of is not on his list.
export function hearsOf(X, text) {
  const s = plain(text), M = X.D.words.phrases.mustHear;
  for (const k in M) if (M[k].some((w) => s.includes(' ' + w + ' '))) X.S.heardof[k] = true;
}
export function say(X, who, beat, o) {
  if (X.S.people[who].gone) return null; // he has left him
  const got = choose(X, who, beat);
  return got.line ? sayLine(X, who, got.line, got.T, beat, o) : null;
}
// One of all the lines of these beats, whether it has been said before or not: one nobody has heard yet, and else the one
// said longest ago. For what a person says when there is nothing particular to say.
export function sayOneOf(X, who, beats, o) {
  const T = tokens(X, who), S = X.S, last = S.talk && S.talk.lastLine;
  let got = null, most = 0;
  for (const l of X.D.words.lines[who]) {
    const at = beats.indexOf(l.b);
    if (at < 0 || !fits(l.if, T) || wrongPlace(X, who, l)) continue;
    const v = S.said[l.id] === undefined ? beats.length - at + roll(S.seed, l.id, X.N) + (l.p || 0) : l.id === last ? -1 - 1 : -S.said[l.id] / X.N.clock.lastEnd;
    if (!got || v > most) {
      most = v;
      got = l;
    }
  }
  return got ? sayLine(X, who, got, T, got.b, o) : null;
}
function sayLine(X, who, l, T, beat, o) {
  X.S.said[l.id] = Math.round(X.S.min);
  if (X.replying === who) X.replying = null;
  if (l.x) X.shuts = true;
  for (const c of (l.c || '').split(' ')) {
    if (c && !fits(c, T)) {
      X.S.faults.push({ line: l.id, claims: c, min: X.S.min });
      put(X, { do: 'fault', line: l.id, claims: c });
    }
  }
  const text = filled(X, who, l.t);
  put(X, { do: 'say', who, line: l.id, beat, text, aloud: (o && o.aloud) || 'talk' });
  hearsOf(X, text);
  if (X.S.talk && X.S.talk.who === who && !beat.endsWith('ask.what')) X.S.talk.last = lastOf(text, X.N);
  if (X.S.talk && X.S.talk.who === who) X.S.talk.lastLine = l.id;
  if (!beat.startsWith('tail.') && !SMALLTALK.some((w) => beat === w || beat.endsWith('.' + w) || beat.includes('ask.'))) moment(X, who + ' ' + beat + (l.if ? ' [' + l.if + ']' : ''));
  for (const n of l.n || []) {
    const [w, b] = n.split(':');
    if (w === who || whereIs(X, w) === X.S.frank.at || inOffice(X, w)) say(X, w, b);
  }
  return l;
}
// One of several beats: the first that has a line to give.
export function sayFirst(X, who, beats, o) {
  for (const b of beats) {
    const l = say(X, who, b, o);
    if (l) return l;
  }
  // he has been spoken to, and has said all he has on it: he still answers, and says he has told him only when he has
  if (X.replying === who && !beats.includes('again')) return (X.S.talk && X.S.talk.said && !X.S.talk.pressed && sayOneOf(X, who, X.D.words.reading.tails[shapeOf(X.S.talk.said, X.D.words.reading, who, X.S.talk.whom)], o)) || sayFirst(X, who, ['again', 'enough']);
  return null;
}
export const has = (X, who, beat) => !!choose(X, who, beat).line;
export const moment = (X, name) => {
  if (!X.S.moments.includes(name)) X.S.moments.push(name);
};
export const knowsOf = (X, who, kind, test) => holdsAny(X.S, who, kind, test);
