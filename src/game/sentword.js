// Builds: 2.4.1 C7-03 (a message left: the carrier holds it as told to pass on and tells it at full strength at their next
// meeting, or his own people by telephone the same day).
// LEDGER, the whole game: the system "sentword". HIS OWN WORDS, GOING ROUND. "Tell Rita I will pay for the glass": the
// one he says it to has it word for word, says it to Rita when the two are together (or by telephone, at a decent hour),
// in the second mouth's way (he for I: pieces/folk.js retold, data/retold.json), and Rita then holds it as Ron told her,
// and says it back to Frank as she had it. It is told to nobody else on the way.
import { register, X } from './core.js';
import { G } from '../state.js';
import { hyp } from '../util.js';
import { mkEvent, remember, logLine } from '../events.js';
import { KNOWN } from '../seeing.js';
import { ledgerTalking } from '../ledger.js';
import { byTelephone } from '../gossip.js';
import { regardOf } from './people.js';
import { retoldWords } from './spine.js';
import { RULES } from '../rules.js';
import { PIECE as FOLK } from './pieces/folk.js';
const N = RULES.game.folk.tell,
  GOS = RULES.gossip;
const first = (P) => P.def.name.replace(/^(Father|DS|PC|Mr|Mrs|Miss) /, '').split(' ')[0];
// Is this a word to be taken to somebody? "tell Rita ...", "let Danny know ...", "give Ada a message: ...". Answers
// { to, words } or null. Only for people of the street he can name, and never the one he is talking to.
function wordToTake(text, P) {
  const m = /\b(?:tell|let|give) (father \w+|\w+)(?: suddaby| dunn| kirby)?,?(?: know| a message| word)?(?: that)?[:,]? (.{4,})$/i.exec(text.trim());
  if (!m) return null;
  const who = m[1].toLowerCase().replace(/^father /, ''),
    to = G.named.find((Q) => Q !== P && !Q.dead && !Q.def.police && (first(Q).toLowerCase() === who || Q.def.name.toLowerCase().split(' ').at(-1) === who || Q.id === who));
  return to ? { to, words: m[2].trim() } : null;
}
// He gives it to somebody to take. False when they will not (somebody set against him).
function send(P, to, words) {
  if (regardOf(P) < N.carriesAMessageFromRegard) return false;
  const said = FOLK.fns.retold(words, retoldWords(), N.retoldWords);
  if (!said) return false;
  const E = mkEvent('message', { words: said, own: words.slice(0, words.length), to: to.id, by: P.id, target: undefined });
  remember(P, E, { src: 'self', who: 'tom', sure: 1, heat: 1, rung: KNOWN });
  X('sentword').list.push({ e: E.id, by: P.id, to: to.id, t: Math.round(G.t), told: null });
  logLine(`Gave ${P.def.name} a word for ${to.def.name}: ${said}`, 'talk');
  return true;
}
const about = (P) => P && P.awake && !P.gone && !P.dead && !P.down && P.space !== 'home' && P.space !== 'off';
const together = (A, B) => about(A) && about(B) && A.space === B.space && (A.space !== 'street' || hyp(A.x, A.z, B.x, B.z) <= GOS.withinMetresOnStreet);
function passOn(s, A, B, phone) {
  const E = G.ev[s.e];
  s.told = Math.round(G.t);
  s.phone = !!phone;
  // at full strength: it is his word, given to be passed on, not a story
  const m = remember(B, E, { src: 'told', from: A.id, who: 'tom', sure: 1, heat: 1, hop: 1, rung: KNOWN });
  m.said = false;
  G.transfers.push(Object.assign({ a: A.id, b: B.id, e: E.id, t: Math.round(G.t), z: phone ? 'by telephone' : A.place || '' }, phone ? { phone: 1 } : {}));
  logLine(`${A.def.name} ${phone ? 'rang ' : 'told '}${B.def.name}: "${E.words}."`, 'told');
  if (!phone && A.space === G.tom.space && hyp(A.x, A.z, G.tom.x, G.tom.z) < GOS.tomCatchesThemWithinMetres) ledgerTalking(A, B);
}
register({
  id: 'sentword',
  fresh: () => ({ list: [] }),
  loaded() {
    G.hooks.wordToTake = wordToTake; // the talk (talk.js) asks here
    G.hooks.sendWord = send;
  },
  minute() {
    for (const s of X('sentword').list) {
      if (s.told !== null) continue;
      const A = G.people[s.by],
        B = G.people[s.to];
      if (!A || !B || A.dead || B.dead) continue;
      if (together(A, B)) passOn(s, A, B, false);
      else if (byTelephone(A) && byTelephone(B)) passOn(s, A, B, true);
    }
  },
  hook: { list: () => X('sentword').list },
});
