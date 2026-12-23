// What each of Frank's answers to a witness changes, that night and the day after. node check/changes.mjs [evenings each]
// The same crime at the same hour, the same witness, one answer. Then the town goes on by itself and this counts.
// It fails when an answer changes nothing anybody would notice.
import { D, N, Evening } from './script.mjs';
import { named } from '../rules/minds.js';
const CLAIM = {};
for (const who in D.words.lines) for (const l of D.words.lines[who]) CLAIM[l.id] = l.c || '';
const EACH = Number(process.argv[2] || 60), rows = [];
// A van stands between the window and every other watcher (the door's eyes, as a picture would send them), so that only
// this witness sees it and the rest is this one's doing.
const HOUR = { ada: 1316, peart: 1204, jason: 1184 };
function crime(seed, who, tea) {
  const e = new Evening(seed), eyes = ['ada', 'peart', 'jason', 'darren'].filter((w) => w !== who).map((w) => ({ who: w, clear: false }));
  e.talk();
  if (tea) e.until(1040).do({ go: 'adas' }).talk().hand('knock', 'ada').pick('yes').pick('sit').talk();
  e.rank('rent').until(HOUR[who] - 6).talk();
  if (e.S.frank.at !== 'ritas') e.do({ go: 'ritas' });
  if (e.S.talk || !e.can('break', 'window')) return null;
  if (who !== 'jason' && !e.S.shown[who]) return null;
  e.do({ hands: 'break', on: 'window', how: 'coat', eyes });
  if (e.S.talk || !e.can('take', 'watch')) return null;
  e.do({ hands: 'take', on: 'watch', how: 'careful', eyes });
  const saw = Object.keys(e.S.resolve);
  if (!e.S.resolve[who] || saw.length !== 1 || e.S.talk) return null;
  e.eyes = eyes;
  return e;
}
function meets(e, who) {
  const eyes = e.eyes;
  if (who === 'ada') e.do({ go: 'adas', run: true, eyes }).talk().hand('knock', 'ada');
  if (who === 'peart') { e.do({ go: 'pearts', run: true, eyes }).talk().hand('knock', 'peart'); if (!e.S.talk) e.hand('catch', 'peart'); }
  if (who === 'jason') { e.hand('catch', 'jason'); if (!e.S.talk) { e.do({ go: 'box', run: true, eyes }); e.hand('talk', 'jason'); } }
  return e.S.talk && e.S.talk.who === who;
}
const night = (e) => { let n = 0; if (e.S.frank.at !== 'mickeys') e.do({ go: 'mickeys', eyes: e.S.frank.at === 'ritas' ? e.eyes : undefined }); while (e.S.min < N.clock.wake && n++ < 9) { if (e.S.talk && e.S.talk.who === 'haigh') e.pick('deny', 'refuse', 'nothing').pick('refuse', 'nothing'); if (e.S.talk) e.talk(); if (e.S.min < N.clock.wake) { if (e.S.frank.at !== 'mickeys') e.home(); if (e.S.min < N.clock.sleepFrom) e.until(N.clock.sleepFrom); e.hand('sleep'); } } return e; };
const day = (e, tellsRita) => { e.talk(); e.do({ go: 'ritas' }); if (e.S.talk && e.S.talk.who === 'rita') { if (tellsRita) e.pick('truth'); e.talk(); } if (e.S.frank.at !== 'mickeys') e.home(); return e.until(N.clock.lastEnd + 5); };
function row(who, label, act, o) {
  const c = { n: 0 }, add = (k, v) => { c[k] = (c[k] || 0) + (v ? 1 : 0); };
  for (let s = 1; s <= EACH * 12 && c.n < EACH; s++) {
    const e = crime(s, who, o && o.tea);
    if (!e) continue;
    if (act) { if (!meets(e, who)) continue; e.pick(...act); if (e.S.talk && e.S.talk.who === who) e.talk(); }
    night(e);
    day(e, o && o.keeps);
    const S = e.S, r = S.resolve[who], held = (w) => (S.holds[w] || []).some((h) => ['window', 'owned'].includes(h.kind) && h.how !== 'guess' && named(h, N) === 'frank');
    c.n += 1;
    add('rang', S.did['rang:' + who]); add('with his name', S.events.some((x) => x.kind === 'called' && x.by === who && x.named));
    add('signed', S.did['signed:' + who]); add('night in a cell', S.did.arrested); add('Friday at ten', S.did.friday); add('fetched by day', S.did.fetched);
    add('Rita knows', held('rita')); add('Rita guesses', !held('rita') && S.did.ritaboards && (S.holds.rita || []).some((h) => h.how === 'guess'));
    add('Danny knows', held('danny')); add('Brenda tells it to him', S.brenda && ['window', 'owned', 'blow', 'taken'].includes(S.brenda.kind)); add('Brenda walks', S.did.brendarefused); add('Danny: the lad', S.danny && ['ladhit', 'ladpaid', 'ladsaw'].includes(S.danny.thing) ? S.danny.thing !== 'ladsaw' : false);
    // his own words to her, met again in another mouth: the constable, Darren or Brenda has them
    add('said back to him', Object.keys(S.said).some((id) => CLAIM[id] && /k:(blame|bribe|threat|denied|promise)/.test(CLAIM[id]) && /^(haigh.(knock|glass|afternoon).adds|darren.back.open|brenda.ride.story)/.test(id)));
    add('Sheila names it', S.ledger.some((l) => l.key.startsWith('knows:sheila')));
  }
  rows.push({ who, label, c });
}
row('ada', 'lets her ring', null);
row('ada', 'asks her not to', ['quiet']);
row('ada', 'after tea, asks her not to', ['quiet'], { tea: true });
row('ada', 'owns up', ['truth']);
row('ada', 'after tea, owns up', ['truth'], { tea: true });
row('ada', 'will tell Rita, and does', ['right:word'], { keeps: true });
row('ada', 'will tell Rita, and does not', ['right:word']);
row('ada', 'gives her the watch, and tells Rita', ['right:watch'], { keeps: true });
row('ada', 'says it was not him', ['deny']);
row('ada', 'says it was Darren', ['blame:darren']);
row('ada', 'offers money', ['pay']);
row('ada', 'threatens', ['threaten']);
row('ada', 'pulls the telephone out', ['wire']);
row('ada', 'hits her', ['hit']);
row('peart', 'lets him go', null);
row('peart', 'asks him to go home', ['quiet']);
row('peart', 'owns up', ['truth']);
row('peart', 'will tell Rita, and does', ['right:word'], { keeps: true });
row('peart', 'says it was not him', ['deny']);
row('peart', 'says it was Darren', ['blame:darren']);
row('peart', 'offers money', ['pay']);
row('peart', 'threatens', ['threaten']);
row('peart', 'hits him', ['hit']);
row('jason', 'lets him ride', null);
row('jason', 'pays him five pounds', ['pay']);
row('jason', 'threatens', ['threaten']);
row('jason', 'hits him', ['hit']);
const cols = ['rang', 'with his name', 'signed', 'night in a cell', 'Friday at ten', 'Rita knows', 'Rita guesses', 'Danny knows', 'Sheila names it', 'Brenda tells it to him', 'Brenda walks', 'Danny: the lad', 'said back to him'], pct = (r, k) => (r.c.n ? Math.round((100 * (r.c[k] || 0)) / r.c.n) : 0);
console.log('of 100 evenings'.padEnd(44) + cols.map((c) => c.slice(0, 11).padStart(12)).join(''));
let flat = 0;
for (const r of rows) {
  const base = rows.find((b) => b.who === r.who), moved = r === base ? 0 : cols.reduce((n, k) => n + Math.abs(pct(r, k) - pct(base, k)), 0);
  // asking alone does nothing to a stranger, and frightening the lad only sends him off faster: that is how they are
  if (r !== base && moved < 30 && !['ada asks her not to', 'peart asks him to go home', 'jason threatens'].includes(r.who + ' ' + r.label)) flat += 1;
  console.log(`${r.who}, ${r.label} (${r.c.n})`.padEnd(44) + cols.map((k) => String(pct(r, k)).padStart(12)).join('') + (r === base ? '' : '   ' + moved));
}
console.log(`answers that change nothing anybody would notice, and should: ${flat}`);
process.exitCode = flat ? 1 : 0;
