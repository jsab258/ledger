// Does every kind of entry have a line, and does every line come out whole? Tells whole lives and looks for holes.
//   node check/told.mjs [seeds per style=4] [workers=5]
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'; import { fileURLToPath } from 'node:url';
import { loadTown } from '../load.mjs';
import { live } from '../run.mjs';
import { tellDays, scene } from '../tell.mjs';
import { STYLES } from '../play/franks.mjs';
// told by the teller's own code, not by a line
const BY_CODE = new Set(['foe.step', 'foe.told', 'foe.letter', 'foe.does', 'foe.face', 'foe.word', 'foe.guard', 'foe.blow', 'foe.takes', 'foe.broken', 'foe.back', 'foe.lure', 'foe.lured', 'foe.early', 'hears', 'hint', 'answer', 'card', 'street', 'side', 'letter', 'paper', 'eyes', 'deed.done', 'deed.fails', 'matter', 'told.of', 'trouble', 'reports.back', 'warns.him', 'fare', 'paid', 'shows', 'calls', 'knows.face', 'sees', 'asks.him', 'finds.out']);
const LOOK = [['a hole', /\bundefined\b|\bnull\b|NaN|\[object|\{|\}|\[|\]/], ['a raw id', /\b[a-z]+_[a-z_]+\b/], ['two stops', /\.\.|\. \.|,,| ,| \.|\?\./], ['very long', /^.{1500,}$/]];
// a word that is missing: in which life, on which day
const first = (D, W, k, y, s) => { const kept = D.tell.miss; let day = 0; for (let d = 1; d <= 49 && !day; d++) { D.tell.miss = {}; tellDays(W, D, d, d); if (D.tell.miss[k]) day = d; } D.tell.miss = kept; return `${k}: node run.mjs ${s} ${y} ${day} ${day}`; };
function one(D, jobs) { const bad = {}, kinds = new Set(), no = {}, where = {}; let days = 0, words = 0; D.tell.miss = {};
  for (const [y, s] of jobs) { const W = live(D, s, y); for (const e of W.log) { kinds.add(e.k); if (D.tell.lines[e.k] === undefined && D.why?.lines[e.k] === undefined && !(D.weeks && Object.keys(D.weeks.lines).some((k) => k.split('|')[0] === e.k)) && D.inside?.lines[e.k] === undefined && D.stake?.lines[e.k] === undefined && D.wheel?.lines[e.k] === undefined && D.eve?.lines[e.k] === undefined && D.spare?.lines[e.k] === undefined && D.face?.lines[e.k] === undefined && !(D.book && Object.keys(D.book.lines).some((k) => k.split('|')[0] === e.k)) && !BY_CODE.has(e.k) && !scene[e.k]) { no[e.k] = (no[e.k] ?? 0) + 1; where[e.k] ??= `${e.k}: node run.mjs ${s} ${y} ${Math.floor(e.m / 1440) + 1} ${Math.floor(e.m / 1440) + 1}`; } } days += 49;
    for (const x of tellDays(W, D, 1, 49).split('\n')) { words += x.split(' ').length; for (const [k, r] of LOOK) { const m = r.exec(x); if (m) (bad[k] ??= []).push(`${y} ${s}: … ${x.slice(Math.max(0, m.index - 70), m.index + 60)}`); } } for (const k in D.tell.miss) where[k] ??= first(D, W, k, y, s); }
  return { bad, kinds: [...kinds], no, days, words, miss: D.tell.miss, where }; }
if (!isMainThread) parentPort.postMessage(one(loadTown(), workerData.told));
else { const n = Number(process.argv[2] ?? 4), w = Number(process.argv[3] ?? 5), jobs = Object.keys(STYLES).flatMap((y) => Array.from({ length: n }, (_, i) => [y, i + 1])), out = []; await Promise.all(Array.from({ length: w }, (_, i) => new Promise((ok, no) => { const k = new Worker(fileURLToPath(import.meta.url), { workerData: { told: jobs.filter((_, j) => j % w === i) } }); k.on('message', (r) => out.push(r)); k.on('error', no); k.on('exit', ok); })));
  const sum = (f) => { const o = {}; for (const r of out) for (const k in r[f]) o[k] = (o[k] ?? 0) + r[f][k]; return Object.entries(o).map((x) => x.join(' ')).join(', '); }, kinds = new Set(out.flatMap((r) => r.kinds)), days = out.reduce((s, r) => s + r.days, 0), no = sum('no'), miss = sum('miss'); let holes = 0;
  console.log(`${kinds.size} kinds of entry met in ${jobs.length} lives. Without a line: ${no || 'none'}. Words asked for and not there: ${miss || 'none'}.`); for (const [, x] of Object.entries(Object.assign({}, ...out.map((r) => r.where)))) console.log('   read it: ' + x);
  for (const [k] of LOOK) { const l = out.flatMap((r) => r.bad[k] ?? []); if (!l.length) continue; if (k !== 'very long') holes += l.length; console.log(`${k}: ${l.length}`); for (const x of l.filter((_, i) => i % Math.ceil(l.length / 8) === 0)) console.log('   ' + x); }
  console.log(`${days} days told, ${Math.round(out.reduce((s, r) => s + r.words, 0) / days)} words a day.`); process.exitCode = no || miss || holes ? 1 : 0; }
