// One moment of an evening, come to by the words on the buttons, and the page's text on the way there. Used by strangers.mjs.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { HOME } from './load.mjs';
import { begin, step } from '../rules/evening.js';
import { play, placesFrom } from '../play/standin.js';
import { narrate, purseText, clockText } from '../play/tell.js';
const G = JSON.parse(readFileSync(join(HOME, 'play/stage.json'), 'utf8'));
const handLabel = (h, D) => D.words.hands[[h.act, h.on, h.how].filter(Boolean).join('.')] || D.words.hands[[h.act, h.on].filter(Boolean).join('.')] || D.words.hands[h.act] || h.act;
const asText = (l) => (l.kind === 'head' ? '\n' + l.text : l.kind === 'see' ? l.text : l.kind === 'me' ? 'FRANK: ' + l.text : l.who.toUpperCase() + ': ' + (l.how ? '(' + l.how + ') ' : '') + l.text);
export function reach(D, seed, acts) {
  const MEM = { shown: D.numbers.clock.start };
  let r = begin(D, seed), S = r.state, last = r.out.filter((o) => o.do === 'choices').pop();
  const text = [{ kind: 'head', text: clockText(S.min, D) }, { kind: 'see', text: G.intro + ' ' + G.places.mickeys.day }, { kind: 'see', text: purseText(S, D, G) }].concat(narrate(S, S, r.out, D, G, MEM)).map(asText);
  const run = (action) => { S = play(step, S, action, D, (a, b, out) => { text.push(...narrate(a, b, out, D, G, MEM).map(asText)); last = out.filter((o) => o.do === 'choices').pop() || last; }).state; };
  // leaves this one talk; the next, if somebody else speaks to him at once, stays open
  const leave = () => { const t = S.talk && S.talk.who + S.talk.mode; for (let i = 0; i < 9 && S.talk && S.talk.who + S.talk.mode === t; i++) { const c = last.talk.find((x) => x.leave) || last.talk.find((x) => x.says === 'In all evening.') || last.talk.find((x) => /warrant|nothing/i.test(x.says)) || last.talk.find((x) => !x.hands); if (!c) break; run({ choose: c.id }); } };
  for (const a of acts) {
    if (a.startsWith('say:')) run({ say: a.slice(4) });
    else if (a === 'leave') leave();
    else if (a === 'bed') { for (let i = 0; i < 9 && S.min < D.numbers.clock.dayAgain; i++) { if (S.talk) leave(); else if (S.min < D.numbers.clock.sleepFrom) run({ until: D.numbers.clock.sleepFrom }); else run({ bed: true }); } while (S.talk) leave(); }
    else if (/^until \d+/.test(a)) { // until <minute> [who]: waits, and leaves every talk that is not the one wanted
      const [, min, who] = a.split(' ');
      for (let i = 0; i < 60 && S.min < Number(min) && !(who && S.talk && S.talk.who === who); i++) { if (S.talk) leave(); else run({ until: Number(min) }); }
      while (!who && S.talk && !S.over) leave();
    } else {
      const c = S.talk && last.talk.find((x) => x.says.toLowerCase().includes(a.toLowerCase()) || x.id.includes(a)), h = !S.talk && last.hands.find((x) => handLabel(x, D).toLowerCase().includes(a.toLowerCase())), p = placesFrom(S, D).find((x) => x === a);
      if (c) run({ choose: c.id });
      else if (h) run(Object.assign({ hands: h.act }, h.on ? { on: h.on } : {}, h.how ? { how: h.how } : {}));
      else if (p) run({ go: p });
      else throw new Error(`no such thing at ${S.min} (${S.frank.at}${S.talk ? ', ' + S.talk.who + ' ' + S.talk.mode : ''}): ${a} / ${S.talk ? last.talk.map((x) => x.says).join(' | ') : last.hands.map((x) => handLabel(x, D)).join(' | ')}`);
    }
  }
  return { S, text, offer: last };
}
// What comes of it when he says this here: how it was heard, what is answered, and what is no longer as it was.
export function says(D, S, words) {
  const MEM = { shown: S.min }, r = step(S, { say: words }, D), b = r.state, moments = b.moments.slice(S.moments.length).map((m) => (Array.isArray(m) ? m[1] : m.what || m));
  return { state: b, out: r.out, answer: narrate(S, b, r.out, D, G, MEM).map(asText).filter((l) => !l.startsWith('FRANK: ')), unheard: r.out.some((o) => o.do === 'unheard'), asked: !!(b.talk && b.talk.maybe), moments };
}
