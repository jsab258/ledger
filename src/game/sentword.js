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
import { byTelephone, together } from '../gossip.js';
import { regardOf } from './people.js';
import { retoldWords } from './spine.js';
import { RULES } from '../rules.js';
import { PIECE as FOLK } from './pieces/folk.js';
const N = RULES.game.folk.tell,
  GOS = RULES.gossip;
const first = (P) => P.def.name.replace(/^(Father|DS|PC|Mr|Mrs|Miss) /, '').split(' ')[0];
// Is this a word to be taken to somebody? "Tell Rita ...", "Ron, let Hal know ...", "can you give Ada a message: ...".
// It is an order to take a word only when the line opens with it: "don't tell Rita", "if you tell Rita anything", "did
// you tell Rita" and "what did Hal tell Rita" are something else. Answers { to: [people], words } or null. Only for
// people of the street he can name, and never the one he is talking to.
const LEADS = /^(?:(?:please|just|right|now|well|listen|look|aye|ok|okay|then|and|do me a favour|(?:can|could|will|would) you|you (?:can|could)|i want you to|i need you to|ask|\w+(?=,)),? )*(?=(?:tell|let|give) )/i;
function wordToTake(text, P) {
  const line = String(text).replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d"]/g, '').replace(/\s+/g, ' ').trim().slice(0, N.messageLetters),
    m = /^(?<verb>tell|let|give) (?<who>(?:father |mrs |mr )?[a-z]+(?: (?:and|or) [a-z]+)?)(?: (?:suddaby|dunn|kirby|welburn|metcalfe))?(?: from me)?(?:,|:)?(?<know> know| a message| a word| word| the message)?(?: from me)?(?: that)?[:,]? (?<words>\S.+)$/i.exec(line.replace(LEADS, ''));
  if (!m) return null;
  const { verb, who, know, words } = m.groups;
  if ((verb.toLowerCase() !== 'tell' && !know) || /^(what|why|where|who|how|when|about|whether|if|everything|nothing|anything)\b/i.test(words)) return null;
  const to = [];
  for (const n of who.toLowerCase().replace(/^(father|mrs|mr) /, '').split(/ (?:and|or) /)) {
    const Q = G.named.find((R) => R !== P && !R.dead && !R.def.police && (first(R).toLowerCase() === n || R.def.name.toLowerCase().split(' ').at(-1) === n));
    if (!Q) return null; // somebody he cannot name, or the one he is talking to: not a word he can take
    to.push(Q);
  }
  return { to, words: words.trim() };
}
// He gives it to somebody to take. False when they will not (somebody set against him), or there is nothing in it.
function send(P, to, words) {
  if (regardOf(P) < N.carriesAMessageFromRegard) return false;
  const his = FOLK.fns.retold(words, retoldWords(), N.retoldWords, { name: first(P), calls: [first(P), 'boss'], afterAComma: true }),
    said = /^(not )?to [a-z]/i.test(his) ? 'He wants you ' + his[0].toLowerCase() + his.slice(1) : his; // "tell Rita to wait"
  if (!/[a-z0-9]/i.test(said)) return false;
  for (const Q of [].concat(to)) {
    const E = mkEvent('message', { words: said, to: Q.id, by: P.id });
    remember(P, E, { src: 'self', who: 'tom', sure: 1, heat: 1, rung: KNOWN });
    X('sentword').list.push({ e: E.id, by: P.id, to: Q.id, t: Math.round(G.t), told: null });
    logLine(`Gave ${P.def.name} a word for ${Q.def.name}: ${said}`, 'talk');
  }
  return true;
}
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
  whileAway: ['minute'],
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
