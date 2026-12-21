// The run's report: REPORT.md in plain words (verdict first), faults.json, pictures as JPEGs under 300 KB.
import { hisPlayLines } from './hisplay.mjs';
import { writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { feelReport } from './feel.mjs';

export const KIND_WORDS = {
  'cab-under-ground': 'The cab sinks into the ground',
  'cab-floating': 'The cab floats above the ground',
  'cab-off-ground': 'The cab drives where no ground is drawn',
  'cab-in-solid': 'The cab goes inside a wall or building',
  'frank-in-solid': 'Frank stands inside a wall or building',
  'frank-under-ground': "Frank's feet sink into the ground",
  'frank-floating': 'Frank floats above the ground',
  'height-jump': 'A sudden jump up or down',
  'camera-jump': 'The camera jumps',
  'camera-in-solid': 'The camera goes inside a wall or building',
  'camera-ignores-stick': 'The camera does not answer the right stick',
  'camera-ignores-mouse': 'The camera does not answer the mouse',
  'camera-no-full-turn': 'The camera cannot go all the way round',
  'prompt-wrong-buttons': 'The screen names the wrong buttons',
  'list-never-say': 'The screen shows words the owner ruled out',
  'placeholder-boxes': 'Plain boxes inside the cab (placeholder parts)',
  'placeholder-slab': 'A flat black slab on the cab (placeholder part)',
  'words-overlap': 'Words on screen lie over each other',
  'words-off-screen': 'Words run off the screen',
  'words-spill': 'Words spill out of their box',
  stuck: 'Stuck: the controls are held and nothing moves',
  nan: 'A value in the game broke (not a number)',
  runaway: 'The cab runs away at an impossible speed',
  'black-frame': 'The picture goes black',
  'too-dark': 'The picture is too dark to see what to do',
  'console-error': 'The page reported an error',
  'page-crash': "The game's page crashed",
  'car-whips': 'The car whips round when he steers',
  'car-rolls-on': 'Off the gas the car rolls on for ages',
  'car-too-fast': 'The car is far too fast',
  'wheels-dont-turn': "The car's wheels do not turn",
  'wheels-dont-steer': "The car's front wheels do not steer",
  'hands-off-wheel': 'His hands are not on the steering wheel',
  'sprint-not-held': 'Sprint is not tied to holding L3',
  'carried-not-seen': 'A thing he carries is not in his hands',
  'walks-through': 'He walks through things',
  'cannot-get-out': 'Frank cannot get out of the cab',
  'cannot-get-in': 'Frank cannot get back into the cab',
  'reset-wrong': 'Reset does not put him back at the start',
  'pause-missing': 'The pause does not pause',
  'pause-leaks': 'The game runs on while paused',
  'pause-stuck': 'The game will not come back from the pause',
  'reload-wrong': 'A reload does not put things back as saved',
  'drill-not-done': 'A drill cannot be completed by following its cues',
  'feel-outside': 'A feel number is outside the band measured from the reference games',
  'grip-wrong': "The cab's grip does not follow the wet road's rule",
  'chase-car-missing': 'The chase has no chasing car',
  'chase-car-hits': 'The chasing car drives into the cab',
  'take-car-failed': 'Frank cannot take a parked car and drive it',
  'engine-silent': 'The engine is not heard',
  'engine-flat': "The engine's note does not rise with the revs",
  'gear-change-missing': 'The cab never changes gear',
  'gear-dip-missing': 'A gear change is not heard',
  'pad-check-dead': 'Pad buttons that do not light on the pad check',
  'no-control': 'The player never gets control',
  'tester-error': "The tester's own script broke here",
  'probe-error': "The tester's in-page checks broke here",
  judged: 'Seen by the judge',
};
const plain = (s) => String(s).replace(/\s*\u2014\s*/g, ' - ').replace(/\s+/g, ' ').trim();

export function writeReport(out, run) {
  const machine = run.groups.filter((g) => !g.perf && g.kind !== 'tester-error');
  const judged = run.judged.filter((j) => j.real);
  const testerBroke = run.groups.filter((g) => g.kind === 'tester-error');
  const notYet = machine.length > 0 || judged.length > 0;
  const verdict = notYet ? 'NOT YET' : run.model.on || run.judgedOutside ? 'GOOD TO PLAY' : 'NOT JUDGED: nobody has looked at it yet, so it does not go to him';
  const L = [];
  L.push(`# ${run.labName}: ${verdict}`, '');
  L.push(`Build ${run.build || 'unknown'}, seed ${run.seed}, ${run.when}. ${run.scripts.length} checklist scripts played through the game's test door${run.free ? `, then ${run.free.minutes} minutes of free play` : ''}; ${run.steps} logic steps (${(run.steps / 3600).toFixed(1)} minutes of game time).`, '');
  if (notYet) L.push(`Why not yet: ${machine.length} machine-check fault${machine.length === 1 ? '' : 's'}${run.model.on ? ` and ${judged.length} fault${judged.length === 1 ? '' : 's'} the judge calls real` : ''}. Each is below with one picture, where, how often, and how to replay it.`, '');
  else L.push('No machine check tripped' + (run.model.on ? ' and the judge found nothing a player would mind.' : '.'), '');
  if (run.model.verdict) L.push(`The judge's verdict: ${run.model.verdict.verdict || '(none)'}. ${plain(run.model.verdict.reason || run.model.verdict.error || '')}`, '');
  if (!run.model.on) L.push('The model judge did not run (--no-model): how the game looks (placeholder parts, ugly or confusing pictures) is not judged in this report. The pictures it would judge are listed under "Left to the judge".', '');
  L.push(...hisPlayLines(run.hisplay));
  let n = 0;
  if (machine.length) {
    L.push('## Faults found by the machine checks', '');
    for (const g of machine) {
      n++;
      g.id = `F${String(n).padStart(2, '0')}`;
      L.push(`### ${g.id}. ${KIND_WORDS[g.kind] || g.kind}`, '');
      L.push(plain(g.first.detail) + '.', '');
      if (g.picture) L.push(`![${g.id}](${relative(out, g.picture)})`, '');
      L.push(`- Where: ${plain(g.where)}`);
      if (g.alsoList) L.push(`- Also the owner's list: ${plain(g.alsoList)}.`);
      if (g.texts && g.texts.length > 1) L.push(`- Every text: ${g.texts.map((t) => `"${plain(t.words)}" (${t.count} times${t.replay ? `; replay ${relative(out, t.replay)}` : ''})`).join('; ')}.`);
      if (g.places && g.places.length > 1) L.push(`- Every place: ${g.places.map((p) => `${plain(p.where).replace(/ on the map \(x east, y north, metres\)/, '')} (${p.count} steps${p.worst != null ? `, ${p.worst.toFixed(2)} m` : ''}; ${plain(p.label || '')}${p.replay ? `; replay ${relative(out, p.replay)}` : ''})`).join('; ')}.`);
      L.push(`- How often: ${g.count} time${g.count === 1 ? '' : 's'} in ${g.scripts.length} script${g.scripts.length === 1 ? '' : 's'} (${g.scripts.join(', ')}), first at logic step ${g.first.step}${g.worst != null ? `; worst ${g.worst.toFixed(2)} m` : ''}.`);
      L.push(`- What the player was doing: ${plain(g.first.label || 'starting the lab')}.`);
      if (g.replay) L.push(`- Replay: \`node production/lane/playtest/playtest.mjs --replay ${relative(out, g.replay)} --dist DIST\` (from the run folder; it plays the same presses at the same steps and stops here).`);
      L.push('');
    }
  }
  if (run.model.on) {
    L.push('## Faults the judge calls real', '');
    if (!judged.length) L.push('None.', '');
    for (const j of judged) {
      n++;
      j.id = `F${String(n).padStart(2, '0')}`;
      L.push(`### ${j.id}. ${plain(j.title || j.what)} (${j.severity || 'unrated'})`, '', plain(j.reason || ''), '');
      if (j.picture) L.push(`![${j.id}](${relative(out, j.picture)})`, '');
      L.push(`- Where: ${j.script}, ${plain(j.label || '')}${j.listLine ? ` (the owner's list, line ${j.listLine})` : ''}.`, `- How often: seen on ${j.count || 1} picture${(j.count || 1) === 1 ? '' : 's'}.`, '');
    }
    const dismissed = run.judged.filter((j) => !j.real);
    if (dismissed.length) L.push('Candidates the judge looked at and dismissed: ' + dismissed.map((d) => plain(d.what || d.title)).slice(0, 12).join('; ') + '.', '');
  }
  const looks = run.looks || [];
  if (looks.length && !run.model.on) {
    L.push('## Left to the judge', '', "These checks from the owner's list need eyes; with --no-model their pictures are kept for the judge and for him:", '');
    for (const k of looks) L.push(`- ${plain(k.why)} (list line ${k.listLine}): "${plain(k.question)}" ![look](${relative(out, k.path)})`);
    L.push('');
  }
  if (run.feel && run.feel.rows.length) L.push(...feelReport(run.feel).lines);
  if (run.engine) L.push('## The engine, heard', '', `R2 held from rest: ${run.engine.changes} gear changes; the note climbed ${run.engine.rise ? Math.round((run.engine.rise - 1) * 100) + '%' : '(not measured)'} in first gear; silent on ${run.engine.silent} of ${run.engine.steps} steps; at each change: ${run.engine.perChange.map((p) => `into ${p.gear}, dip ${p.dip ? 'heard' : 'not heard'}, note down ${p.drop == null ? '?' : Math.round(p.drop * 100) + '%'}`).join('; ') || 'none'}. Read from what the game sends its mix (the frequency it sets on car_engine, each car_gear_dip it starts), each logic step.`, '');
  L.push('## The camera, measured', '');
  for (const c of run.camera) L.push(`- ${plain(c.where)}, ${c.device}: ${c.turnedDeg != null ? `turned ${c.turnedDeg} degrees (expected ${c.expectedDeg})` : `camera heights ${c.heights.join(', ')} m`}.`);
  L.push('');
  if (testerBroke.length) {
    L.push("## Where the tester's own scripts broke (not counted against the game)", '');
    for (const g of testerBroke) L.push(`- ${g.scripts.join(', ')}: ${plain(g.first.detail)}`);
    L.push('');
  }
  L.push('## Speed (measured here on a software renderer: shown, not judged)', '');
  for (const p of run.perf) L.push(`- ${p.script}: logic step median ${p.stepMed} ms, worst ${p.stepMax} ms (${p.stepSpikes} over 50 ms); drawn frame median ${p.drawMed} ms, 99th ${p.drawP99} ms, worst ${p.drawMax} ms.`);
  L.push('');
  L.push('## What was played', '');
  for (const s of run.scripts) L.push(`- ${s.name} (${s.device}): ${(s.steps / 60).toFixed(0)} s of game time, ${s.trips} trips${s.error ? `; the script broke: ${plain(s.error)}` : ''}${s.notes.length ? `; notes: ${s.notes.map(plain).join('; ')}` : ''}.`);
  if (run.targets) L.push('', `Edges driven at (from the map data and the drawn ground): ${run.targets.map((t) => `${plain(t.name)} [${t.kind}]`).join('; ')}.`);
  if (run.free) L.push('', `Free play: ${run.free.decisions} choices of two seconds each${run.free.stopped ? `; ${run.free.stopped}` : ''}.`);
  L.push('', `Model layer: ${run.model.on ? `${run.model.stub ? 'the stub model (no money spent; usage counted as if real)' : 'Claude'}: ${run.model.calls} calls, US$${run.model.usd.toFixed(2)} of a US$${run.model.budget} budget${run.model.stopped ? `; ${run.model.stopped}` : ''}${run.model.errors.length ? `; ${run.model.errors.length} answers unusable (${run.model.errors.slice(0, 3).map(plain).join('; ')})` : ''}` : 'off'}.`);
  // what the model layer costs for a run this long (per-call sizes measured as pictures of 1280 by 720, about 1,230
  // tokens each; thinking counted as output): screening four pictures a call on Sonnet, up to 25 candidates and the
  // verdict on Opus, and the free player's choices every two seconds on Sonnet
  const frames = Math.round(run.steps / 180) + (run.looks || []).length;
  const est = { frames, screenUsd: +(Math.ceil(frames / 4) * ((6320 * 3 + 2000 * 15) / 1e6)).toFixed(2), confirmUsd: +(25 * ((1830 * 4 + 2000 * 20) / 1e6)).toFixed(2), verdictUsd: +((3000 * 4 + 1500 * 20) / 1e6).toFixed(2), freeUsdPerMinute: +(30 * ((1930 * 3 + 1200 * 15) / 1e6)).toFixed(2) };
  est.totalWith3MinFreePlay = +(est.screenUsd + est.confirmUsd + est.verdictUsd + 3 * est.freeUsdPerMinute).toFixed(2);
  run.estimate = est;
  L.push('', `Model cost for a run this long (estimate): ${frames} keyframes screened about US$${est.screenUsd}, up to 25 candidates judged about US$${est.confirmUsd}, the verdict about US$${est.verdictUsd}, free play about US$${est.freeUsdPerMinute} a minute; about US$${est.totalWith3MinFreePlay} in all with three minutes of free play (the layer stops itself at its budget).`);
  writeFileSync(join(out, 'REPORT.md'), L.join('\n') + '\n');
  const fj = { lab: run.lab, labName: run.labName, verdict: notYet ? 'NOT YET' : 'GOOD TO PLAY', judged: run.model.on, build: run.build, seed: run.seed, when: run.when,
    faults: [...machine.map((g) => ({ id: g.id, source: 'machine', kind: g.kind, title: KIND_WORDS[g.kind] || g.kind, detail: g.first.detail, where: g.where, count: g.count, scripts: g.scripts, firstStep: g.first.step, label: g.first.label, worst: g.worst, picture: g.picture ? relative(out, g.picture) : null, replay: g.replay ? relative(out, g.replay) : null })),
      ...judged.map((j) => ({ id: j.id, source: 'judge', kind: 'judged', title: j.title, detail: j.reason, severity: j.severity, script: j.script, label: j.label, count: j.count || 1, picture: j.picture ? relative(out, j.picture) : null }))],
    looks: looks.map((k) => ({ listLine: k.listLine, question: k.question, picture: relative(out, k.path) })), feel: run.feel, engine: run.engine || null, camera: run.camera, perf: run.perf, model: run.model, estimate: run.estimate, scripts: run.scripts };
  writeFileSync(join(out, 'faults.json'), JSON.stringify(fj, null, 1));
  return fj;
}
