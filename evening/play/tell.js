// The stand-in's own eyes: turns what the rules tell a picture into plain sentences, and leaves out what Frank could
// not see or hear from where he is. A picture has no use for this file.
import { whereIs, awake, sumWords } from '../rules/stage.js';
import { open } from '../rules/senses.js';
import { daylight, reading } from '../rules/clock.js';
const X_OF = (S, D) => ({ S, D, N: D.numbers, out: [] });
const two = (n) => String(n).padStart(2, '0');
// Three dots in a written line are a pause for the voice. Nobody reads dots off the screen: after a finished sentence the
// next one stands on a line of its own, and in the middle of one a comma does.
export const paused = (text) => text.split(/\s*\.\.\.\s*/).filter((x) => x).reduce((a, b) => (!a ? b : /[.?!]$|['\u2019"]$/.test(a) ? a + '\n' + b : /[,;:]$/.test(a) ? a + ' ' + b : a + ', ' + b), '');
export const clockText = (min, D) => {
  const r = reading(min, D.numbers);
  return r.day + ' ' + two(r.hour) + '.' + two(r.minute);
};
// What he has, and what is still missing of the rent.
export function purseText(S, D, G) {
  const N = D.numbers.money, p = S.frank.pence, key = S.did.rentpaid ? 'paid' : p < N.rent ? 'short' : p > N.rent ? 'enough' : 'exact';
  return G.money[key].replace('{have}', p ? sumWords(p, D) : D.words.phrases.none).replace('{short}', sumWords(Math.max(0, N.rent - p), D)).replace('{over}', sumWords(Math.max(0, p - N.rent), D));
}
// The first thing on the page: where he is, whichever way the evening begins.
export function opening(S, D, G) {
  const at = G.openings[S.opening] || G.intro + ' ' + G.places.mickeys.day;
  return [{ kind: 'head', text: clockText(S.min, D) }, { kind: 'see', text: at }, { kind: 'see', text: purseText(S, D, G) }];
}
export function sees(S, D, who) {
  if (S.frank.asleep || !D.street.places[S.frank.at] || D.street.places[S.frank.at].away) return false;
  const there = whereIs(X_OF(S, D), who), P = S.people[who];
  if (there === 'the beat') return S.frank.at !== 'lane' && S.frank.at !== 'quay';
  if (there === 'road') return true;
  if (!D.street.places[there] || D.street.places[there].away) return false;
  return S.frank.at === 'mickeys' || P.put !== null || open(S.frank.at, there, D.street);
}
export function placeText(S, D, G) {
  const at = S.frank.at, p = G.places[at];
  if (!p) return '';
  const light = daylight(S.min, D.numbers), T = S.things, N = D.numbers, late = S.min >= N.day.peartBed && S.min < N.clock.dayAgain;
  let t = p[light];
  if (at === 'ritas') {
    const gone = T.watch !== 'window' || S.did.watchin;
    if (light !== 'day' || S.min < N.clock.thursdayFrom) t = T.window === 'whole' ? p[light] : T.lamp === 'out' ? p.dim : gone ? p.gone : p.broken;
    else t = T.window !== 'whole' ? p.boards : gone ? p.away : S.min > N.clock.thursdayFrom ? p.whole : p.day;
  }
  if (at === 'mickeys' && light !== 'day' && whereIs(X_OF(S, D), 'ron') !== 'rank') t = p.bare;
  if (at === 'pearts' && light === 'dark' && late) t = p.late;
  const here = [];
  if (D.street.places[at] && !D.street.places[at].away) for (const who in G.here) if (D.people[who] && whereIs(X_OF(S, D), who) === at && !S.people[who].down && !(who === 'rita' && at === 'ritas' && S.min < N.clock.thursdayFrom && S.min > N.day.ritaBack)) here.push(G.here[who + '@' + at] || G.here[who]);
  if (at === 'mickeys' && whereIs(X_OF(S, D), 'ron') === 'rank' && light === 'day') here.push('Ron is out on the rank.');
  return [t].concat(here).join(' ');
}
// One step's worth. before: the state it started from.
export function narrate(before, S, out, D, G, mem) {
  const M = mem || { shown: before.min };
  if (M.shown === undefined) M.shown = -1;
  let now = before.min;
  const lines = [], add = (kind, text, who, how) => {
    if (!text) return;
    // the hour is said again whenever some of it has gone by
    if (kind !== 'head' && now - M.shown >= D.numbers.clock.half + 1) lines.push({ kind: 'head', text: clockText(now, D), who: null, how: null });
    if (kind === 'head' || now - M.shown >= D.numbers.clock.half + 1) M.shown = now;
    lines.push({ kind, text, who: who || null, how: how || null });
  };
  const lineOf = {};
  for (const w in D.words.lines) for (const l of D.words.lines[w]) lineOf[l.id] = l;
  // the same look round again: nothing in it has moved
  const LOOKS = ['is at the window', 'is not at the window', 'is at the phone box', 'is at Mickey\'s door'], looked = out.filter((o) => o.do === 'person' && LOOKS.includes(o.what)).map((o) => o.who + o.what + S.frank.at).join();
  const sameLook = !!looked && looked === M.look && looked.split(',').length > 1;
  if (looked) M.look = looked;
  if (out.some((o) => o.do === 'person' && !LOOKS.includes(o.what))) M.look = null;
  let still = false;
  let asleep = before.frank.asleep || before.frank.at === 'station', skipping = null;
  for (const o of out) {
    if (o.do === 'clock' && o.min) now = o.min;
    if (o.do === 'skip') {
      add('see', G.skip[o.why]);
      asleep = true;
      skipping = o.why;
    }
    if (o.do === 'say') {
      if (o.who === 'frank') add('me', o.text);
      else {
        asleep = false;
        add('say', paused(o.text), o.who === 'jason' && !S.did.ladnamed && !S.heardof.jason ? 'The lad' : D.people[o.who].name, (lineOf[o.line] || {}).d);
      }
    }
    if (o.do === 'sound' && (!asleep || o.what === 'a knock at Mickey\'s door')) {
      if (o.what === 'a knock at Mickey\'s door' && S.frank.at !== 'mickeys') continue;
      if (o.what === 'glassStone' && S.frank.at !== 'ritas') continue;
      add('see', G.sound[o.what]);
    }
    if (o.do === 'finds') add('see', G.finds[o.what]);
    if (o.do === 'does') {
      add('see', '(' + o.text.replace(/^[(*[]|[)*\]]$/g, '') + ')');
      if (!o.held) add('see', o.to ? (G.waits[before.talk && before.talk.mode] || G.waits.any).replace('{name}', D.people[o.to].name) : G.waits.none);
    }
    if (o.do === 'thing' && !asleep && !(o.thing === 'watch' && o.is === 'office' && before.talk && before.talk.mode === 'count')) add('see', G.thing[o.thing + '=' + o.is]);
    if (o.do === 'nothing') add('see', o.on === 'car' ? G.nokeys : G.nothing[o.act + '.' + o.on] || G.nothing[o.act] || G.nothing.any);
    if (o.do === 'person' && !asleep) {
      if (sameLook && LOOKS.includes(o.what)) {
        if (!still) add('see', G.still);
        still = true;
        continue;
      }
      if (o.what === 'talks to') {
        if (sees(S, D, o.who)) add('see', G.talks.replace('{a}', D.people[o.who].name).replace('{b}', D.people[o.to].name));
        continue;
      }
      const dark = o.lit === false ? '|dark' : '';
      // windows come and go all evening: said only to a man who stands where he would be watching them
      if ((o.what === 'takes a place at the window' || o.what === 'leaves the window') && (S.did.broke || !['ritas', 'lane', 'box'].includes(S.frank.at) || daylight(now, D.numbers) === 'day')) continue;
      if (sees(S, D, o.who) || o.what.startsWith('goes down') || o.what === 'takes him to the station' || o.what === 'goes for her bus' || (o.what === 'rides off up the lane' && ['ritas', 'box', 'lane', 'rank', 'pearts', 'adas'].includes(S.frank.at))) {
        const hurt = o.what === 'is near enough to hear' ? (G.hears[o.who] === o.at ? '' : '|away') : o.what === 'puts the telephone down' && o.at !== 'home' ? '|' + o.at : o.at === 'box' ? '|box' : S.people[o.who].did.struck ? '|hurt' : S.frank.at !== 'ritas' && o.what === 'comes to the window' ? '|far' : o.what === 'stands at the broken glass' && S.things.brokeAt > D.numbers.day.ritaBack ? '|down' : '', key = [hurt && o.who + '|' + o.what + hurt, dark && o.who + '|' + o.what + dark, o.who + '|' + o.what].find((k) => G.person[k] !== undefined), t = G.person[key];
        // the same thing seen again is not told again in the same words
        M.seen = M.seen || {};
        M.seen[key] = (M.seen[key] || 0) + 1;
        add('see', Array.isArray(t) ? t[Math.min(M.seen[key] + (S.people[o.who].did.met ? 1 : 0), t.length) - 1] : t);
      }
    }
    if (o.do === 'frank' && skipping) asleep = false;
  }
  if (skipping && !S.frank.asleep && S.min >= D.numbers.clock.dayAgain && !S.talk) {
    if (S.min >= D.numbers.clock.wake) {
      if (M.shown !== now) add('head', clockText(S.min, D));
      add('see', G.wake[skipping === 'sleepout' ? 'sleep' : skipping]);
      if (skipping === 'sleep' || skipping === 'station') add('see', S.things.window === 'whole' ? G.morning.whole : S.min < D.numbers.clock.nine ? G.morning.boards : '');
    }
  } else if (skipping === 'station' && !S.frank.asleep && !S.talk) {
    // he owned up, and they have let him go the same night
    add('see', G.released);
    add('see', placeText(S, D, G));
  } else if (S.frank.at !== before.frank.at && !S.talk && S.frank.at !== 'way') {
    add('see', placeText(S, D, G));
  }
  // whoever can be caught up is seen to be out there, and he is told so once
  M.out = M.out || {};
  const near = (out.filter((o) => o.do === 'choices').pop() || { hands: [] }).hands;
  for (const who in G.walking) {
    const can = near.some((h) => (h.act === 'catch' || h.act === 'drive') && h.on === who);
    if (out.some((o) => o.do === 'person' && o.who === who && /^(comes out|goes next door|gets on his bike|goes off|stops outside)/.test(o.what)) && lines.length) M.out[who] = true;
    if (can && !M.out[who]) { M.out[who] = true; add('see', G.walking[who]); }
    if (!can) M.out[who] = false;
  }
  // he always knows what he has got, and what is missing
  if (S.frank.pence !== before.frank.pence && !S.over && !(S.talk && S.talk.mode === 'count')) add('see', purseText(S, D, G));
  return lines;
}
// The Ledger as a page of lines: struck ones stay, and what was learnt stands under them.
export function ledgerText(S, D) {
  const L = D.words.ledger.lines, name = (v) => (D.people[v] ? D.people[v].called : v === 'stranger' ? 'a man off the boats' : v);
  const pounds = (p) => (p % D.numbers.money.pound ? '£' + (p / D.numbers.money.pound).toFixed(2) : '£' + p / D.numbers.money.pound);
  // what was learnt afterwards stands straight under the line it belongs to
  const top = S.ledger.filter((l) => !l.under || !S.ledger.some((p) => p.key === l.under)), order = top.flatMap((l) => [l].concat(S.ledger.filter((c) => c.under === l.key)));
  return order.map((l) => ({ page: l.page, key: l.key, time: clockText(l.min, D), ink: l.ink, struck: !!l.struck, under: l.under, text: (L[l.line] || l.line).replace(/\{([a-z]+)\}/g, (_, k) => (k === 'short' ? pounds(l.fill[k]) : k === 'hit' ? D.words.phrases.hit[l.fill[k]] || l.fill[k] : l.fill[k] === undefined || l.fill[k] === null ? '' : name(l.fill[k]))).replace(/(^|[.] )([a-z])/g, (_, a, c) => a + c.toUpperCase()) }));
}
// Time has gone by and nothing came of it: the hour, and what an hour like that looks like from where he is.
export function quiet(was, S, D, G, mem) {
  const lines = [{ kind: 'head', text: clockText(S.min, D), who: null, how: null }], half = D.numbers.clock.half;
  if (S.min - was < half / 2 || S.frank.asleep) return lines;
  const light = daylight(S.min, D.numbers) === 'day' ? 'day' : S.min >= D.numbers.day.adaBed && S.min < D.numbers.clock.dayAgain ? 'late' : 'night';
  const L = G.quiet[(S.frank.at === 'mickeys' ? 'in ' : (D.street.places[S.frank.at] || {}).away ? 'away ' : 'out ') + light];
  lines.push({ kind: 'see', text: L[(mem.quiet = (mem.quiet || 0) + 1) % L.length], who: null, how: null });
  return lines;
}
// After the end, for whoever wants to check it: how each thing went round, from the eyes it began with.
export function chainsText(S, D, chain) {
  const P = (w) => (D.people[w] ? D.people[w].name : w), out = [];
  const K = { window: 'the window', blow: 'who was knocked down', owned: 'that he owned up', want: 'what he said he wants', crash: 'the crash', blame: 'the name he gave', taken: 'the station', sold: 'the watch, sold', message: 'his message', threat: 'a threat', bribe: 'money offered', tea: 'the tea', wire: 'the telephone wire', debt: 'Darren\'s debt', stoodup: 'that he never came', help: 'a hand lent', twenty: 'the twenty' };
  const how = { saw: 'saw it', heard: 'heard it', found: 'came on it', party: 'was there', told: 'was told', guess: 'worked it out' };
  for (const who in S.holds) for (const h of S.holds[who]) {
    if (!K[h.kind] || (h.how !== 'told' && h.how !== 'guess')) continue;
    const c = chain(S, who, h.id);
    out.push({ min: h.min, text: clockText(h.min, D) + '  ' + P(who) + ' has ' + K[h.kind] + (h.lost.length ? ', not quite right' : '') + ': ' + c.steps.map((s) => P(s.who) + ' ' + how[s.how] + (s.how === 'told' ? ' by ' + P(s.from) : '')).join('; ') + '.' });
  }
  return out.sort((a, b) => a.min - b.min).map((x) => x.text);
}
