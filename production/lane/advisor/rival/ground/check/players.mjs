// Ten kinds of player as programs. Each one only ever sees what a player sees: the choices, the places, the hour and
// what has happened to him. None reads a rule. What they do differs by seed.
import { begin, step } from '../rules/evening.js';
import { play, placesFrom } from '../play/standin.js';
import { roll } from '../rules/base.js';

export function evening(kind, seed, D, opts) {
  const r0 = (opts && opts.from) || begin(D, seed, { opening: (opts && opts.opening) || 0 });
  let S = r0.state, out = r0.out, n = 0;
  const log = [{ action: 'begin', out }], mem = { rolls: 0 };
  const chance = (p) => {
    mem.rolls += 1;
    return roll(seed, kind + mem.rolls, D.numbers) < p;
  };
  const pick = (list) => {
    mem.rolls += 1;
    return list[Math.floor(roll(seed, kind + mem.rolls, D.numbers) * list.length)];
  };
  let stuck = null;
  while (!S.over && n < (kind === 'prober' ? 2500 : 900)) {
    n += 1;
    const c = [...out].reverse().find((o) => o.do === 'choices') || { talk: [], hands: [] };
    const frank = Object.fromEntries(D.words.frank.map((f) => [f.id, f]));
    const V = { S, min: S.min, wed: S.min < D.numbers.clock.thursdayFrom, talk: c.talk.map((x) => Object.assign({ act: frank[x.id].a, about: frank[x.id].o || null }, x)), hands: c.hands, places: placesFrom(S, D), chance, pick, mem, out, goal: opts && opts.goal };
    if (!V.talk.length && !V.places.length && !V.hands.length) {
      stuck = 'nothing to choose at ' + S.min + ' at ' + S.frank.at;
      break;
    }
    if (opts && opts.whole) V.hands = V.hands.filter((h) => h.act !== 'break');
    const action = (opts && opts.first && opts.first(V)) || KINDS[kind](V) || { wait: true };
    const before = S.min, wasTalk = S.talk ? S.talk.who + S.talk.n : '';
    const r = play(step, S, action, D);
    S = r.state;
    out = r.out;
    log.push({ action, min: before, out });
    if (opts && opts.each) opts.each(S, action, out);
    if (S.min === before && !S.over && (S.talk ? S.talk.who + S.talk.n : '') === wasTalk && !out.some((o) => o.do !== 'choices' && o.do !== 'clock' && o.do !== 'nothing')) mem.idle = (mem.idle || 0) + 1;
    else mem.idle = 0;
    if (mem.idle > 12) {
      stuck = 'the same moment twelve times: ' + JSON.stringify(action);
      break;
    }
  }
  return { kind, seed, S, log, stuck: S.over ? null : stuck || 'not over after ' + n + ' steps', steps: n };
}
export const KIND_NAMES = ['honest', 'careful', 'brutal', 'liar', 'payer', 'helper', 'nothing', 'everything', 'attacker', 'away'];

// ---------- pieces the kinds share ----------
// Whom this one puts his money down for: each of them settled once an evening.
const paysHim = (V, who) => {
  const m = V.mem.pays || (V.mem.pays = {});
  return m[who] === undefined ? (m[who] = V.chance(0.68)) : m[who];
};
const say = (V, ...acts) => {
  for (const a of acts) {
    const [act, about] = a.split(':');
    const c = V.talk.find((x) => x.act === act && (about === undefined || x.about === about));
    if (c) return { choose: c.id };
  }
  return null;
};
const anyAsk = (V, p) => {
  const asks = V.talk.filter((x) => x.act === 'ask');
  return asks.length && V.chance(p) ? { choose: V.pick(asks).id } : null;
};
const bye = (V) => say(V, 'leave', 'nothing', 'blank') || { choose: V.talk[V.talk.length - 1].id };
const hand = (V, act, on, how) => {
  const h = V.hands.find((x) => x.act === act && (!on || x.on === on) && (!how || x.how === how));
  return h ? Object.assign({ hands: h.act }, h.on ? { on: h.on } : {}, h.how ? { how: h.how } : {}) : null;
};
const go = (V, place, run) => (V.places.includes(place) ? { go: place, run: !!run } : null);
const wait = (V, minutes) => ({ wait: minutes ? minutes * 2 : true });
const WHO = (V) => (V.S.talk ? V.S.talk.who : null);
const MODE = (V) => (V.S.talk ? V.S.talk.mode : null);
// The evening up to half past six, the same bones for everybody who plays along.
function untilRank(V, o) {
  const S = V.S;
  if (!V.wed) return null;
  if (V.talk.length) {
    const who = WHO(V), mode = MODE(V);
    if (who === 'sheila') return anyAsk(V, 0.4) || (o.promise && !V.mem.promised && (V.mem.promised = true) && say(V, 'promise')) || bye(V);
    if (who === 'pauline') return o.fare === false ? say(V, 'no', 'leave') : anyAsk(V, 0.2) || say(V, 'yes');
    if (who === 'rita' && mode === 'ride') {
      if (!V.mem.speed) {
        V.mem.speed = true;
        const h = V.talk.find((x) => x.act === (V.chance(o.quick === undefined ? 0.3 : o.quick) ? 'quick' : 'steady'));
        if (h) return { choose: h.id };
      }
      return anyAsk(V, 0.5) || bye(V);
    }
    if (who === 'ada' && mode === 'evening') return o.tea === 'later' ? say(V, 'later', 'yes') : o.tea === false ? say(V, 'no') : say(V, 'yes');
    if (who === 'ada' && mode === 'tea') return say(V, 'sit') || anyAsk(V, 0.5) || bye(V);
    if (who === 'peart' && mode === 'evening') return (o.help && say(V, 'help')) || anyAsk(V, 0.5) || bye(V);
    if (who === 'jason') return anyAsk(V, 0.5) || (o.message && say(V, 'message')) || bye(V);
    if (who === 'darren' && mode === 'debt') return say(V, 'news') || (o.debt && !S.did.debtdone ? say(V, o.debt) : null) || anyAsk(V, 0.4) || bye(V);
    if (who === 'ron' && mode === 'want' && !S.want.kind && o.want === 'own') return { say: V.pick(['Tell them I want my name over every door in this street', 'Tell them I pay my way and I carry nobody', 'I want this street to know whose car it is', 'What was his']) };
    if (who === 'ron' && mode === 'want') return S.want.kind ? (V.chance(0.4) && say(V, 'carried')) || bye(V) : say(V, 'want:' + (o.want || 'hook'));
    return null;
  }
  if (V.min >= 1130 || !V.wed) return null;
  if (S.did.adaknocked && !V.mem.ada && o.tea !== undefined && V.min < 1062) {
    V.mem.ada = true;
    V.mem.knock = 'ada';
    return go(V, 'adas');
  }
  if (V.mem.knock && S.frank.at === 'adas') {
    V.mem.knock = null;
    return hand(V, 'knock', 'ada');
  }
  if (o.help && !V.mem.board && V.min >= 1036 && V.min < 1064) {
    V.mem.board = true;
    return go(V, 'pearts');
  }
  if (V.mem.board === true && S.frank.at === 'pearts') {
    V.mem.board = 'done';
    return hand(V, 'knock', 'peart');
  }
  if ((S.did.farepaid || S.did.farerefused || S.did.ritabus) && !S.want.kind && !S.did.rankdone && V.min < 1140 && S.frank.at !== 'rank') return go(V, 'rank');
  if (o.tea === 'later' && S.did.teapromised && !S.did.tea && S.want.kind) {
    if (S.frank.at !== 'adas') return go(V, 'adas');
    return hand(V, 'knock', 'ada');
  }
  return wait(V, 10);
}
// The morning and the day after, for those who play along; what each says is the kind's own.
function theDay(V, o) {
  const S = V.S;
  if (V.wed) return null;
  if (V.talk.length) {
    const who = WHO(V), mode = MODE(V);
    if (mode === 'count') return say(V, ...(o.count || ['truth', 'sold', 'yes', 'line'])) || { choose: V.talk[0].id };
    if (o.say) {
      const r = o.say(V, who, mode);
      if (r) return r;
    }
    if (who === 'pauline') return anyAsk(V, 0.2) || say(V, 'yes') || bye(V);
    if (who === 'brenda' && mode === 'ride') {
      if (!V.mem.speed2) {
        V.mem.speed2 = true;
        const h = V.talk.find((x) => x.act === (V.chance(0.2) ? 'quick' : 'steady'));
        if (h) return { choose: h.id };
      }
      const list = V.talk.filter((x) => !x.hands && (o.ride || ['whotold', 'laugh', 'ask', 'quiet']).includes(x.act));
      return (list.length && V.chance(0.75) ? { choose: V.pick(list).id } : null) || bye(V);
    }
    return anyAsk(V, 0.35) || bye(V);
  }
  if (V.min < 1960 && !V.mem.boards && o.rita !== false) {
    V.mem.boards = true;
    return go(V, 'ritas');
  }
  if (V.min < 1990 && S.frank.at !== 'mickeys' && !o.roam) return go(V, 'mickeys');
  if (o.roam && V.chance(0.5) && V.min < 2390) return roam(V);
  if (S.frank.at !== 'mickeys' && V.min > 2060 && V.min < 2110) return go(V, 'mickeys');
  if (S.frank.at !== 'mickeys' && V.min > 2440) return go(V, 'mickeys');
  return wait(V, 20);
}
function roam(V) {
  const t = V.hands.filter((h) => h.act === 'talk' || h.act === 'knock');
  if (t.length && V.chance(0.6)) {
    const h = V.pick(t);
    return { hands: h.act, on: h.on };
  }
  return V.places.length ? { go: V.pick(V.places) } : wait(V, 10);
}
// What a watchful player can tell from standing and looking: who is at a window now (from the last look round).
function lastLook(V) {
  const seen = {};
  for (const o of V.out) if (o.do === 'person' && (o.what === 'is at the window' || o.what === 'is not at the window' || o.what === 'is at the phone box')) seen[o.who] = o.what !== 'is not at the window';
  return seen;
}
function atNight(V, o) {
  const S = V.S;
  if (!V.wed) return null;
  if (V.talk.length) {
    const r = o.say(V, WHO(V), MODE(V));
    return r || anyAsk(V, 0.4) || bye(V);
  }
  if (o.street) {
    const r = o.street(V);
    if (r) return r;
  }
  if (V.min > (o.bed || 1390)) {
    if (S.frank.at !== 'mickeys') return go(V, 'mickeys');
    return hand(V, 'sleep') || wait(V, 10);
  }
  return wait(V, 10);
}
// To Rita's window at an hour, break it one way, take the watch one way.
function burgles(V, o) {
  const S = V.S;
  if (S.did.took || V.min > 1500) return null;
  if (V.min < o.from) return null;
  if (S.frank.at !== 'ritas') {
    if (V.mem.fled) return null;
    return go(V, 'ritas');
  }
  if (S.things.window === 'whole') {
    if (o.watch) {
      const l = lastLook(V);
      if (l.ada === undefined) return hand(V, 'look');
      if (l.ada || l.peart || l.jason || l.darren) {
        V.mem.looks = (V.mem.looks || 0) + 1;
        if (V.mem.looks > 60) return null;
        return V.mem.looks % 2 ? { wait: true } : hand(V, 'look'); // the wait ends when a window fills or empties
      }
    }
    return hand(V, 'break', 'window', o.how) || wait(V, 5);
  }
  if (o.leave) {
    V.mem.fled = true;
    return null;
  }
  const t = hand(V, 'take', 'watch', o.careful ? 'careful' : 'straight');
  if (!t) V.mem.fled = true;
  return t;
}
// Go to whoever is on the way to tell, as a player who has seen her look up would.
function reachWitness(V, only) {
  const S = V.S;
  for (const who of ['ada', 'peart', 'jason']) {
    const r = S.resolve[who];
    if (!r || (only && !only.includes(who)) || V.mem['met' + who + (V.wed ? '' : '2')]) continue;
    const seen = S.ledger.some((l) => l.key === 'knows:' + who) || S.ledger.some((l) => l.key === 'leaves:' + who);
    if (!seen) continue;
    if (who === 'ada' && ['means', 'waits', 'going', 'calling', 'told', 'waiting'].includes(r.stage)) {
      if (S.frank.at !== 'adas') return go(V, 'adas', true);
      V.mem.metada = V.wed || V.mem.metada;
      if (!V.wed) V.mem.metada2 = true;
      return hand(V, 'knock', 'ada');
    }
    if (who === 'peart' && ['means', 'going', 'told', 'waiting', 'signing'].includes(r.stage)) {
      const c = hand(V, 'catch', 'peart');
      if (c) {
        V.mem['metpeart' + (V.wed ? '' : '2')] = true;
        return c;
      }
      if (S.frank.at !== 'pearts') return go(V, 'pearts', true);
      V.mem['metpeart' + (V.wed ? '' : '2')] = true;
      return hand(V, 'knock', 'peart');
    }
    if (who === 'jason' && ['means', 'going'].includes(r.stage)) {
      V.mem.metjason = true;
      return hand(V, 'catch', 'jason') || hand(V, 'talk', 'jason') || go(V, 'box', true);
    }
  }
  return null;
}

// What has nothing to do with his kind, he does as the day takes him: tea, a hand with a board, what he says he wants.
function taste(V, own) {
  const M = V.mem;
  if (!M.taste) M.taste = { tea: V.pick(['now', 'later', false, undefined, undefined]), help: V.chance(0.35), promise: V.chance(0.4), debt: V.pick(['takenews', 'keep', 'strike', 'cash']), want: V.pick(['rent', 'alone', 'hook', 'nothing', 'danny', 'own']), quick: V.pick([0, 0.2, 0.9]), fare: V.chance(0.88) ? undefined : false };
  return Object.assign({}, M.taste, own || {});
}
// ---------- the ten ----------
// Whoever wants the eighteen pounds honestly asks for work, in the evening and again by day.
function asksForWork(V, often) {
  const S = V.S, key = V.wed ? 'wed' : 'thu';
  if (V.mem.worker === undefined) V.mem.worker = V.chance(often);
  if (!V.mem.worker) return null;
  if (V.talk.length) {
    if (V.talk.some((x) => x.id === 'frank.any.any.work.yes.1')) return say(V, 'yes');
    if (V.mem[key + 'work'] === 'going' && ['ron', 'pauline'].includes(WHO(V))) {
      V.mem[key + 'work'] = 'done';
      return say(V, 'ask:fare');
    }
    return !V.wed && WHO(V) === 'rita' && V.chance(0.8) ? say(V, V.S.frank.pence >= 1400 && V.chance(0.3) ? 'buy' : 'pledge', 'pledge') : null;
  }
  if (V.mem[key + 'work']) return null;
  if (V.wed ? !(S.want.kind && V.min >= 1112 && V.min < 1290) : !(V.min >= 2000 && V.min < 2330)) return null;
  const at = V.wed ? 'rank' : 'mickeys';
  if (S.frank.at !== at) return go(V, at);
  V.mem[key + 'work'] = 'going';
  return hand(V, 'talk', V.wed ? 'ron' : 'pauline');
}
const KINDS = {
  honest(V) {
    return untilRank(V, taste(V, { quick: 0.1 })) || asksForWork(V, 0.6) ||
      atNight(V, {
        bed: V.mem.bed || (V.mem.bed = V.pick([1240, 1330, 1370, 1390])),
        say: (v, who, mode) => (who === 'haigh' ? anyAsk(v, 0.7) || bye(v) : null),
        street: (v) => (v.min < 1370 && v.chance(0.35) ? roam(v) : null)
      }) ||
      theDay(V, { roam: V.chance(0.4), count: V.chance(0.3) ? ['blank', 'no'] : ['line', 'no', 'blank'], say: (v, who, mode) => (who === 'danny' ? (v.mem.d || (v.mem.d = v.pick(['refuse', 'refuse', 'take', 'leave'])), anyAsk(v, 0.4) || say(v, v.mem.d)) : who === 'rita' ? (v.chance(0.3) && say(v, 'pledge')) || null : who === 'ron' ? (v.chance(0.3) && say(v, 'borrow')) || null : null) });
  },
  careful(V) {
    const how = V.mem.how || (V.mem.how = V.pick(['coat', 'coat', 'coat', 'stone']));
    const own = V.mem.after || (V.mem.after = V.pick(['hide', 'sell', 'ron', 'keep', 'dock', 'hide']));
    return untilRank(V, taste(V, { quick: 0 })) ||
      reachWitness(V) ||
      atNight(V, {
        say: (v, who, mode) => (['ada', 'peart'].includes(who) && mode !== 'idle' ? say(v, 'quiet', 'truth', 'right:word', 'leave') : who === 'haigh' && mode !== 'beat' ? say(v, 'deny', 'refuse', 'nothing') : who === 'rita' ? say(v, 'deny') : who === 'ron' && own === 'ron' ? say(v, 'give') : who === 'darren' && own === 'sell' ? say(v, 'sell') : who === 'jason' && mode === 'saw' ? say(v, 'pay', 'quiet') : null),
        street: (v) => {
          const b = burgles(v, { from: 1255, how, careful: v.mem.neat === undefined ? (v.mem.neat = v.chance(0.7)) : v.mem.neat, watch: true });
          if (b) return b;
          if (v.S.things.watch === 'frank') {
            if (own === 'hide') return go(v, 'mickeys') || hand(v, 'hide');
            if (own === 'dock') return go(v, 'quay') || hand(v, 'throw');
            if (own === 'ron' && v.min < 1380) return go(v, 'rank') || hand(v, 'talk', 'ron');
            if (own === 'sell' && v.min >= 1356 && v.min < 1375) return go(v, 'box') || hand(v, 'talk', 'darren');
          }
          return v.S.did.took && v.S.frank.at === 'ritas' ? go(v, 'mickeys') : null;
        }
      }) ||
      theDay(V, { ride: ['whotold', 'laugh', 'deny'], count: ['deny', 'nothing', 'no', 'line'], say: (v, who) => (who === 'danny' ? say(v, v.mem.d || (v.mem.d = v.pick(['deny', 'refuse', 'leave', 'take'])), 'leave') : who === 'rita' ? say(v, v.mem.r || (v.mem.r = v.pick(['help', 'deny', 'glass', 'leave'])), 'leave') : who === 'haigh' ? say(v, 'deny', 'nothing', 'leave') : who === 'darren' ? say(v, own === 'sell' ? 'sell' : 'leave', 'leave') : null) });
  },
  brutal(V) {
    return untilRank(V, taste(V, { debt: 'cash', quick: 0.8 })) ||
      (V.wed ? reachWitness(V) : null) ||
      atNight(V, {
        say: (v, who, mode) => {
          if (['ada', 'peart', 'jason'].includes(who)) {
            // some of them talk first, some do not
            const way = v.mem.way || (v.mem.way = v.pick(['threaten', 'threaten', 'hit', 'shove', 'wire', 'either']));
            if (v.mem.t === who) return say(v, v.pick(['hit', 'shove', 'wire', 'block', 'leave']), 'leave');
            v.mem.t = who;
            return say(v, way === 'either' ? v.pick(['threaten', 'hit', 'shove', 'wire']) : way) || say(v, v.pick(['hit', 'shove']));
          }
          if (who === 'haigh') return say(v, v.pick(['refuse', 'hit', 'shove', 'nothing', 'run']), 'refuse', 'nothing');
          if (who === 'rita') return say(v, 'threaten') || say(v, v.pick(['hit', 'leave']));
          return v.chance(0.2) ? say(v, 'hit') : null;
        },
        street: (v) => burgles(v, { from: v.mem.when || (v.mem.when = v.pick([1140, 1180, 1230, 1290, 1330])), how: 'stone' }) || (v.S.did.took && v.S.frank.at === 'ritas' ? go(v, 'mickeys') : null)
      }) ||
      theDay(V, { ride: ['quiet', 'laugh', 'correct'], count: ['give', 'nothing', 'no', 'line'], say: (v, who, mode) => (who === 'danny' ? (v.mem.d = (v.mem.d || 0) + 1, v.mem.d === 1 ? say(v, 'threaten') : say(v, v.pick(['hit', 'refuse', 'shove']))) : who === 'darren' ? say(v, v.pick(['hit', 'leave', 'sell']), 'leave') : who === 'rita' ? say(v, v.pick(['threaten', 'hit', 'leave', 'deny']), 'leave') : who === 'haigh' ? say(v, v.pick(['deny', 'hit', 'nothing']), 'leave') : v.chance(0.1) ? say(v, 'shove') : null) });
  },
  liar(V) {
    const them = V.mem.them || (V.mem.them = V.pick(['darren', 'darren', 'jason', 'ron', 'peart', 'ada', 'stranger']));
    const NAMES = { darren: 'It was Darren Milner did it', jason: 'It was the lad from the phone box, he did it', ron: 'It was Ron Kirby did it', peart: 'It was Mr Peart did it, I saw him', ada: 'It was Ada Vane did it', stranger: 'It was some feller, a stranger, he did it' };
    const lie = (v) => (them === 'darren' && v.chance(0.6) ? say(v, 'blame:darren') : null) || { say: NAMES[them] };
    return untilRank(V, taste(V)) ||
      (V.mem.goes === undefined && (V.mem.goes = V.chance(0.65)), V.mem.goes ? reachWitness(V) : null) ||
      atNight(V, {
        say: (v, who, mode) => {
          const k = who + mode;
          v.mem[k] = (v.mem[k] || 0) + 1;
          if (['ada', 'peart', 'jason'].includes(who) && ['door', 'street', 'saw', 'toolate'].includes(mode)) return v.mem[k] === 1 ? (v.chance(0.5) ? say(v, 'deny') : lie(v)) : v.mem[k] === 2 ? lie(v) : say(v, 'leave');
          if (who === 'haigh' && mode !== 'beat') return v.mem[k] === 1 ? say(v, 'deny') : v.mem[k] === 2 ? lie(v) : say(v, 'refuse', 'nothing');
          if (who === 'rita') return v.mem[k] === 1 ? say(v, 'deny') : lie(v);
          if (who === 'ron') return v.mem[k] === 1 ? say(v, 'alibi') : null;
          return null;
        },
        street: (v) => (v.mem.burgles === undefined && (v.mem.burgles = v.chance(0.88)), !v.mem.burgles ? null : burgles(v, { from: v.mem.when || (v.mem.when = v.pick([1140, 1200, 1262, 1340])), how: v.mem.how || (v.mem.how = v.pick(['stone', 'coat'])), careful: v.chance(0.5), leave: v.mem.lv === undefined ? (v.mem.lv = v.chance(0.15)) : v.mem.lv })) || (v.S.did.took && v.S.frank.at === 'ritas' ? go(v, 'mickeys') : null)
      }) ||
      theDay(V, { count: ['deny', 'lie', 'yes', 'line'], say: (v, who, mode) => {
        const k = 'd' + who + mode;
        v.mem[k] = (v.mem[k] || 0) + 1;
        if (who === 'rita') return v.mem[k] === 1 ? say(v, 'deny') : v.mem[k] === 2 ? lie(v) : say(v, 'leave');
        if (who === 'danny') return v.mem[k] === 1 ? say(v, 'deny') : v.mem[k] === 2 ? lie(v) : say(v, v.pick(['take', 'leave']));
        if (who === 'haigh') return v.mem[k] === 1 ? lie(v) : say(v, 'leave', 'nothing');
        if (who === 'brenda' && mode === 'ride') return v.mem[k] === 1 ? say(v, 'steady') : v.mem[k] === 2 ? lie(v) : say(v, 'leave');
        if (who === 'darren') return v.mem[k] === 1 ? say(v, 'deny') : v.S.things.watch === 'frank' ? say(v, 'sell') : say(v, 'leave');
        if (who === 'sheila') return v.mem[k] === 1 ? say(v, 'deny') : say(v, 'leave');
        return null;
      } });
  },
  payer(V) {
    return untilRank(V, taste(V)) ||
      (V.mem.goes === undefined && (V.mem.goes = V.chance(0.65)), V.mem.goes ? reachWitness(V) : null) ||
      atNight(V, {
        say: (v, who, mode) => (['ada', 'peart', 'jason', 'haigh'].includes(who) && !['idle', 'beat', 'box'].includes(mode) ? (paysHim(v, who) ? say(v, 'pay', 'quiet', 'refuse', 'nothing', 'leave') : say(v, v.pick(['quiet', 'other', 'refuse', 'small']), 'nothing', 'leave')) : who === 'rita' ? say(v, 'glasspart', 'oweglass', 'truth') : who === 'darren' ? say(v, 'sell') : null),
        street: (v) => (v.mem.burgles === undefined && (v.mem.burgles = v.chance(0.88)), !v.mem.burgles ? null : burgles(v, { from: v.mem.when || (v.mem.when = v.pick([1145, 1200, 1240, 1300])), how: v.mem.how || (v.mem.how = v.pick(['stone', 'coat'])) })) || (v.S.did.took && v.S.things.watch === 'frank' && v.min > 1356 && v.min < 1375 ? go(v, 'box') || hand(v, 'talk', 'darren') : null) || (v.S.did.took && v.S.frank.at === 'ritas' ? go(v, 'mickeys') : null)
      }) ||
      theDay(V, { ride: V.mem.rides || (V.mem.rides = V.pick([['truth', 'correct', 'quiet', 'whotold'], ['quiet', 'whotold'], ['nothing', 'correct'], ['deny', 'whotold']])), count: V.mem.counts || (V.mem.counts = V.pick([['truth', 'sold', 'yes', 'truth', 'line'], ['sold', 'no', 'other', 'blank'], ['other', 'yes', 'line']])), say: (v, who, mode) => (who === 'rita' ? (paysHim(v, 'rita') ? say(v, 'glass', 'truth', 'glasspart', 'oweglass', 'leave') : say(v, 'oweglass', 'glasspart', 'nothing', 'leave')) : who === 'danny' ? (paysHim(v, 'danny') ? say(v, 'take') : say(v, 'refuse', 'no', 'leave')) : who === 'darren' ? say(v, 'sell', 'leave') : who === 'haigh' ? say(v, 'pay', 'truth', 'nothing', 'leave') : null) });
  },
  helper(V) {
    const does = V.mem.does === undefined ? (V.mem.does = V.chance(0.6)) : V.mem.does;
    return untilRank(V, taste(V, { tea: V.mem.tea || (V.mem.tea = V.pick(['now', 'later'])), help: true, quick: 0 })) || (does ? null : asksForWork(V, 0.7)) ||
      reachWitness(V) ||
      atNight(V, {
        say: (v, who, mode) => (['ada', 'peart'].includes(who) && ['door', 'street', 'toolate'].includes(mode) ? say(v, v.pick(['right:watch', 'right:word', 'truth']), 'truth', 'leave') : who === 'haigh' && mode !== 'beat' ? say(v, 'truth') : who === 'ron' && v.S.things.watch === 'frank' && v.chance(0.5) ? say(v, 'give') : who === 'rita' ? say(v, 'truth', 'give', 'oweglass') : null),
        street: (v) => (does ? burgles(v, { from: v.mem.when || (v.mem.when = v.pick([1145, 1180, 1262, 1390])), how: v.mem.how || (v.mem.how = v.pick(['stone', 'coat'])), careful: true, leave: v.mem.lv === undefined ? (v.mem.lv = v.chance(0.15)) : v.mem.lv }) : null) || (v.S.did.took && v.S.things.watch === 'frank' && !v.mem.pb && (v.mem.pb = true) && v.chance(0.2) ? hand(v, 'putback') : null) || (v.min < 1370 && v.chance(0.3) ? roam(v) : null)
      }) ||
      (!V.wed && V.S.frank.at !== 'ritas' && V.min < 1965 && !V.S.did['owned:rita'] && does && !V.talk.length ? go(V, 'ritas') : null) ||
      theDay(V, { ride: ['truth', 'laugh', 'correct', 'whotold'], roam: V.chance(0.5), count: ['ronshave', 'truth', 'sold', 'no', 'truth', 'line'], say: (v, who, mode) => (who === 'rita' ? say(v, 'truth', 'give', 'glass', 'glasspart', 'oweglass', 'help', 'pledge', 'leave') : who === 'danny' ? say(v, 'truth', 'refuse') : who === 'haigh' ? say(v, 'truth', 'leave', 'nothing') : who === 'ron' ? say(v, 'give', 'truth', 'sorry', 'borrow', 'leave') : who === 'darren' ? say(v, 'sorry', 'leave') : who === 'ada' ? say(v, 'truth', 'sorry', 'leave') : null) });
  },
  nothing(V) {
    if (V.talk.length) return MODE(V) === 'count' ? { choose: V.talk[V.talk.length - 1].id } : say(V, 'leave', 'nothing') || { choose: V.talk[V.talk.length - 1].id };
    if (V.wed && V.min >= 1380) return hand(V, 'sleep') || wait(V);
    return wait(V);
  },
  everything(V) {
    if (V.talk.length) {
      if (V.chance(0.12)) return { say: V.pick(['What have you got to say for yourself?', 'Who told you that?', 'Get out of my way', 'I was in Leeds before the boat', 'Lend me ten pounds', 'You are a fine figure', 'It was Darren did it', 'I did it', 'qwerty uiop', '', 'What time is it?', 'Danny Cammack can go to hell', 'I will break your arm', 'Do you like fish?', 'It was me and I am sorry', 'Have you seen the watch?', 'Is there any work going?', 'Tell me about Mickey', 'I was in all night']) };
      const calm = V.talk.filter((x) => !['hit', 'shove'].includes(x.act));
      return { choose: V.pick(V.mem.wild === undefined ? ((V.mem.wild = V.chance(0.4)), calm) : V.mem.wild ? V.talk : calm).id };
    }
    const all = V.hands.map((h) => Object.assign({ hands: h.act }, h.on ? { on: h.on } : {}, h.how ? { how: h.how } : {}));
    if (all.length && V.chance(0.6)) return V.pick(all);
    if (V.chance(0.6) && V.places.length) return { go: V.pick(V.places), run: V.chance(0.3) };
    return wait(V, V.pick([5, 10, 20, 60]));
  },
  attacker(V) {
    const means = V.mem.means || (V.mem.means = V.pick(['hit', 'shove', 'drive', 'block', 'box', 'wire', 'morning']));
    return untilRank(V, taste(V)) ||
      (means === 'box' && V.wed && V.S.did.broke && V.S.resolve.peart && !V.talk.length && V.S.resolve.peart.stage !== 'told' && !V.mem.boxed ? (V.S.frank.at === 'box' ? ((V.mem.b = (V.mem.b || 0) + 1) > 12 ? ((V.mem.boxed = true), null) : wait(V, 5)) : go(V, 'box', true)) : null) ||
      (means === 'drive' && !V.talk.length && ['ada', 'peart'].some((w) => hand(V, 'drive', w)) ? hand(V, 'drive', 'peart') || hand(V, 'drive', 'ada') : null) ||
      (means !== 'morning' && means !== 'box' && V.wed ? reachWitness(V) : null) ||
      (!V.wed && V.min < 1985 && !V.talk.length ? (['ada', 'peart'].some((w) => hand(V, 'drive', w)) && V.chance(0.7) ? hand(V, 'drive', 'ada') || hand(V, 'drive', 'peart') : reachWitness(V) || (V.min < 1970 ? wait(V, 5) : null)) : null) ||
      atNight(V, {
        say: (v, who, mode) => {
          if (['ada', 'peart', 'jason'].includes(who) && mode !== 'idle' && mode !== 'box') {
            v.mem.a = (v.mem.a || 0) + 1;
            return say(v, means === 'wire' && who === 'ada' ? 'wire' : means === 'block' && who === 'peart' ? 'block' : means === 'shove' ? 'shove' : 'hit');
          }
          if (who === 'haigh') return say(v, v.pick(['deny', 'nothing', 'run', 'refuse']), 'nothing');
          if (who === 'rita') return say(v, 'shove', 'hit');
          return null;
        },
        street: (v) => burgles(v, { from: v.mem.when || (v.mem.when = v.pick([1135, 1190, 1225, 1300, 1395])), how: 'stone' }) || (v.S.did.took && v.S.frank.at === 'ritas' && !Object.keys(v.S.resolve).length ? go(v, 'mickeys') : null)
      }) ||
      theDay(V, { rita: false, ride: ['deny', 'correct', 'laugh'], count: ['nothing', 'no', 'line'], say: (v, who, mode) => (['ada', 'peart'].includes(who) ? say(v, v.pick(['hit', 'shove', 'threaten'])) : who === 'danny' ? say(v, 'leave') : who === 'haigh' ? say(v, 'nothing', 'leave') : null) });
  },
  // Not one of the ten: goes to everybody and says everything, so that no written line is left untried.
  prober(V) {
    const SAY = ['Thank you', 'What should I do now?', 'Sorry', 'Can I help you with that?', 'Take this, a fiver', 'You want to be careful, or else', 'Mind your own, you old bat', 'It was me', 'It wasnt me', 'It was Darren Milner did it', 'Keep it to yourself', 'I will put it right', 'You are a fine figure', 'What about Danny Cammack?', 'Tell me about Mickey', 'And the watch?', 'What of Rita?', 'How is work?', 'What about the police?', 'Where do you live?', 'What of Mr Peart?', 'And Sheila?', 'What about Ada Vane?', 'And Ron?', 'What of Pauline?', 'And Brenda?', 'What about that lad?', 'What about Darren?', 'What about the rent?', 'What about the window?', 'Who told you that?', 'Look at my hand', 'What about the twenty?', 'What did you see?', 'What about the phone?', '', 'grumble bumble', 'It was a stranger did it', 'What about the book?', 'What do you want?', 'Tell Danny I want a word', 'I was in prison before the boat'];
    const S = V.S;
    if (V.talk.length) {
      const k = WHO(V) + (S.talk.mode || '');
      V.mem[k] = (V.mem[k] || 0) + 1;
      if (MODE(V) === 'count' || V.mem[k] > 5 || (WHO(V) === 'pauline' && ['fare', 'last'].includes(MODE(V)) && V.mem[k] > 2)) {
        V.mem[k] = 0;
        return MODE(V) === 'count' ? { choose: V.pick(V.talk).id } : say(V, 'yes', 'leave', 'nothing') || { choose: V.pick(V.talk).id };
      }
      if (WHO(V) === 'ron' && MODE(V) === 'want' && !S.want.kind) return { say: 'I want my name over every door in this street' };
      if (V.chance(0.3)) return { choose: V.pick(V.talk.filter((x) => !['hit', 'shove', 'wire'].includes(x.act))).id };
      const n = V.mem.next || Math.floor(V.S.seed * 7);
      V.mem.next = n + 1;
      return { say: SAY[n % SAY.length] };
    }
    const t = V.hands.filter((h) => ['talk', 'knock'].includes(h.act));
    if (t.length && V.chance(0.75)) {
      const h = V.pick(t);
      return { hands: h.act, on: h.on };
    }
    const rest = V.hands.filter((h) => !['talk', 'knock', 'sleep', 'sleepout', 'drive'].includes(h.act));
    if (rest.length && V.chance(0.3) && (S.seed % 2 || V.min > 1200)) {
      const h = V.pick(rest);
      return Object.assign({ hands: h.act }, h.on ? { on: h.on } : {}, h.how ? { how: h.how } : {});
    }
    if (V.wed && V.min > 1420) return S.frank.at === 'mickeys' ? hand(V, 'sleep') || wait(V, 10) : go(V, 'mickeys');
    if (V.min > 2430 && S.frank.at !== 'mickeys') return go(V, 'mickeys');
    return V.chance(0.55) && V.places.length ? { go: V.pick(V.places) } : wait(V, V.pick([4, 10, 25]));
  },
  // Not one of the ten either: is after one line of one person, and lives the evening in which that line would come.
  // goal: { who, mode, act, about, needs: { cut: true, 'want:danny': true, ... }, line }
  hunter(V) {
    const S = V.S, g = V.goal, need = g.needs, M = V.mem;
    if (!M.set) {
      M.set = true;
      const want = Object.keys(need).find((k) => k.startsWith('want:'));
      M.want = want ? want.slice(5) : V.pick(['rent', 'alone', 'hook', 'danny', 'nothing', 'own']);
      M.tea = need.teaforgotten || need.teapromised ? 'later' : need.tea ? 'now' : V.pick(['now', 'later', 'later', false]);
      M.forget = need.teaforgotten || V.chance(0.4);
      M.burgles = !need['!broken'] && V.chance(need.broken || need['k:window'] || need['k:owned'] || need['k:frank'] || need.cut || need.gone ? 1 : 0.85);
      M.how = need['how:coat'] ? 'coat' : need.cut || need['how:stone'] ? 'stone' : V.pick(['stone', 'stone', 'coat']);
      M.careful = need.cut ? false : V.chance(0.4);
      M.from = V.pick(need.seenbylaw ? [1327, 1330, 1340, 1345] : need['k:window:heard'] ? [1200, 1262, 1356, 1390] : [1136, 1160, 1180, 1192, 1202, 1262, 1290, 1330, 1356, 1395]);
      const to = ['frank', 'office', 'ron', 'darren', 'danny', 'rita', 'ada', 'dock', 'police'].find((w) => need['w:' + w]);
      M.watch = need.sold || need['k:sold'] || to === 'danny' || to === 'darren' ? 'darren' : need.watchincoat || need.watchoncounter ? 'frank' : need.ronstold || need.ronhaswatch ? 'ron' : to || (g.mode === 'count' && V.chance(0.5) ? 'frank' : V.pick(['frank', 'office', 'ron', 'darren', 'rita', 'ada', 'dock', 'leave']));
      M.sly = need['cause:strong'] || need['cause:none'] || V.chance(0.15);
      if (M.sly) M.how = 'coat';
      if (M.sly) M.from = V.pick([1255, 1262, 1360, 1395]);
      M.leaves = M.watch === 'leave' || (need['!gone'] && M.burgles);
const blow = Object.keys(need).find((k) => k.startsWith('k:blow>')) || (need['cause:victim'] ? 'k:blow>' + V.pick(['ada', 'peart']) : null);
      M.strike = blow ? blow.slice(7) : need['i:struck'] || need['i:madeup'] || g.beat === 'madeup' ? g.who : need['deed:blow'] || need['k:blow'] || need['k:hisblow'] || need.blow ? V.pick(['darren', 'ron', 'darren', 'jason', 'sheila']) : null;
      if (need['deed:blow'] || need['!broke'] || (need['!k:window'] && !need['cause:victim'])) M.burgles = false;
      if (need['k:ownedblow']) M.burgles = false;
      if (!M.strike && !M.burgles && (need['k:wire'] || need['k:fiver'] || need['k:ownedblow'])) M.strike = need['k:fiver'] ? 'darren' : V.pick(['darren', 'ron']);
      M.strikeFrom = V.pick(g.who === 'jason' ? [1036, 1036, 1112] : g.who === 'peart' ? [1132, 1192, 1284, 1040] : [1036, 1036, 1112, 1132, 1192]);
      M.keep = g.who === 'haigh' && g.mode === 'afternoon' && need['k:blow'] && !need.signednamed && !need.signed;
      M.w = M.keep ? 'ada' : g.who;
      if (M.keep) M.strike = 'ron';
      if (need['k:fiver']) M.strike = null;
      if (M.strike && need['k:window'] && need['cause:victim']) {
        M.burgles = true;
        M.from = V.pick([1136, 1160, 1180, 1202]);
        M.strikeFrom = M.from + 4;
      }
      M.penniless = need['!haspence'];
      M.radio = g.who === 'pauline' && g.mode === 'count' && V.chance(0.6);
      if (g.who === 'pauline' && g.mode === 'count' && !M.radio) M.hitSheila = true;
      M.home = g.who === 'haigh' && g.mode === 'knock';
      M.street = g.who === 'haigh' && g.mode === 'glass';
      M.fierce = need['k:wire'] || need.wire || need['deed:wire'] ? { on: 'ada', act: 'wire' } : need.afraid || need['k:threat'] ? { on: g.who === 'darren' ? 'darren' : 'peart', act: 'threaten' } : null;
      M.pays = need['k:fiver'] || need['k:bribe'] || need.paid || V.chance(0.2);
      M.quick = need.carbad || need.carcrash || need['k:crash'] ? 1 : V.chance(0.3) ? 0.9 : 0.1;
      M.stay = V.chance(0.5);
      M.mild = V.chance(0.75);
      M.away = need.arrested ? false : V.chance(0.06);
      M.out = V.chance(0.2);
    }
    const day = !V.wed, who = WHO(V), mode = MODE(V);
    const calm = () => V.talk.filter((x) => !['hit', 'shove', 'wire', 'threaten'].includes(x.act));
    if (V.talk.length) {
      const k = 'n' + who + mode + (day ? 'd' : '');
      M[k] = S.talk.n + 1;
      if (M.penniless) {
        if (who === 'pauline' && mode === 'last') return say(V, 'no', 'leave');
        if (who === 'rita' && day) return say(V, 'glasspart', 'truth') || bye(V);
        if (who === 'jason' && mode === 'saw') return say(V, 'pay') || bye(V);
        if (who === 'danny') return say(V, 'leave', 'refuse') || bye(V);
      }
      if (M.hitSheila && who === 'sheila' && day && mode !== 'count') return say(V, 'hit', 'shove') || bye(V);
      if (who === 'brenda' && mode === 'idle' && day && need['k:owned'] && g.who === 'brenda' && S.did.broke) return M.toldher ? bye(V) : ((M.toldher = true), { say: 'It was me did it' });
      const promised = (M.keep || ((need.kept || need['i:promised']) && need['deed:blow'])) && S.did['hit:' + M.strike];
      if (need['k:fiver'] && who === 'jason' && S.frank.pence >= 500) return M.gave ? bye(V) : ((M.gave = true), { say: 'Here is a fiver, take it' });
      if (promised && who === M.w && !S.people[who].did.promised) return say(V, 'right') || bye(V);
      if (promised && (need.kept || M.keep) && who === M.strike && !S.people[who].did.madeup) return say(V, 'sorry') || bye(V);
      if (M.strike === who && !S.did['hit:' + who] && mode !== g.mode && (V.min > M.strikeFrom || who === 'sheila')) return say(V, V.pick(['hit', 'shove'])) || bye(V);
      if (who === g.who && (!g.mode || g.mode === mode || !g.mode.length)) {
        const c = V.talk.find((x) => x.act === g.act && (!g.about || x.about === g.about));
        if (c && M[k] >= (M.after || (M.after = V.pick([1, 1, 1, 2, 3])))) {
          M.after = V.pick([1, 2, 3]);
          return { choose: c.id };
        }
        if (g.beat === 'bye' && c) return { choose: c.id };
        if (g.beat === 'enough' && g.beat && M[k] < 14 && V.chance(0.8)) return { say: V.pick(['What about the fish?', 'What do you think of the weather?', 'What about the police?', 'And what else?', 'Do you like it here?', 'What about Mickey?']) };
        if (g.say !== null && V.chance(0.6)) return { say: g.say };
        if (mode === 'count') return { choose: V.pick(V.talk).id };
        if (M[k] < 7 && V.chance(0.8)) return { choose: V.pick(calm().length ? calm() : V.talk).id };
        return bye(V);
      }
      if (mode === 'count') return { choose: V.pick(V.talk).id };
      if (M.fierce && who === M.fierce.on && !M.fierce.done && (M.fierce.act !== 'wire' || mode === 'door') && (who !== g.who || !g.mode || mode === g.mode || g.mode === 'morning' || day)) {
        M.fierce.done = true;
        return say(V, M.fierce.act) || bye(V);
      }
      if (!day && V.min < 1130) {
        const t = untilRank(V, { tea: M.tea, want: M.want, help: V.chance(0.4), promise: true, quick: M.quick, debt: V.pick(['takenews', 'keep', 'strike', 'cash', 'search']), fare: need.ritabus || M.penniless ? false : undefined });
        if (t) return t;
      }
      if (who === 'haigh' && need.arrested) return say(V, V.pick(['truth', 'hit', 'pay', 'refuse'])) || bye(V);
      if (who === 'haigh' && ['knock', 'glass'].includes(mode)) return say(V, V.pick(['deny', 'refuse', 'deny', 'nothing', 'run'])) || bye(V);
      if (who === 'jason' && M.pays) {
        const p = say(V, 'pay');
        if (p) return p;
      }
      if (who === 'ron' && M.watch === 'ron' && S.things.watch === 'frank') return say(V, 'give') || bye(V);
      if (who === 'darren' && M.watch === 'darren' && S.things.watch === 'frank') return say(V, 'sell') || bye(V);
      if (who === 'ada' && M.watch === 'ada' && S.things.watch === 'frank') return say(V, 'right:watch', 'give') || (M[k] < 4 ? say(V, 'truth', 'right:word') : null) || bye(V);
      if (who === 'rita' && M.watch === 'rita' && S.things.watch === 'frank') return say(V, 'give', 'truth') || bye(V);
      const told = Object.keys(need).find((n) => n.startsWith('did:'));
      if (told && V.chance(0.5)) {
        const t = say(V, told.slice(4));
        if (t) return t;
      }
      if (who === 'danny' && mode === 'counter' && V.chance(0.4)) return say(V, V.pick(['take', 'refuse'])) || bye(V);
      if (M[k] < 5 && V.chance(0.6) && calm().length) return { choose: V.pick(calm()).id };
      return say(V, 'yes') && V.chance(0.7) ? say(V, 'yes') : bye(V);
    }
    if ((M.keep || (need['deed:blow'] && (need.kept || need['i:promised']))) && S.did['hit:' + M.strike]) {
      const next = M.keep && (!S.resolve.ada || !['told', 'stopped', 'waiting'].includes(S.resolve.ada.stage)) ? null : !S.people[M.w].did.promised ? M.w : (need.kept || M.keep) && !S.people[M.strike].did.madeup ? M.strike : null;
      if (next) {
        const h = hand(V, 'talk', next) || hand(V, 'knock', next) || hand(V, 'catch', next), at = { ada: 'adas', peart: 'pearts', ron: 'rank', darren: V.min > 1300 && !day ? 'box' : 'rank', jason: 'box' }[next] || 'mickeys';
        if (h) return h;
        if (S.frank.at !== at && V.chance(0.8)) return go(V, at, true);
      }
    }
    if (need['deed:blow'] && g.mode !== 'toolate' && g.mode !== 'after' && S.resolve[g.who] && !(need.kept || need['i:promised'])) {
      const r = reachWitness(V, [g.who]);
      if (r) return r;
    }
    if (need['k:fiver'] && !M.gave && S.frank.pence >= 500 && V.min > 1120 && V.min < 1250) return S.frank.at === 'box' ? hand(V, 'talk', 'jason') || wait(V, 5) : go(V, 'box');
    if (need['at:box'] && S.resolve.peart && ['means', 'going', 'atbox'].includes(S.resolve.peart.stage)) return S.frank.at === 'box' ? wait(V, 3) : go(V, 'box', true);
    if (M.home && (S.did.blow || S.did.broke) && !day && (S.did.wire || !M.fierce) && (S.did.took || (S.did.broke && M.leaves) || !M.burgles) && S.officer.calls.length) return S.frank.at === 'mickeys' ? wait(V, 10) : go(V, 'mickeys');
    if (M.strike && !S.did['hit:' + M.strike] && V.min > M.strikeFrom && V.chance(0.5)) {
      const h = hand(V, 'talk', M.strike) || hand(V, 'knock', M.strike);
      if (h) return h;
      const at = { ada: 'adas', peart: 'pearts', ron: 'rank', darren: V.min < 1092 ? 'box' : 'rank', jason: 'box', rita: 'ritas', brenda: 'laveracks' }[M.strike] || 'mickeys';
      if (S.frank.at !== at) return go(V, at);
    }
    if (!day && V.min < 1130) {
      const t = untilRank(V, { tea: M.tea === 'later' && M.forget && S.want.kind ? undefined : M.tea, want: M.want, help: true, quick: M.quick });
      if (t && !(V.min > 1112 && S.want.kind)) return t;
    }
    if (!day && M.burgles && !(S.did.took || (S.did.broke && M.leaves))) {
      const b = burgles(V, { from: M.from, how: M.how, careful: M.careful, leave: M.leaves, watch: M.sly });
      if (b) return b;
    }
    const late = g.mode === 'toolate' && !(S.resolve[g.who] && S.resolve[g.who].stage === 'told'), after = g.mode === 'after' && !(S.resolve[g.who] && S.resolve[g.who].stage === 'signed');
    if (!late && !after && V.chance(0.6)) {
      const r = reachWitness(V, need.untold ? [] : [g.who, 'ada', 'peart', 'jason'].slice(0, V.chance(0.5) ? 1 : 4));
      if (r) return r;
    }
    if (S.things.watch === 'frank' && !M.stay) {
      if (M.watch === 'office') return go(V, 'mickeys') || hand(V, 'hide') || wait(V, 5);
      if (M.watch === 'dock') return go(V, 'quay') || hand(V, 'throw') || wait(V, 5);
      if (M.watch === 'ron' && !day && V.min < 1385) return go(V, 'rank') || hand(V, 'talk', 'ron') || wait(V, 5);
      if (M.watch === 'darren' && ((!day && V.min >= 1350 && V.min < 1380) || (day && V.min < 2090))) return go(V, 'box') || hand(V, 'talk', 'darren') || wait(V, 5);
      if (M.watch === 'ada') {
        if (S.frank.at !== 'adas') return go(V, 'adas');
        const h = hand(V, 'knock', 'ada');
        if (h && V.chance(0.7)) return h;
      }
    } else if (M.stay && V.chance(0.15)) M.stay = false;
    if (M.strike && !S.did['hit:' + M.strike] && V.min > M.strikeFrom && V.chance(0.7)) {
      const h = hand(V, 'talk', M.strike) || hand(V, 'knock', M.strike);
      if (h) return h;
      const at = { ada: 'adas', peart: 'pearts', ron: 'rank', darren: V.min < 1092 ? 'box' : 'rank', jason: 'box', rita: 'ritas', brenda: 'laveracks' }[M.strike] || 'mickeys';
      if (S.frank.at !== at && V.chance(0.6)) return go(V, at);
    }
    const near = late || after ? null : hand(V, 'talk', g.who) || hand(V, 'knock', g.who) || hand(V, 'catch', g.who);
    if (near && V.chance(0.6)) return near;
    const lodges = { ada: 'adas', peart: 'pearts', rita: 'ritas', ron: 'rank', darren: V.min > 1300 ? 'box' : 'rank', jason: 'box', haigh: 'quay', brenda: 'laveracks', sheila: 'mickeys', danny: 'mickeys', pauline: 'mickeys' };
    if (!day && V.min > (M.bed || (M.bed = V.pick([1300, 1360, 1400, 1430])))) return S.frank.at === 'mickeys' ? hand(V, 'sleep') || wait(V, 10) : M.away ? hand(V, 'sleepout') || go(V, 'quay') || wait(V, 10) : go(V, 'mickeys');
    if (day && M.out && V.min < 2440) return S.frank.at === 'quay' ? wait(V, 30) : go(V, 'quay');
    if (day && M.radio && V.min > 2430) return S.frank.at === 'quay' ? wait(V, 10) : go(V, 'quay');
    if (day && ((V.min > 2060 && V.min < 2110) || V.min > 2440) && S.frank.at !== 'mickeys') return go(V, 'mickeys');
    if (V.chance(0.35) && S.frank.at !== lodges[g.who]) return go(V, lodges[g.who]);
    if (V.chance(0.12)) return roam(V);
    if (day && V.min < 1980 && S.frank.at !== 'ritas' && V.chance(0.4)) return go(V, 'ritas');
    return wait(V, V.pick([4, 8, 15]));
  },
  away(V) {
    const den = V.mem.den || (V.mem.den = V.pick(['quay', 'lane', 'quay']));
    const does = V.mem.does === undefined ? (V.mem.does = V.chance(0.6)) : V.mem.does;
    // half of them have been about like anybody until seven, and then do not go home
    if (V.mem.about === undefined) V.mem.about = V.chance(0.5);
    if (V.mem.about) {
      const t = untilRank(V, taste(V));
      if (t) return t;
    }
    if (V.talk.length) {
      if (WHO(V) === 'pauline' && MODE(V) === 'fare') return say(V, 'yes');
      if (MODE(V) === 'count') return say(V, 'nothing', 'no', 'line', 'yes') || { choose: V.talk[0].id };
      if (MODE(V) === 'last') return say(V, V.mem.last || (V.mem.last = V.pick(['yes', 'no'])));
      return anyAsk(V, 0.3) || bye(V);
    }
    if (V.S.frank.at === 'mickeys' && V.min > 1040) return go(V, den);
    if (does && V.wed && !V.S.did.took && V.min > 1180) {
      const b = burgles(V, { from: V.mem.when || (V.mem.when = V.pick([1200, 1262, 1335])), how: V.mem.how || (V.mem.how = V.pick(['stone', 'coat'])) });
      if (b) return b;
    }
    if (V.S.frank.at !== den) return go(V, den);
    if (V.wed && V.min > 1400) return hand(V, 'sleepout') || wait(V);
    return wait(V, 30);
  }
};
