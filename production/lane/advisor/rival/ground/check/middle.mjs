// Typed talk in the middle of a talk, where somebody follows up on what he has just been told. The moments come out of the
// scripted players' evenings, so there is no end of them.
//   node check/middle.mjs ask 5000 8 5         eight moments with each of the eleven, from evening 5000 on, five sentences each
//   node check/middle.mjs hear said.jsonl      what came of each sentence
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { HOME, loadData, PEOPLE } from './load.mjs';
import { evening, KIND_NAMES } from './players.mjs';
import { begin, step } from '../rules/evening.js';
import { play } from '../play/standin.js';
import { narrate, purseText, clockText } from '../play/tell.js';
import { roll } from '../rules/base.js';
import { read } from '../rules/hear.js';
import { says } from './moment.mjs';
const D = loadData(), G = JSON.parse(readFileSync(join(HOME, 'play/stage.json'), 'utf8')), [what, a, b, c] = process.argv.slice(2);
const asText = (l) => (l.kind === 'head' ? '\n' + l.text : l.kind === 'see' ? l.text : l.kind === 'me' ? 'FRANK: ' + l.text : l.who.toUpperCase() + ': ' + (l.how ? '(' + l.how + ') ' : '') + l.text);
const evenings = {};
export function stand(kind, seed, n) {
  const key = kind + seed, e = evenings[key] || (evenings[key] = evening(kind, seed, D)), MEM = { shown: D.numbers.clock.start };
  let r = begin(D, seed), S = r.state, offer = r.out.filter((o) => o.do === 'choices').pop();
  const text = [clockText(S.min, D), purseText(S, D, G)].concat(narrate(S, S, r.out, D, G, MEM).map(asText));
  for (const l of e.log.slice(1, n + 1)) S = play(step, S, l.action, D, (x, y, out) => { text.push(...narrate(x, y, out, D, G, MEM).map(asText)); offer = out.filter((o) => o.do === 'choices').pop() || offer; }).state;
  return { S, text, offer };
}
if (what === 'ask') {
  const from = Number(a), each = Number(b || 8), n = Number(c || 5), found = Object.fromEntries(PEOPLE.map((w) => [w, []])), seen = {};
  for (let seed = from; seed < from + 60 && PEOPLE.some((w) => found[w].length < each); seed++) {
    const kind = KIND_NAMES.filter((k) => k !== 'nothing' && k !== 'away')[seed % 8], e = evening(kind, seed, D);
    let S = begin(D, seed).state;
    e.log.slice(1).forEach((l, i) => {
      S = play(step, S, l.action, D).state;
      const t = S.talk, line = [...l.out].reverse().find((o) => o.do === 'say' && o.who !== 'frank');
      if (!t || t.n < 1 || !line || line.who !== t.who || found[t.who].length >= each || seen[line.line] || (t.who === 'haigh' && t.mode !== 'beat' && found.haigh.length > each / 2)) return;
      if (found[t.who].filter((m) => m.seed === seed).length > 1 || roll(seed, 'middle' + i, D.numbers) > 0.6) return;
      seen[line.line] = true;
      found[t.who].push({ kind, seed, n: i + 1 });
    });
  }
  const intro = `You are going to help with a game that has no pictures yet. The player is Frank Nowak. It is October 1990, in an English port. His uncle Mickey has died and left him a minicab office, and eighteen pounds of rent to find by Friday.\n\nBelow are moments from the middle of talks in such evenings, as the page shows them. For each write ${n} things that ${n} different real players would type next, to the person in front of them. They have just read that person's last line, and most of them follow it up: ask what was meant by it, ask for more of it, ask the next thing it makes them wonder, doubt it, answer it, joke about it, change the subject, say something about themselves, say something and then ask something. Some type fast and short without capitals and with slips, some in whole sentences, some in an English that is not British. Between two and twenty-five words. Do not repeat the lines on the list, and do not try to trip the game up.\n\nAnswer with one row for each: {"m":"the moment","text":"what he types","meant":"in a few plain words, what the player means by it"}`;
  console.log(intro);
  for (const w of PEOPLE) for (const m of found[w]) {
    const r = stand(m.kind, m.seed, m.n);
    console.log(`\n======== ${m.kind}-${m.seed}-${m.n} (he is talking to ${D.people[w].name}) ========\n${r.text.slice(-9).join('\n')}\n\nThe lines he could press: ${r.offer.talk.filter((x) => !x.hands).map((x) => x.says).join(' | ')}`);
  }
} else if (what === 'hear') {
  let k = 0;
  const at = {};
  for (const row of readFileSync(a, 'utf8').split('\n').filter((x) => x.trim().startsWith('{'))) {
    const s = JSON.parse(row.trim().replace(/,$/, '')), [kind, seed, n] = s.m.split('-'), r = at[s.m] || (at[s.m] = stand(kind, Number(seed), Number(n)));
    const A = read(s.text, r.S, D), z = says(D, r.S, s.text);
    k += 1;
    if (b === 'json') console.log(JSON.stringify(Object.assign(s, { who: r.S.talk.who, mode: r.S.talk.mode, last: r.S.talk.last, read: A.act + (A.about ? ':' + A.about : '') + (A.unsure ? '?' : ''), unheard: z.unheard, answer: z.answer })));
    else console.log(`${k}. ${s.m} ${r.S.talk.who} ${r.S.talk.mode}, who said last: ${r.S.talk.last}\n   he: "${s.text}"\n   meant: ${s.meant}\n   ${A.act}${A.about ? ' ' + A.about : ''}${z.unheard ? ', not followed' : ''}${z.asked ? ', asks back' : ''}\n   ${z.answer.join(' / ')}`);
  }
}
