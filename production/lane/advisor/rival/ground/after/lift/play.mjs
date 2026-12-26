// Plays the evening through with the window of one place put in, and prints what Frank sees and hears, in order.
// node after/lift/play.mjs pearts [seed]
import { loadData, HOME } from '../../check/load.mjs';
import { begin, step } from '../../rules/evening.js';
import { play } from '../../play/standin.js';
import { narrate, opening, ledgerText, sees, clockText } from '../../play/tell.js';
import { chain } from '../../rules/minds.js';
import { rowAt } from '../../rules/breakins.js';
import { readFileSync } from 'node:fs';
const D = loadData(), G = JSON.parse(readFileSync(HOME + '/play/stage.json', 'utf8')), place = process.argv[2] || 'pearts', seed = Number(process.argv[3] || 3), row = rowAt(D, place), owner = row.owner;
const r0 = begin(D, seed, { open: ['ritas', 'pearts', 'adas'].filter((p) => rowAt(D, p)) });
let S = r0.state, last = r0.out;
const text = [], mem = { shown: 0 }, bare = new Set(), stand = [];
const N = (w) => D.people[w].name, thing = row.says ? row.says[row.thing] : row.thing;
const say = (l) => text.push(l.kind === 'head' ? '\n' + l.text : l.kind === 'say' ? `  ${l.who}: ${l.text}` : l.kind === 'me' ? `  FRANK: ${l.text}` : '  ' + l.text);
opening(S, D, G).forEach(say);
// what the plain page has no sentence for is told in the rules' own bare words, in square brackets, and counted
function plainly(before, S1, out) {
  const told = narrate(before, S1, out, D, G, mem);
  const ph = new Set(out.filter((o) => o.do === 'say' && o.line && o.line.startsWith(place + '.')).map((o) => o.text));
  for (const l of told) {
    if (l.kind === 'see' && S1.did.broke && /torch at the pawnshop/.test(l.text)) { text.push('  [Brian Haigh shines his torch on the glass.]'); bare.add('haigh shines his torch on the glass'); }
    else say(ph.has(l.text) ? Object.assign({}, l, { who: '(stand-in) ' + l.who }) : l);
  }
  for (const o of out) {
    if (o.do === 'say' && o.line && o.line.startsWith(place + '.')) stand.push(o.line);
    if (o.do === 'thing' && G.thing[o.thing + '=' + o.is] === undefined) { text.push(`  [${o.thing}: ${o.is}]`); bare.add(o.thing + ' ' + o.is); }
    if (o.do === 'person' && sees(S1, D, o.who) && !Object.keys(G.person).some((k) => k.startsWith(o.who + '|' + o.what)) && o.what !== 'talks to' && !S1.frank.asleep) { text.push(`  [${N(o.who)} ${o.what}${o.to && D.people[o.to] ? ' ' + N(o.to) : ''}.]`); bare.add(o.who + ' ' + o.what); }
  }
}
plainly(S, S, last);
const one = (a) => { const was = S, r = play(step, S, a, D, (x, y, out) => plainly(x, y, out)); S = r.state; last = r.out; return was; };
const choices = () => (last.filter((o) => o.do === 'choices').pop() || step(S, { time: 0 }, D).out.filter((o) => o.do === 'choices').pop() || { talk: [], hands: [] });
const F = Object.fromEntries(D.words.frank.map((f) => [f.id, f]));
// what he picks in each talk, in order of liking; anything else he takes his leave
const PLAN = JSON.parse(process.argv[4] || 'null') || {
  'pauline fare': ['yes'], 'ada evening': ['later'], 'ron want': ['want'], 'darren debt': ['keep'], 'pauline last': ['yes'],
  [owner + ' step']: ['deny'], [owner + ' street']: ['truth', 'sorry', 'quiet'], [owner + ' door']: ['truth', 'sorry', 'quiet'], 'ada door': ['quiet', 'truth'], 'peart door': ['quiet', 'truth'], 'peart street': ['quiet', 'truth'], 'haigh glass': ['deny'], 'haigh knock': ['deny'], 'haigh afternoon': ['deny'],
  [owner + ' boards']: ['truth', 'give', 'glass', 'oweglass', 'help'], [owner + ' morning']: ['truth', 'sorry'], [owner + ' after']: ['truth', 'sorry'], 'brenda ride': ['deny', 'whotold', 'correct'], 'danny counter': ['truth', 'take'], 'sheila morning': ['truth'], 'sheila count': ['line', 'yes', 'nothing'], 'pauline idle': ['yes'], 'ron door': ['ask', 'yes'], 'ron idle': ['yes'], 'rita idle': ['ask'], 'jason saw': ['quiet']
};
let menuSeen = {};
function talks() {
  let n = 0;
  while (S.talk && n++ < 14) {
    const c = choices().talk, key = S.talk.who + ' ' + S.talk.mode, want = PLAN[key] || [], used = (menuSeen[key] = menuSeen[key] || { did: new Set(), all: new Set() });
    c.forEach((x) => used.all.add(x.says));
    let x = null;
    for (const a of want) if (!x) x = c.find((y) => F[y.id].a === a && !used.did.has(y.id));
    x = x || c.find((y) => y.leave) || c.find((y) => ['nothing', 'blank', 'notsale'].includes(F[y.id].a)) || c[c.length - 1];
    used.did.add(x.id);
    if (!x.words) text.push(`  (He: ${x.says})`);
    one({ choose: x.id });
  }
}
const until = (m) => { let g = 0; while (S.min < m && !S.over && g++ < 400) { talks(); if (S.min < m && !S.over) one({ until: m }); } talks(); };
const go = (p, run) => { talks(); if (S.frank.at !== p && !S.over) one({ go: p, run }); talks(); };
const hand = (act, on, how) => { const h = choices().hands.find((x) => x.act === act && (!on || x.on === on) && (!how || x.how === how)); if (!h) return text.push(`  (He cannot: ${act} ${on || ''})`); one(Object.assign({ hands: act }, h.on ? { on: h.on } : {}, h.how ? { how: h.how } : {})); };
until(1100); go('rank'); until(1145); go('mickeys'); until(1290);
text.push('\n---- He goes over to ' + D.street.places[place].name + ' ----'); go(place);
text.push('  (He puts the window in.)'); hand('break', 'window', 'stone');
if (!S.talk) { text.push('  (He reaches in.)'); hand('take', row.thing, 'straight'); }
talks(); go('rank', true); until(S.min + 3);
// whoever is setting off to ring can still be spoken to
for (const w of ['ada', 'peart']) if (S.resolve[w] && ['means', 'waits', 'going'].includes(S.resolve[w].stage)) { go(w + 's'); if (!S.talk) hand('knock', w); talks(); }
go('mickeys'); until(1400); talks(); if (S.min < 1800 && S.frank.at === 'mickeys') hand('sleep'); talks();
until(1940); go(place); if (!S.talk) hand(['ada', 'peart'].includes(owner) ? 'knock' : 'talk', owner); talks();
if (choices().hands.some((h) => h.act === 'giveback')) { hand('giveback', row.thing); talks(); }
go('ritas'); talks(); if (choices().hands.some((h) => h.act === 'talk' && h.on === 'rita')) { hand('talk', 'rita'); talks(); }
go('mickeys'); until(2100); talks(); until(2200); until(2405); talks(); until(2475); let g = 0; while (!S.over && g++ < 20) { talks(); one({ until: S.min + 10 }); }
text.push('\n---- His Ledger ----'); for (const l of ledgerText(S, D)) text.push(`  ${l.time}${l.ink ? '' : ' (pencil)'}${l.struck ? ' (struck out)' : ''}  ${l.text}`);
text.push('\n---- Who holds that window, and from whom ----');
const how = { saw: 'saw it', heard: 'heard it', found: 'came on it', party: 'was there', told: 'was told', guess: 'worked it out' };
for (const who in S.holds) for (const h of S.holds[who]) if (['window', 'owned'].includes(h.kind)) text.push(`  ${clockText(h.min, D)}  ${N(who)} (${h.kind === 'owned' ? 'that he owned up' : 'the window'}${h.by === 'frank' ? ', by Frank' : h.by ? ', by ' + N(h.by) : ', no name'}${h.slots.took ? ', took: ' + h.slots.took : ''}): ` + chain(S, who, h.id).steps.map((s) => N(s.who) + ' ' + how[s.how] + (s.how === 'told' ? ' by ' + N(s.from) : '')).join('; '));
text.push('\n---- Counted ----', `  Written beats that rest on the window, tried and left unsaid because every line in them names another place: ${(S.unsaid || []).length}`, ...(S.unsaid || []).map((u) => '    ' + u), `  Stand-in lines said: ${stand.length}`, ...stand.map((u) => '    ' + u), `  Things the plain page has no sentence for: ${bare.size}`, ...[...bare].map((u) => '    ' + u), `  Faults (a line claimed what its speaker does not hold): ${S.faults.length}`, ...S.faults.map((f) => '    ' + JSON.stringify(f)), '  Offered to Frank in the talks about it:', ...Object.entries(menuSeen).filter(([k]) => /step|street|door|boards|morning|knock|glass|afternoon|after/.test(k)).map(([k, v]) => '    ' + k + ': ' + [...v.all].join(' / ')));
console.log(text.join('\n'));
