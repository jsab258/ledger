// Runs B8b's oracles (b8blib.mjs) on two seeds, one JSON line each (and RESULT.json when --out is given).
//   node test/oracles/B8b/run.mjs DIST [--out RESULT.json] [--route P|R|pick] [--seed N] [--only O1,O3]
// The runs by keys (O1, O6, O10) are always played with no route. O1 adds every drill by the stubbed pad (route P)
// and with a reload mid-drill (route R) on every seed; --route P, R or pick limits those added runs to one route (pick
// chooses P or R by each seed), the verifier's second route at check 3 (harness/perturb.mjs, under the driver,
// untold). O5 reads data only and needs no DIST run. Written by the session opening B8b ahead of the build
// (production/lane/openings/B8b, 16 December 2026). Read-only to the builder.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { distOf } from '../A1/lib.mjs';
import { SEEDS, DRILLS, playDrill, botSession, coverCalls, armedCalls, pinnedCalls, holdupCalls, judgeWhole, judgeNinety,
  judgeAngles, judgeLogAndCode, judgeProps, judgeSounds, judgeArmed, judgePinned, judgeHoldup, judgeScene, why } from './b8blib.mjs';
const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const dist = distOf(process.argv);
const seeds = argOf('--seed') ? [Number(argOf('--seed'))] : SEEDS;
const only = argOf('--only') ? new Set(argOf('--only').split(',')) : null;
const want = (id) => !only || only.has(id);
const route = argOf('--route');
const SOURCES = {
  O1: 'B8b Builds LAB-RANGE-COVER-HARDSOFT, LAB-RANGE-ARMED-MEN, LAB-RANGE-HOLDUP; 6.11.6 Drills ("A hold-up ...", "Armed men who take cover ...", "Hard and soft cover ..."); 6.11.1 Standard and Test B ("every lab and drill plays whole by pad alone and by keyboard and mouse"); B8b Routes P R; FINISH-1 section 5 ("every drill\'s lab twins pass ... another seed, pad for keys, Reset mid-drill")',
  O2: 'B8b Finish "the lab tests of ... CS-37 ... pass ...; CS-37\'s test passes at its Standard\'s counts and angles, within 5 points of data/cover.json\'s table"; CS-37 Test B ("200 revolver shots at 90 degrees into each class (packed at 20 cm and 45 cm deep, partition one wall and three) pass within 5 points of cover.json; 0 of 200 through masonry, heavy metal or the car\'s engine end"); CS-37 follow-up ("0 of 200 revolver shots through a tyre"); BUILD-METHOD 5 B8b row ("CS-37\'s car-door share run at 2,000 shots, not 200"); COVER-PENETRATION-2026-12.md section 5 (the table, harm left); 6.11.6 ("shot at with the revolver from 8 m")',
  O3: 'CS-37 Test B ("through a car door at 20 degrees, half the 90-degree rate within 5 points; at 5 degrees none through any class; birdshot through a 2 cm board at 2 m in 10 of 10 and at 6 m in 0 of 10"); CS-37 How it works ("a line under 10 degrees glances off ... between 10 and 30 degrees halves the chance through and costs one more harm level"); CS-37 follow-up Test B ("a low revolver line under the car hits a lab figure\'s legs behind it wherever the gap shows them, 10 of 10")',
  O4: 'CS-37 Test S ("every shot\'s log line holds the class, angle, layers, through or stopped and harm left; no class number appears in code, only in cover.json")',
  O5: 'B8b Finish ("every prop in data/map.json\'s props list carries a class from data/cover.json (and a thickness where the class has a band), or is marked no cover; prop_kinds is in data/cover.json keyed by the nine kinds in data/map.json\'s props.kinds, each a class from data/cover.json\'s eleven rows with band_unit and thickness where the class has a band, or class none for litter, its rows the builder\'s first values logged in DECISIONS.md"); CS-37 Test S ("every prop in the props list carries a class (and a thickness where the class has a band)")',
  O6: 'B8b Finish ("each class\'s impact sound and the punch-through sound are heard by mix() under the names data/cover.json gives (cover.impact.<class>, cover.impact.tyre, cover.through), named by data/sounds.json rows the builder adds as its first values (13 rows)"); CS-37 How it works ("each class has its own impact sound, a shot that gets through adds a punch-through sound on the far side")',
  O7: 'CS-36 Test B ("a lone armed man of nerve 0.5, not under fire, with cover within 6 m, reaches it before his second shot in 9 runs of 10; the same man at nerve 0.2 never shows while a gun is pointed at his cover"); CS-36 Test S ("every shot of 200 lab fights logged with its raise time, none under the aim-settle time unless flagged as a snap shot"); CS-36 How it works (every half second; the bands 0.6, 0.35, 0.15; a snap shot at three times his sway; "Nobody stands in the open shooting"); CS-36 follow-up Test S ("band and tells logged together in 200 lab fights, never apart"; tune gunfight.tells.*)',
  O8: 'CS-39 Test B ("a man of nerve 0.5 in cover, given three near misses in 2 s, does not show for at least 4.8 s after the last; with no near miss for 4 s he shows to fire within 1.5 s of the target showing"); CS-39 Test S ("the flinch appears in the sway log"); CS-39 How it works (0.25 within 1 m; 3.6 s plus 0.6 s a further near miss, at most 10 s; "half again to his sway for 1 s"); CS-39 follow-up Test B and S (the warning shot: "over 200 runs each, a held lab man of nerve 0.5 shown a revolver yields or runs more often after a warning shot he sees than without one"; "the fear logged once for each warning shot")',
  O9: 'CS-42 Test B ("200 seeded hold-ups of a shopkeeper at the start of the game end with the gun fired in under 1 in 10"); CS-42 How it works ("simulator: at the start a revolver shown folds 68% of lone men, 12% of two together"); 6.11.6 ("The hold-up\'s first values are the simulator\'s threat table (CS-10)"); SIM/results.json threats (menace 0.3, revolver: 1 man 0.673, 2 men 0.123); 6.11 ("2,000-run shares within 5 points"); CS-42 follow-up Test B ("a downed lab man fires only at press; a gun dropped between two lab men at hold or above goes to the nearer whenever both can reach it in a gap, 10 of 10")',
  O10: 'B8b Finish ("its lab\'s materials and props carry C5\'s grime (5.12.5) and C6\'s wet rows, checked over every drill start\'s drawn scene"); 6.11.1 ("Lab grime and wet-row measure"); 5.12.5; 5.12.1; C6-O1',
};
const out = [];
const records = {};
const emit = (id, pass, detail) => { const line = { oracle: `B8b-${id}`, pass: !!pass, source: SOURCES[id], detail }; console.log(JSON.stringify(line)); out.push(line); };
const slim = (r) => r && ({ ...r, answers: r.answers ? Object.fromEntries(Object.entries(r.answers).map(([k, v]) => [k, v && v.log ? { ...v, log: v.log.length } : v && v.fights ? { ...v, fights: v.fights.length } : v])) : undefined });

// The runs by keys: every drill, both seeds (O1, O6, O10).
const keyRuns = [];
if (want('O1') || want('O6') || want('O10')) for (const seed of seeds) for (const d of DRILLS) keyRuns.push(await playDrill(dist, seed, d, null));
records.keys = keyRuns.map((r) => ({ ...r, seen: { ...r.seen, panels: r.seen.panels.length } }));
if (want('O1')) {
  const routes = route === 'pick' ? null : route ? [route] : ['P', 'R'];
  const extra = [];
  for (const seed of seeds) for (const d of DRILLS) for (const rt of routes || [seed % 2 ? 'P' : 'R']) extra.push(await playDrill(dist, seed, d, rt));
  const v = [...keyRuns, ...extra].map((r) => ({ seed: r.seed, drill: r.drill, route: r.route, why: why(r), ...judgeWhole(r) }));
  emit('O1', v.every((x) => x.pass), v);
}

// The cover drill's bots (O2, O3, O4).
const coverRecs = {};
if (want('O2') || want('O3') || want('O4')) for (const seed of seeds) coverRecs[seed] = await botSession(dist, seed, DRILLS[0], coverCalls());
records.cover = Object.fromEntries(Object.entries(coverRecs).map(([s, r]) => [s, slim(r)]));
if (want('O2')) { const v = seeds.map((seed) => ({ seed, why: why(coverRecs[seed]), ...judgeNinety(coverRecs[seed]) })); emit('O2', v.every((x) => x.pass), v); }
if (want('O3')) { const v = seeds.map((seed) => ({ seed, why: why(coverRecs[seed]), ...judgeAngles(coverRecs[seed]) })); emit('O3', v.every((x) => x.pass), v); }

// The armed men's bots (O4's fight lines, O7, O9's downed and loose gun).
const armedRecs = {};
if (want('O4') || want('O7') || want('O9')) for (const seed of seeds) armedRecs[seed] = await botSession(dist, seed, DRILLS[1], armedCalls());
records.armed = Object.fromEntries(Object.entries(armedRecs).map(([s, r]) => [s, slim(r)]));
if (want('O4')) { const v = seeds.map((seed) => ({ seed, ...judgeLogAndCode(coverRecs[seed], armedRecs[seed]) })); emit('O4', v.every((x) => x.pass), v); }
if (want('O5')) emit('O5', judgeProps().pass, judgeProps());
if (want('O6')) { const v = judgeSounds(keyRuns.filter((r) => r.drill === 'cover')); emit('O6', v.pass, v); }
if (want('O7')) { const v = seeds.map((seed) => ({ seed, why: why(armedRecs[seed]), ...judgeArmed(armedRecs[seed]) })); emit('O7', v.every((x) => x.pass), v); }
// The hold-up drill's bots (O8's warning shot, O9).
const holdRecs = {};
if (want('O8') || want('O9')) for (const seed of seeds) { holdRecs[seed] = await botSession(dist, seed, DRILLS[2], holdupCalls()); records[`holdup-${seed}`] = slim(holdRecs[seed]); }
if (want('O8')) {
  const v = [];
  for (const seed of seeds) { const r = await botSession(dist, seed, DRILLS[1], pinnedCalls()); records[`pinned-${seed}`] = slim(r); v.push({ seed, why: why(r) || why(holdRecs[seed]), ...judgePinned(r, holdRecs[seed]) }); }
  emit('O8', v.every((x) => x.pass), v);
}
if (want('O9')) {
  const v = seeds.map((seed) => ({ seed, why: why(holdRecs[seed]), ...judgeHoldup(holdRecs[seed], armedRecs[seed]) }));
  emit('O9', v.every((x) => x.pass), v);
}
if (want('O10')) { const v = keyRuns.map((r) => ({ seed: r.seed, drill: r.drill, why: why(r), ...judgeScene(r) })); emit('O10', v.every((x) => x.pass), v); }
if (argOf('--out')) { mkdirSync(join(argOf('--out'), '..'), { recursive: true }); writeFileSync(argOf('--out'), JSON.stringify({ verdicts: out, records }, null, 1)); }
process.exit(out.length && out.every((o) => o.pass) ? 0 : 1);
