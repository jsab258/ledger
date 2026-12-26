// Each of Frank's answers to a witness, with everything the rule can make of it, and the line she has for it.
// node check/answers.mjs    fails when an answer the rule can give has only a general line, or none.
import { loadData } from './load.mjs';
import { reached } from '../rules/witness.js';
const D = loadData(), N = D.numbers, W = N.word, out = [];
let thin = 0, all = 0;
const made = new Set();
// the most either can like him by then: tea at Ada's, a hand with Peart's board
const MOST = { ada: N.people.ada.regard + W.tea, peart: N.people.peart.regard + W.smallKindness }, DEEDS = ['window', 'blow', 'self']; // after the wire she does not open
for (const who of ['ada', 'peart']) for (const deed of DEEDS) for (const mode of ['door', 'toolate', 'morning']) {
  for (const act of ['quiet', 'truth', 'sorry', 'pay', 'threaten', 'deny', 'blame', 'right']) {
    const hows = new Set(), P = N.people[who], self = deed === 'self', most = self ? MOST[who] - W.blowCosts + W.smallKindness : MOST[who];
    for (let regard = -1; regard <= most + 0.001; regard += 0.05) for (const rung of [N.sight.knownRung, N.sight.knownRung - 1]) for (const truth of act === 'quiet' ? [false] : [false, true]) for (const watch of [false, true]) for (const threatened of [false, true]) for (const menace of [N.report.menace, N.report.menaceAfterBlow]) for (const weeks of [0, 1, 4]) {
      // had he owned it with her liking him more than this she would have been stopped already, and not be asked again
      if (act === 'sorry' && truth && regard > (mode === 'morning' ? W.stopsFrom - W.truthAdds - 0.06 : W.waitsFrom - W.truthAdds - W.failedCosts)) continue;
      const res = reached({ who, act: act === 'quiet' ? 'ask' : act, stage: mode === 'morning' ? 'morning' : 'night', rung, regard, nerve: P.nerve, law: P.law, greed: P.greed, serious: N.report[deed === 'window' ? 'theft' : 'assault'], self, menace, weeks, truth, sorry: false, blow: deed !== 'window', handsWatch: watch, waitsFrom: who === 'peart' ? W.peartWaitsFrom : W.waitsFrom, threatened }, N);
      hows.add(res.caught ? 'caught' : res.name === 'loses' ? 'loses' : mode === 'toolate' && res.tonight !== 'goes' && act !== 'threaten' ? 'toldalready' : res.signs === 'if' ? 'if' : res.tonight);
    }
    if (act === 'right' && deed === 'blow') hows.add('gone'); // whom he struck is not there to be told (stillThere in scenes_street.js)
    for (const how of hows) {
      all += 1;
      for (const m of [mode, 'door']) made.add([who, m, act, how, deed].join('.'));
      const beats = [`${mode}.${act}.${how}`, `door.${act}.${how}`, `${mode}.${act}`, `door.${act}`, `door.${how}`, act, 'door.enough'];
      const are = self ? ['deed:self', 'deed:blow'] : ['deed:' + deed]; // to the one he struck it is a blow, and hers
      const ok = (l) => !(l.if || '').split(' ').some((c) => (c.startsWith('deed:') && !are.includes(c)) || (c.startsWith('!deed:') && are.includes(c.slice(1)))) && (!self || (l.if || '').includes('deed:self'));
      const own = (l) => deed === 'window' || !(l.c || '').includes('k:owned');
      let at = -1, line = null;
      for (let i = 0; i < beats.length && !line; i++) { line = D.words.lines[who].find((l) => l.b === beats[i] && ok(l) && own(l)); at = i; }
      const good = line && (at < 2 || (how === 'toldalready' && at === 4));
      if (!good) thin += 1;
      if (!good || process.env.ALL) out.push(`${good ? '   ' : 'THIN'} ${who} ${deed} ${mode} ${act} -> ${how}: ${line ? line.id + '  ' + line.t.slice(0, 80) : 'nothing'}`);
    }
  }
}
for (const who of ['ada', 'peart']) for (const l of D.words.lines[who]) {
  const m = l.b.match(/^(door|toolate|morning)\.(quiet|truth|sorry|pay|threaten|deny|blame|right)\.(\w+)$/);
  if (m && !DEEDS.some((d) => !(l.if || '').includes('!deed:' + d) && (!/(^| )deed:/.test(l.if || '') || (l.if || '').includes('deed:' + d)) && made.has([who, m[1], m[2], m[3], d].join('.')))) { thin += 1; out.push('NEVER ' + l.id + ': the rule cannot give this answer'); }
}
console.log(out.join('\n'));
console.log(`${all} answers a witness can give, ${thin} with only a general line`);
process.exitCode = thin ? 1 : 0;
