// A rule file knows no picture, no page, no clock and no chance. This check reads every file in rules/ and fails when one
// does; it also runs whole evenings with every such thing taken away, and with them twice, to see the same evening twice.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
import { HOME, loadData, ruleFiles } from './load.mjs';
import { bundle } from './bundle.mjs';
const bad = [];
// the code without its comments, strings and patterns
export function bare(src) {
  let out = '', i = 0, last = '';
  while (i < src.length) {
    const c = src[i], d = src[i + 1];
    if (c === '/' && d === '/') { while (i < src.length && src[i] !== '\n') i += 1; continue; }
    if (c === '/' && d === '*') { i = src.indexOf('*/', i) + 2; continue; }
    if (c === '\'' || c === '"' || c === '`') {
      let j = i + 1;
      while (src[j] !== c) j += src[j] === '\\' ? 2 : 1;
      out += '""'; last = '"'; i = j + 1; continue;
    }
    if (c === '/' && /[(,=:!&|?;{}\n[]/.test(last)) {
      let j = i + 1, set = false;
      while (src[j] !== '/' || set) { if (src[j] === '\\') j += 1; else if (src[j] === '[') set = true; else if (src[j] === ']') set = false; j += 1; }
      i = j + 1; while (/[a-z]/.test(src[i])) i += 1;
      out += '/x/'; last = '/'; continue;
    }
    out += c;
    if (!/\s/.test(c)) last = c;
    i += 1;
  }
  return out;
}
const OUTSIDE = ['document', 'console', 'setTimeout', 'setInterval', 'requestAnimationFrame', 'performance', 'Date', 'fetch', 'XMLHttpRequest', 'require', 'process', 'navigator', 'localStorage', 'sessionStorage', 'THREE', 'canvas', 'Canvas', 'Audio', 'globalThis', 'self', 'alert', 'crypto', 'structuredClone', 'Intl', 'WebAssembly', 'eval', 'Function', 'async', 'await', 'Promise', 'innerHTML', 'querySelector', 'addEventListener', 'colour', 'color', 'mesh', 'camera', 'pixel', 'sprite', 'texture'];
const names = {};
for (const f of ruleFiles()) {
  const src = readFileSync(join(HOME, 'rules', f), 'utf8'), code = bare(src);
  code.split('\n').forEach((line, n) => {
    for (const w of OUTSIDE) if (new RegExp('(^|[^.\\w$])' + w + '\\b(?!\\s*:)').test(line)) bad.push(`${f}:${n + 1}: ${w}`);
    if (/Math\.random/.test(line)) bad.push(`${f}:${n + 1}: Math.random`);
    if (/toLocale|localeCompare/.test(line)) bad.push(`${f}:${n + 1}: depends on where it runs`);
    for (const m of line.matchAll(/(?<![\w$.])(\d+(?:\.\d+)?)(?![\w$])/g)) if (m[1] !== '0' && m[1] !== '1') bad.push(`${f}:${n + 1}: the number ${m[1]} belongs in data/numbers.json`);
  });
  for (const m of src.matchAll(/^import[^;]*from\s+'([^']+)';/gm)) if (!/^\.\/[a-z_]+\.js$/.test(m[1])) bad.push(`${f}: takes from outside the rules: ${m[1]}`);
  for (const m of code.matchAll(/^(?:export )?(?:const|let|function) ([\w$]+)/gm)) {
    if (names[m[1]]) bad.push(`${f}: the name ${m[1]} is also used in ${names[m[1]]} (one bundle must hold them all)`);
    names[m[1]] = f;
  }
}
// what a file uses of another it must also ask for: in one bundle a missing import would go unseen
for (const f of ruleFiles()) {
  const src = readFileSync(join(HOME, 'rules', f), 'utf8'), code = bare(src), asked = new Set([...src.matchAll(/^import \{([^}]*)\}/gm)].flatMap((m) => m[1].split(',').map((x) => x.trim().split(' as ').pop())));
  for (const m of code.replace(/^\s*[\w$]+\([^()]*\) \{$/gm, '').matchAll(/(?<![\w$.])([\w$]+)\(/g)) if (names[m[1]] && names[m[1]] !== f && !asked.has(m[1]) && !new RegExp('(const|let|function|\\(|,|=>) *' + m[1].replace('$', '\\$') + ' *(=|\\)|,)').test(code)) bad.push(`${f}: uses ${m[1]} of ${names[m[1]]} without asking for it`);
}
// run with nothing there but the language itself
const code = bundle(ruleFiles().map((f) => 'rules/' + f)) + '\nresult = { begin, step, save, load };';
const run = () => {
  const box = vm.createContext({ result: null });
  vm.runInContext('delete globalThis.Date; Math.random = () => { throw new Error("chance"); }; delete globalThis.WebAssembly;', box);
  vm.runInContext(code, box);
  return box.result;
};
const D = loadData(), A = run(), B = run();
let steps = 0;
for (let seed = 1; seed <= 6; seed++) {
  const a = A.begin(D, seed), b = B.begin(D, seed);
  let S = a.state, T = b.state, n = 0;
  while (!S.over && n < 900) {
    const c = a.out.concat().reverse().find((o) => o.do === 'choices'), t = (a.last || c).talk;
    const input = t.length ? { choose: t[(n * seed) % t.length].id } : (a.last || c).hands.length && n % 3 === 0 ? { hands: (a.last || c).hands[n % (a.last || c).hands.length].act, on: (a.last || c).hands[n % (a.last || c).hands.length].on, how: (a.last || c).hands[n % (a.last || c).hands.length].how } : n % 5 === 1 ? { frank: { at: ['rank', 'ritas', 'adas', 'mickeys', 'box'][(n + seed) % 5] } } : S.trip && S.trip.going ? { arrived: 'sisters' } : { time: 40 };
    const before = JSON.stringify(S), r = A.step(S, input, D), q = B.step(T, input, D);
    if (JSON.stringify(S) !== before) bad.push('step changed the state it was given');
    if (JSON.stringify(r.state) !== JSON.stringify(q.state)) bad.push('the same evening came out two ways, seed ' + seed + ' step ' + n);
    if (n % 7 === 0) {
      const kept = A.load(A.save(r.state));
      if (JSON.stringify(kept) !== JSON.stringify(r.state)) bad.push('save and load changed something');
      S = kept;
    } else S = r.state;
    T = q.state;
    a.last = r.out.concat().reverse().find((o) => o.do === 'choices') || a.last;
    n += 1;
    steps += 1;
  }
  if (!S.over) bad.push('seed ' + seed + ' did not end in ' + n + ' steps');
}
for (const b of bad.slice(0, 60)) console.log('  ' + b);
console.log(`${ruleFiles().length} rule files, ${Object.keys(names).length} names, ${steps} steps with nothing but the language: ${bad.length} faults`);
process.exitCode = bad.length ? 1 : 0;
