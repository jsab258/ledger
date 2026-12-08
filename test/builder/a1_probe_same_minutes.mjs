// A1 builder's probe (TP-01 the trace of spikes; 8.11.1 "their cause is untraced"; B-019's audit question: are
// the slow steps the game's work or pauses?). It reads two or more outputs of test/builder/a1_probe_spikes.mjs
// made with the same seed and the same keys and compares where their slow steps fell.
//   node test/builder/a1_probe_same_minutes.mjs AT_MS OUT_A OUT_B [OUT_C ...]
// The same seed and keys give the same world (law 5), so the world does the same work at the same game minute
// in every reading. A step slow at the same game minute in every reading is that minute's work; a step slow in
// one reading only did nothing the others did not do, so its time was a pause (the machine's, or the browser
// clearing its memory), falling on whatever ran. AT_MS is the line counted from (4 for the logic step's budget).
// The game minute of a logic step is read at its end, so with the wait key held one step covers a tenth of a
// minute; readings are matched to that tenth. A step counts as slow from AT_MS up, so the same work can show in
// one reading at 4.5 ms and miss the line in the other at 3.5: read the parts named before calling a step a pause
// (the traffic's steps of B-032 fell at the same minutes in both readings, some over the line and some under).
// Not a driver and not an oracle: it reads printed timings only.
import fs from 'node:fs';
const [atArg, ...files] = process.argv.slice(2);
const at = Number(atArg);
if (!(at > 0) || files.length < 2) {
  console.log('usage: node test/builder/a1_probe_same_minutes.mjs AT_MS OUT_A OUT_B [OUT_C ...]');
  process.exit(2);
}
const readings = files.map((f) => {
  const line = fs.readFileSync(f, 'utf8').split('\n').find((l) => l.startsWith('{'));
  if (!line) throw new Error('no reading in ' + f);
  const j = JSON.parse(line);
  if (!Array.isArray(j.slowAll)) throw new Error(f + ' has no slowAll list: make it with the present a1_probe_spikes.mjs');
  return { file: f.split('/').pop(), seed: j.seed, wait: j.wait, settle: j.settle, p999: j.window.p999, over4: j.window.stepsAt4msOrMore, keptAll: j.slowAll.length >= j.trace.slowSteps || (j.slowAll.length > 0 && j.slowAll[j.slowAll.length - 1][1] < at), slow: j.slowAll.filter((q) => q[1] >= at) };
});
const same = readings.every((r) => r.seed === readings[0].seed && r.wait === readings[0].wait && r.settle === readings[0].settle);
const key = (q) => (Math.round(q[0] * 10) / 10).toFixed(1);
const byMinute = {};
readings.forEach((r, i) => {
  for (const q of r.slow) (byMinute[key(q)] = byMinute[key(q)] || []).push({ reading: i, ms: q[1], part: q[2], pass: q[3] });
});
const inAll = [],
  inSome = [],
  inOne = [];
for (const m of Object.keys(byMinute).sort((a, b) => a - b)) {
  const seen = new Set(byMinute[m].map((q) => q.reading)).size;
  const row = { gameMinute: Number(m), readings: seen, steps: byMinute[m].map((q) => [q.reading, q.ms, q.part, q.pass]) };
  if (seen === readings.length) inAll.push(row);
  else if (seen > 1) inSome.push(row);
  else inOne.push(row);
}
console.log(
  JSON.stringify({
    atMs: at,
    comparable: same,
    readings: readings.map((r) => ({ file: r.file, seed: r.seed, wait: r.wait, settle: r.settle, p999: r.p999, slowSteps: r.slow.length, everySlowStepKept: r.keptAll })),
    slowAtTheSameGameMinuteInEveryReading: inAll,
    slowInSomeReadings: inSome,
    slowInOneReadingOnly: { steps: inOne.length, byPart: inOne.reduce((o, row) => ((o[row.steps[0][2]] = (o[row.steps[0][2]] || 0) + 1), o), {}) },
  }),
);
