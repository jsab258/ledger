// Evenings of the scripted kinds, stopped at a moment, and somebody types: ['said', kind, seed, opening, moment, [sentences]].
// For lines that no kind comes to by choosing. hunt.mjs plays them again; --harvest looks for them.
import { loadData } from './load.mjs';
import { evening, KIND_NAMES } from './players.mjs';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { HOME } from './load.mjs';
import { step } from '../rules/evening.js';
import { play } from '../play/standin.js';
const D = loadData(), R = D.words.reading, kept = {};
// all the moments of one evening at which somebody can be spoken to
function moments(kind, seed, opening) {
  const k = kind + seed + '/' + opening;
  if (kept.k !== k) {
    kept.k = k;
    kept.list = [];
    kept.S = evening(kind, seed, D, { opening, each: (S) => kept.list.push(S) }).S;
  }
  return kept;
}
const says = (S, texts) => { for (const t of texts) { if (!S.talk) break; S = step(S, { say: t }, D).state; } return S; };
export const said = (r) => { const m = moments(r[1], r[2], r[3]); return r[4] === null ? { S: m.S } : m.list[r[4]] && { S: says(m.list[r[4]], r[5]) }; };
// for the lines nobody has a kind for: four things of each shape
const SHAPES = {
  who: ['Who was that, then?', 'Who would know?', 'Who comes in here of a night?', 'Who taught you that?'], when: ['When was that?', 'When does it stop raining here?', 'When did you last laugh?', 'When do they paint the bridge?'],
  where: ['Where would that be?', 'Where do they go in winter?', 'Where did you get that hat?', 'Where does the smoke go?'], why: ['Why is that, then?', 'Why does it smell like that?', 'Why do they do it?', 'Why is the clock slow?'],
  how: ['How does that work?', 'How do they manage it?', 'How did it get so late?', 'How do gulls sleep?'], what: ['What became of it?', 'What is that noise?', 'What would they do with it?', 'What happens to the old ones?'],
  him: ['What is he like with money?', 'Does he sing?', 'Is he always like that?', 'What does he do on Sundays?'], her: ['What is she like with money?', 'Does she sing?', 'Is she always like that?', 'What does she do on Sundays?'],
  you: ['Do you ever sleep?', 'Do you like the sea?', 'Are you any good at cards?', 'Have you ever been to Norway?'], yours: ['What is your favourite colour?', 'Is that your own coat?', 'What was your school like?', 'How are your knees?'],
  me: ['What would you do if you were me?', 'Should I grow a beard?', 'What do I look like to you?', 'Shall I learn to swim?'], can: ['Can you whistle?', 'Could you teach me to knit?', 'Would you sing me something?', 'Can you mend a kettle?'],
  guess: ['Is it always like this?', 'Is there a cinema here?', 'Does it ever snow?', 'Are there seals?'], told: ['The wind has dropped.', 'There was a seal by the steps.', 'They have painted the lamp post.', 'The bus was full of nuns.'],
  plan: ["I'll sleep on that.", "I'll walk round by the church.", "I'm going to learn the trombone.", "I'll buy a hat on Saturday."], meant: ['Tired, or normal, or what?', 'And what does it mean?', 'It was a what?', 'Twelve what?'],
  self: ['I was never any good at this.', 'I once fell in a canal.', 'I like a quiet street.', 'I had porridge.'], ofyou: ['You must have known him for years.', "You needn't go up there.", 'You will be cold by now.', 'You walk a long way of a night.'],
  mewas: ['Was I wrong to come here?', 'Did I say something?', 'Was I too loud?', 'Have I got something on my face?'], howmuch: ['How many of them are there?', 'How long does that take?', 'How far is Norway?', 'How many steps is it?'],
  youdid: ['Did you ever leave here?', 'Did you sleep?', 'Did you ever learn to swim?', 'Did you use to dance?'], whyyou: ['Why did you tell me that?', 'Why do you say that?', 'Why do you stand like that?', 'Why are you whispering?'],
  dead: ['Did Mickey like fish?', 'Did Mickey ever sing?', 'Could Mickey swim?', 'Was Mickey fond of dogs?'], bid: ['Put your hat on.', 'Look at that bird.', 'Mind that puddle.', 'Listen to the wind.']
};
let heap = null;
function typedFor(who, kind) {
  if (!heap) {
    heap = {};
    for (const f of ['one', 'two', 'three', 'said']) for (const l of readFileSync(join(HOME, 'check/ear/strangers/learn', f + '.jsonl'), 'utf8').split('\n')) if (l) { const r = JSON.parse(l); (heap[r.kind] = heap[r.kind] || []).push(r); }
  }
  return (heap[kind] || []).slice().sort((a, b) => (b.who === who) - (a.who === who)).slice(0, 6).map((r) => r.text);
}
const clean = (p) => p.replace(/^[=^]/, '');
// what can be typed to get at a line: the plain words it is known by, and what strangers typed for it
function wordsFor(l) {
  const parts = l.b.split('.'), out = [];
  for (const cut of [parts, parts.slice(1)]) {
    if (!cut.length) continue;
    const [act, about] = cut;
    if (act === 'tail') return about === 'any' || about === 'fair' ? [] : SHAPES[about] || [];
    for (const list of [R.scenes, R.acts]) for (const x of list) if (x.act === act && (act !== 'ask' || x.about === about) && (!x.with || x.with.includes(l.who))) out.push(...x.any.slice(0, 3).map(clean));
    if (act === 'ask') for (const t of R.topics) if (t.about === about || t.id === about) out.push(...t.any.slice(0, 3).map((w) => 'what about ' + clean(w)));
    for (const c of D.words.frank) if (c.a === act && (!about || c.o === about) && [l.who, '*'].includes(c.w)) out.push([].concat(c.t || [])[0]);
    out.push(...typedFor(l.who, act === 'ask' ? 'ask:' + about : act));
  }
  return [...new Set(out.filter(Boolean))].slice(0, 24);
}
export function harvest(L, have, rounds, each, from, more) {
  const found = {}, words = {}, seen = {}, want = (id) => L[id] && !have[id] && !found[id];
  const take = (S, was, r) => { for (const id in S.said) if (want(id) && !(was && was.said[id] !== undefined)) { found[id] = r; each(found); } };
  for (let s = from || 1; s < (from || 1) + rounds; s++) for (const kind of (from || 1) > 1 ? ['prober'].concat(KIND_NAMES) : KIND_NAMES) {
    const o = s % (1 + 1 + 1), m = moments(kind, s, o), list = m.list;
    take(m.S, null, ['said', kind, s, o, null, []]);
    list.forEach((S, i) => {
      if (kept.k !== kind + s + '/' + o) return;
      if (!S.talk) return;
      const who = S.talk.who, mode = S.talk.mode, k = who + mode + (S.talk.n > 1 ? 'later' : 'first') + (S.did.broke ? 'b' : '');
      seen[k] = (seen[k] || 0) + 1;
      if (seen[k] > 12) return;
      for (const id in L) {
        const l = L[id], p = l.b.split('.');
        if (l.who !== who || !want(id) || (p[0] !== mode && D.words.frank.some((f) => (f.m || '').split(' ').includes(p[0])))) continue;
        const tail = l.b.startsWith('tail.'), list = words[id] = words[id] || (l.b === 'tail.any' ? SHAPES.what.concat(SHAPES.who) : l.b === 'tail.fair' ? SHAPES.told : ((more || {})[id] || []).concat(wordsFor(l)));
        for (let w = 0; w < (tail ? 1 : Math.min(list.length, 3)) && want(id); w++) {
          const t = list[(w + seen[k] * 3) % list.length], again = tail ? list.concat(list) : [t, t];
          for (let n = 1, Z = S; n <= again.length && want(id) && Z.talk; n++) { const was = Z; Z = step(Z, { say: again[n - 1] }, D).state; take(Z, was, ['said', kind, s, o, i, again.slice(0, n)]); }
        }
      }
    });
    console.log(kind, s, Object.keys(found).length);
  }
  return found;
}
