// How often the rules name one person, one place or one thing outright. node after/lift/count.mjs [git revision]
import { execSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { HOME } from '../../check/load.mjs';
const rev = process.argv[2], get = (f) => (rev ? execSync(`git show ${rev}:rules/${f}`, { cwd: HOME, encoding: 'utf8', maxBuffer: 1 << 26 }) : readFileSync(HOME + '/rules/' + f, 'utf8'));
const files = (rev ? execSync(`git ls-tree --name-only ${rev} rules/`, { cwd: HOME, encoding: 'utf8' }).trim().split('\n').map((x) => x.slice(6)) : readdirSync(HOME + '/rules')).filter((f) => f.endsWith('.js'));
const PEOPLE = 'sheila ada peart pauline rita darren ron jason haigh danny brenda'.split(' '), PLACES = 'mickeys rank laveracks quay adas pearts ritas lane box sisters fairview station lockups way'.split(' ');
const code = (s) => s.split('\n').map((l) => l.replace(/^\s*\/\/.*$/, '').replace(/\s\/\/ .*$/, '')).join('\n');
const sum = { people: 0, places: 0 }, per = {}, crime = {};
// what ties the crime to Rita's: her window, the watch as the thing taken, the one record of the deed, her finding it, boarding it, guessing
const CRIME = /'ritas'|'ritaWindow'|'ritaLamp'|things\.(?:deed|window|brokeAt|how|lamp|watch)\b|\bT\.(?:window|watch)\b|\bW\.(?:window|watch|how|lamp|brokeAt)\b|'watch'|ritaFinds|ritaThinks|ritaLearnt|ritaBack|ritaRings\b|strikeRita|'owed:rita'|'owed\.rita'|'promise'\s*:\s*'rita'|=== 'rita'|'rita\?/g;
for (const f of files) {
  const s = code(get(f)), n = (list) => [...s.matchAll(/'([a-z]+)'/g)].filter((m) => list.includes(m[1])).length;
  const a = n(PEOPLE), b = n(PLACES), c = [...s.matchAll(CRIME)].length;
  sum.people += a; sum.places += b; per[f] = [a, b, c]; for (const m of s.matchAll(CRIME)) crime[m[0]] = (crime[m[0]] || 0) + 1;
}
console.log('file: people named, places named, ties to the one crime');
for (const f in per) if (per[f].some(Boolean)) console.log('  ' + f + ': ' + per[f].join(', '));
console.log(`all: ${sum.people} times a person, ${sum.places} times a place, ${Object.values(per).reduce((n, p) => n + p[2], 0)} ties to the one crime`);
console.log(Object.entries(crime).sort((a, b) => b[1] - a[1]).map((x) => x.join(' ')).join(', '));
