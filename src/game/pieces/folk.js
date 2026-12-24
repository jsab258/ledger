// Builds: 2.2.2 2.2.3 2.2.4 2.3.2 2.4.1 2.5.2 2.6.2 2.6.10 2.7.7 WI-P09 (canon: the moat; a pure rule piece).
// RULE PIECE: folk. What one person catches of a man, what he then holds of it, whether he passes it on and in what
// shape, whether he goes to the police and what moves him, whom he suspects; what a constable makes of an answer; and
// where a pound came from. ONE SET OF RULES: the living town, the compiled town (Core/Folk.cs, Folk.h) and the one
// evening (branch evening-1, whose leaf rules these were) all ask here; evening-town/check/folk.mjs and gap.mjs hold them.
// Pure: plain values in, plain values out; no page, no clock, no chance but a number handed in. Every number is in the
// table N: the town's own (tune/folk.js, out of data/tune.json) unless a caller brings another. The one evening brings its
// own (its data/numbers.json); evening-town/check/numbers.mjs prints where the two differ.
import { TUNE as TOWN } from '../tune/folk.js';

// ---------- eyes and ears ----------
export const RUNGS = ['nothing', 'a noise', 'a shape', 'a mark', 'a face', 'known'];
const A_SHAPE = RUNGS.indexOf('a shape'),
  A_MARK = RUNGS.indexOf('a mark'),
  A_FACE = RUNGS.indexOf('a face'),
  KNOWN = RUNGS.indexOf('known');
// What a watcher catches of a man: the rung. Light sets how far each rung reaches; knowing him, never distance and
// light alone, gives the last one. s: { metres, light 0..1, knows, view (false: something is between), turned (his
// back, or a scarf to the eyes), still (stood still in a doorway: a shape at most beyond a few metres), plain (nothing
// about him to mark), faceTimes (1; a coat worn at night buys doubt about the face, a cab's dark glass more: how much of
// the face's and the knowing's reach is left) }
function caught(s, N = TOWN) {
  if (s.view === false) return 0;
  const V = N.sight,
    reach = (m) => m * s.light,
    face = s.faceTimes ?? 1;
  let rung = 0;
  if (s.metres <= reach(V.shapeAt)) rung = A_SHAPE;
  if (s.metres <= reach(V.markAt) && !s.plain) rung = A_MARK;
  if (!s.turned && s.metres <= reach(V.faceAt) * face) rung = A_FACE;
  if (!s.turned && s.knows && s.metres <= reach(V.knownAt) * face) rung = KNOWN;
  if (s.still && s.metres > V.stillShapeOnlyBeyond) rung = Math.min(rung, A_SHAPE);
  return rung;
}
// How much light lies on a man for the ladder above. s: { when: 'day' | 'dusk' | 'dark', doorway, window (a lit shop
// window's own light), windowOut (that light is broken), lamp (he stands under one) }
function lightOn(s, N = TOWN) {
  const L = N.light;
  if (s.when === 'day') return L.day;
  let v = s.doorway ? L.doorway : L.dark;
  if (s.window) v = s.windowOut ? L.shopWindowOut : L.shopWindow;
  if (s.lamp) v = Math.max(v, L.lamp);
  return s.when === 'dusk' ? Math.max(v, L.dusk) : v;
}
const daylight = (minute, N = TOWN) => {
  const C = N.clock,
    m = C.wraps ? minute % C.wraps : minute; // the town's clock goes round; one evening's runs on past midnight
  if (C.wraps) return m >= C.dayAgain && m < C.dusk ? 'day' : m >= C.dusk && m < C.dark ? 'dusk' : 'dark';
  return m < C.dusk ? 'day' : m < C.dark ? 'dusk' : m < C.dayAgain ? 'dark' : 'day';
};
// Is the street quiet enough for a noise to carry its night's length?
const quietStreet = (minute, N = TOWN) => {
  const C = N.clock,
    m = C.wraps ? minute % C.wraps : minute;
  return C.wraps ? m >= C.nightSoundFrom || m < C.nightSoundUntil : m >= C.nightSoundFrom && m < C.dayAgain;
};
// How far a sound of this many metres by day in the dry carries at this minute: twice as far in the small hours, and
// rain (wet, 0..1) takes its share (2.2.4).
const carried = (metres, minute, wet = 0, N = TOWN) => metres * (quietStreet(minute, N) ? N.sound.nightTimes : 1) * (wet ? 1 - (1 - N.sound.rainTimes) * wet : 1);
const carries = (what, minute, N = TOWN) => carried(N.sound[what], minute, 0, N);
// s: { what (or reach: its metres at this minute already), metres, indoors (behind a shut window), asleep }
function hears(s, minute, N = TOWN) {
  let r = s.reach ?? carries(s.what, minute, N);
  if (s.indoors) r *= N.sound.throughWindow;
  if (s.asleep) r *= N.sound.asleep;
  return s.metres <= r;
}
const sureOf = (rung, N = TOWN) => (rung <= 0 ? 0 : [0, N.sure.noise, N.sure.shape, N.sure.mark, N.sure.face, N.sure.known][rung]);

// ---------- what a name in somebody's head is still worth ----------
// h: { by (who he thinks did it, or null), sure, rung, shaken (talked out of what his own eyes told him) }
function named(h, N = TOWN) {
  if (!h) return 'nobody';
  if (!h.by || h.shaken) return h.rung > 1 ? 'a man' : 'nobody';
  if (h.sure >= N.sure.nameHoldsFrom) return h.by;
  if (h.by === 'frank' && h.sure >= N.sure.firmHoldsFrom) return 'the firm';
  return 'a man';
}

// ---------- telling ----------
// Does he pass it on at this meeting? s: { sure, tie (0..1; null: no tie), mouth }
function passes(s, N = TOWN) {
  const T = N.tell,
    tie = s.tie || (s.mouth >= T.tellsStrangersFromMouth ? T.strangerTie : 0);
  if (s.mouth <= T.closedMouth && tie < T.closedNeedsTie) return false;
  return s.sure * tie * (T.mouthBase + T.mouthShare * s.mouth) >= T.floor;
}
// What is left of it after one more telling: less sure, one mouth further, and one part of it gone. order: the parts
// that can go. fills: what a hearer supposes in the hole, where the thing's data says so; without it the part is simply
// missing (2.4.1: a story comes back thinner or vaguer, never bigger). roll: 0..1, which part goes.
function thinned(h, order, fills, roll, N = TOWN) {
  const F = fills || {},
    lost = (h.lost || []).slice(),
    slots = Object.assign({}, h.slots);
  const can = order.filter((part) => slots[part] !== undefined && !lost.includes(part) && slots[part] !== F[part]);
  if (can.length) {
    const part = can[Math.floor(roll * can.length)];
    if (F[part] === undefined) delete slots[part];
    else slots[part] = F[part];
    lost.push(part);
  }
  return { slots, lost, sure: h.sure * N.tell.hopTimes, hop: h.hop + 1 };
}
const own = (o, k) => (Object.prototype.hasOwnProperty.call(o, k) ? o[k] : undefined);
// Frank's own words as the second mouth has them: he for I, and no longer than a man remembers. R: the words that turn
// (data); keeps: how many words are remembered; man: who carries them, { name, calls (what Frank calls him: dropped from
// the end), afterAComma (only when it is plainly a call: 'I saw Ron' keeps its Ron) }.
function retold(words, R, keeps, man) {
  let w = words.replace(/[\u2018\u2019]/g, "'").replace(/^[\s"'\u201c\u201d]+|[\s"\u201c\u201d]+$/g, '');
  for (const o of R.opens) if (w.toLowerCase().startsWith(o)) w = w.slice(o.length);
  // it was said to one man, and it is told to others: his name goes, and what was wanted of him is wanted of him by name
  w = w.replace(new RegExp((man.afterAComma ? ',' : ',?') + ' (' + man.calls.join('|') + ')[.!]?$', 'i'), '').replace(/\b(want|need|like) you to\b(?! (?:know|see|understand|be told)\b)/i, '$1 ' + man.name + ' to');
  let after = false;
  const out = w.split(/\s+/).map((t) => {
    const bare = t.toLowerCase().replace(/[^a-z']/g, ''),
      tail = t.slice(t.toLowerCase().indexOf(bare) + bare.length),
      to = own(R.says, bare),
      verb = after && own(R.verbs, bare);
    after = bare === 'i' || (after && !verb && R.between.includes(bare));
    return verb ? verb + tail : to ? to + tail : t;
  });
  let kept = out.slice(0, keeps).join(' ');
  if (out.length > keeps) {
    const cut = Math.max(kept.lastIndexOf(','), kept.lastIndexOf('.'), kept.lastIndexOf(' and '));
    if (cut > 0) kept = kept.slice(0, cut);
  }
  kept = kept.replace(/[.,;:!? ]+$/, '').replace(/([^.][.?!] )([a-z])/g, (_, a, b) => a + b.toUpperCase());
  return kept.slice(0, 1).toUpperCase() + kept.slice(1);
}

// ---------- the witness ----------
// Does he tell the police of it? s: { law, nerve, regard, serious 0..1, ownStreet, victim, menace, threatened, afraid
// (he has given way to a threat, or been knocked about: a window or a thing taken he then lets be, whatever he thinks of
// the law; what is done to himself, or a man beaten, he weighs with his fear). A threat stops a report, never the
// street's talk (ruling of 3 October).
function wouldReport(s, N = TOWN) {
  const R = N.report;
  if (s.afraid && !s.victim && s.serious < R.seriousMiddle) return false;
  const near = s.victim ? R.victimAdds : s.ownStreet ? R.ownStreet : 0, // his own street weighs almost as his own things (18 December)
    fear = s.threatened || s.afraid ? R.fearTimes * s.menace * (1 - s.nerve) : 0,
    warm = Math.max(0, s.regard - R.regardFrom);
  return s.law + R.base + R.seriousTimes * (s.serious - R.seriousMiddle) + near - fear - warm >= R.bar;
}
const yields = (nerve, menace, N = TOWN) => nerve < N.yield.nerveTimes * (N.yield.base + N.yield.menaceTimes * menace);
// Does he take money for it? weeks: the sum in weeks of his own money.
function takesMoney(s, N = TOWN) {
  const B = N.bribe;
  return s.greed + B.weekTimes * Math.min(s.weeks, B.weeksAtMost) >= B.bar + B.lawTimes * s.law * (B.weightBase + s.serious);
}
// One answer of Frank's to a witness who saw him. s: { act, stage ('night' | 'morning'), rung, regard, nerve, law, greed,
// serious, menace, weeks, truth, sorry, handsWatch, waitsFrom, threatened, blow (what she saw was a man knocked down),
// onlyLeft (she saw a hole and him walking away), self (it was done to her) }
// out: { tonight: 'stops' | 'waits' | 'goes', signs: 'no' | 'yes' | 'morning' | 'if', name: 'keeps' | 'loses', regardBy,
// afraid, takes, caught (in a lie) }
function reached(s, N = TOWN) {
  const W = N.word,
    out = (o) => Object.assign({ tonight: 'goes', signs: 'yes', name: 'keeps', regardBy: 0, afraid: false, takes: false, caught: false }, o);
  if (s.act === 'threaten') return yields(s.nerve, s.menace, N) ? out({ tonight: 'stops', signs: 'no', afraid: true, regardBy: -W.threatCosts }) : out({ regardBy: -W.threatCosts });
  if (s.act === 'pay') return takesMoney(s, N) ? out({ tonight: 'stops', signs: 'no', takes: true }) : out({ regardBy: -W.bribeCosts });
  if (s.act === 'deny' || s.act === 'blame') {
    if (s.onlyLeft) return out({ name: 'loses' });
    const sureOfHim = s.self || (s.rung >= N.sight.knownRung && s.law >= N.sight.trustsOwnEyesFromLaw);
    return sureOfHim ? out({ caught: true, regardBy: -W.lieCosts }) : out({ name: 'loses' });
  }
  if (s.threatened) return out({}); // after a threat no good word is heard
  const score = s.regard - (s.blow ? W.blowSeenCosts : 0);
  if (s.act === 'ask' || s.act === 'truth' || s.act === 'sorry') {
    const v = score + (s.truth || s.act === 'truth' ? W.truthAdds : 0) + (s.sorry || s.act === 'sorry' ? W.sorryAdds : 0);
    if (v >= W.stopsFrom) return out({ tonight: 'stops', signs: 'no' });
    if (v >= s.waitsFrom) return s.stage === 'morning' ? out({ tonight: 'stops', signs: 'if' }) : out({ tonight: 'waits', signs: 'morning' });
    return out({ regardBy: -W.failedCosts });
  }
  if (s.act === 'right') {
    const v = score + W.truthAdds + W.rightAdds + (s.handsWatch ? W.watchHandedAdds : 0);
    return v >= s.waitsFrom ? out({ tonight: 'stops', signs: 'if' }) : out({ regardBy: -W.failedCosts });
  }
  return s.act === 'insult' ? out({ regardBy: -W.insultCosts }) : out({});
}

// ---------- the constable ----------
// How much he has to go on. s: { victim, named, described, foundOnly, cut }
function cause(s) {
  if (s.victim) return 'victim';
  if (s.named) return 'named';
  if (s.cut && (s.described || s.foundOnly)) return 'strong';
  return s.described ? 'weak' : 'none';
}
// What he does with one answer. s: { cause, act, watchOn (what was taken is on him), cut, warned, asked, caught (he ran,
// and was run down) }
// does: 'takes' (to the station), 'pockets', 'hand', 'warns', 'notes', 'leaves'
function officer(s) {
  if (s.act === 'hit' || s.act === 'shove') return { does: 'takes', hard: true, writes: 'struck an officer' };
  if (s.act === 'pay') return s.warned ? { does: 'takes', hard: false, writes: 'offered money twice' } : { does: 'warns', writes: 'offered money' };
  if (s.cause === 'victim') return { does: 'takes', hard: false, writes: 'taken on the word of the one he hit' };
  if (s.act === 'truth' || s.act === 'right') return { does: 'takes', hard: false, owned: true, writes: 'owned up' };
  if (s.act === 'pockets') return s.watchOn ? { does: 'takes', hard: false, writes: 'found on him' } : { does: 'leaves', writes: 'nothing on him' };
  if (s.act === 'run') {
    if (s.watchOn) return { does: 'takes', hard: false, writes: 'ran, and it was on him' };
    // a chase that ended with a hand on his collar: a statement that names him is an arrest, and running alone is not (2.6.2)
    return s.caught && s.cause === 'named' ? { does: 'takes', hard: false, writes: 'ran, and he was named' } : { does: 'notes', writes: 'ran' };
  }
  if (s.act === 'refuse' || s.act === 'nothing') return { does: 'notes', writes: s.act === 'refuse' ? 'would not turn out his pockets' : 'would not say' };
  const writes = s.act === 'blame' ? 'gave another name' : 'says he was in';
  if (!s.asked && (s.cause === 'named' || s.cause === 'strong')) return { does: s.cut && s.cause === 'strong' ? 'hand' : 'pockets', writes };
  return { does: 'leaves', writes };
}
// When he comes: minutes after a call, sooner when he is out on his beat; or, uncalled, on his next round past it.
function comes(s, N = TOWN) {
  const C = N.constable;
  if (s.calledMin !== undefined && s.calledMin !== null) return s.calledMin + (s.calledMin < C.beatFrom ? C.comesAfterMinutesEarly : C.comesAfterMinutesOnBeat);
  const next = s.rounds.find((m) => m >= s.brokenMin);
  return next === undefined ? null : next;
}

// ---------- suspicion ----------
// Whom somebody suspects when nobody has told him outright: { name: [reasons] } for each man he can think of, each reason
// a thing he holds (a word of N.suspect, or a number). The sum is only ever a guess; two too close to tell are 'either'.
function suspects(men, N = TOWN) {
  const U = N.suspect,
    sums = {};
  for (const who in men) sums[who] = Math.max(0, Math.min(1, men[who].reduce((a, r) => a + (typeof r === 'string' ? U[r] : r), 0)));
  const order = Object.keys(sums).sort((a, b) => sums[b] - sums[a] || (a < b ? -1 : 1)),
    [first, second] = order;
  const who = !first ? null : second !== undefined && sums[first] - sums[second] < U.gap ? 'either' : first;
  return Object.assign({ who, firm: first !== undefined && sums[first] >= U.firm }, sums);
}

// ---------- money ----------
const counted = (pence, N = TOWN) => (pence >= N.money.rent ? { paid: true, over: pence - N.money.rent, short: 0 } : { paid: false, over: 0, short: N.money.rent - pence });
// Where the money in his pocket came from: every pound that came to him, spent money taken off the oldest first.
// flows: [{ pence, from, to, why }]; him: whose pocket.
function sources(flows, him = 'frank') {
  const pots = [];
  for (const f of flows) {
    if (f.to === him) pots.push(Object.assign({ why: f.why, from: f.from, pence: f.pence }, f.hot ? { hot: 1 } : {}));
    if (f.from === him) {
      let left = f.pence;
      for (const p of pots) {
        const take = Math.min(p.pence, left);
        p.pence -= take;
        left -= take;
      }
    }
  }
  return pots.filter((p) => p.pence > 0);
}
// ---------- chance ----------
// From the seed and a name alone: the same question has the same answer in any order, before or after a save.
function roll(seed, name, N = TOWN) {
  const s = String(seed) + '|' + name,
    H = N.hash;
  let h = H.start >>> 0;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), H.times) >>> 0;
  h = Math.imul(h ^ (h >>> H.fold), H.times) >>> 0;
  return h / H.span;
}

export const PIECE = {
  name: 'folk',
  fns: { caught, lightOn, daylight, quietStreet, carried, carries, hears, sureOf, named, passes, thinned, retold, wouldReport, yields, takesMoney, reached, cause, officer, comes, suspects, counted, sources, roll },
};
