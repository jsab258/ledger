// B3b oracles: node test/oracles/B3b/run.mjs DIST [--out RESULT.json] [--seed N] [--only O4,O7] [--quick] [--from DIR]
// Each oracle names its source line (STAGE-1-PROMPT heading 5 B3b: its Finish and its Also). README.md has the table.
// O1 to O3 read the frozen AI playtester's machine run (B3f's frozen copy, ../B3f/pt: production/lane/playtest from
// origin/pc2/playtest-feel at c2b7ccbf2, with B3f's B-238 amendment) on all three labs and each seed, with the owner's
// full lists (checks/, his never-say lines included); --from DIR reads runs already made (DIR/pt-LAB-SEED[-quick]/faults.json).
// O4 to O11 are B3b's own plays (own.mjs); O12 and O13 sweep src/ and data/.
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = join(HERE, '..', '..', '..');
const SEEDS = [1990, 20261207];
const args = process.argv.slice(2);
const arg = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const dist = args[0];
if (!dist) { console.error('usage: run.mjs DIST [--out R.json] [--seed N] [--only O1,O7] [--quick] [--from DIR]'); process.exit(2); }
const seeds = arg('--seed') ? [Number(arg('--seed'))] : SEEDS;
const only = arg('--only') ? new Set(arg('--only').split(',')) : null;
const quick = args.includes('--quick');
const from = arg('--from');
const LOGS = from || process.env.B3B_LOG_DIR || join(tmpdir(), 'ledger-oracles-B3b');
process.env.B3B_LOG_DIR = process.env.B3B_LOG_DIR || join(tmpdir(), 'ledger-oracles-B3b');
mkdirSync(process.env.B3B_LOG_DIR, { recursive: true });
const want = (id) => !only || only.has(id);
const PT = join(HERE, '..', 'B3f', 'pt');

function playtest(lab, seed) {
  const out = join(LOGS, `pt-${lab}-${seed}${quick ? '-quick' : ''}`);
  const fj = join(out, 'faults.json');
  if (!from) {
    mkdirSync(out, { recursive: true });
    const list = join(HERE, 'checks', `${lab === 'walk' ? 'walk' : 'drive'}.txt`);
    const a = [join(PT, 'playtest.mjs'), '--dist', dist, '--src', REPO, '--lab', lab, '--out', out, '--seed', String(seed), '--no-model', '--refs', join(HERE, '..', 'B3f', 'feel-refs.json'), '--list', list];
    if (quick) a.push('--quick');
    const env = { ...process.env }; for (const k of ['LEDGER_CLAUDE_KEY', 'ANTHROPIC_API_KEY', 'ANTHROPIC_AUTH_TOKEN', 'CLAUDE_CODE_OAUTH_TOKEN']) delete env[k];
    const r = spawnSync(process.execPath, a, { cwd: REPO, env, encoding: 'utf8', timeout: 90 * 60 * 1000, maxBuffer: 64 << 20 });
    if (!existsSync(fj)) return { lab, seed, ran: false, why: `no faults.json (exit ${r.status}): ${String(r.stderr || r.stdout || '').slice(-300)}` };
  } else if (!existsSync(fj)) return { lab, seed, ran: false, why: `no ${fj}` };
  const f = JSON.parse(readFileSync(fj, 'utf8'));
  const faults = f.faults || [];
  const machine = faults.filter((x) => x.source === 'machine');
  const setAside = machine.filter((x) => padWasLast(out, x));
  return { lab, seed, ran: true, out, verdict: f.verdict, faults: machine.filter((x) => !setAside.includes(x)), setAside, testerErrors: faults.filter((x) => x.kind === 'tester-error').length };
}
// B3b's own rule is that the screen names the device last used. The tester's cab check reads the Get out prompt on
// "the keyboard" before its first key press; when its replay shows the pad was the last thing pressed before that
// reading, the pad's name was the right one, and the report is set aside (listed, never counted). Only a report of
// one sighting with its replay is read this way; anything else counts.
function padWasLast(out, x) {
  if (x.kind !== 'prompt-wrong-buttons' || x.count !== 1 || !/on the keyboard, the prompt showed .*\(tried first: /.test(x.detail || '') || !x.replay) return false;
  try {
    const r = JSON.parse(readFileSync(join(out, x.replay), 'utf8'));
    const presses = (r.events || []).filter((e) => e.call === 'press' && e.args);
    let i = presses.length;
    while (i > 0 && presses[i - 1].args.device === 'keyboard') i--;
    return i > 0 && i < presses.length && presses[i - 1].args.device === 'pad';
  } catch { return false; }
}
const faultsOf = (run, kinds) => (!run || !run.ran ? null : run.faults.filter((x) => kinds.includes(x.kind)).map((x) => ({ kind: x.kind, count: x.count, detail: String(x.detail || '').slice(0, 200), where: x.where || null })));

const ALL = ['drive', 'walk', 'b3'];
const PT_ORACLES = [
  { id: 'O1', labs: ALL, kinds: ['prompt-wrong-buttons'], src: "B3b Finish: 'by a stubbed DualSense ... every screen and state the routes reach ... draws no keyboard key and no Xbox name ...; by keys the same screens draw no pad name'; 'every named button does the act it names'" },
  { id: 'O2', labs: ALL, kinds: ['list-never-say'], src: "B3b Also (3): 'the playtester's never-say lists (production/lane/playtest/checks/) find none of these on any screen the routes reach'" },
  { id: 'O3', labs: ALL, kinds: ['words-overlap', 'words-off-screen', 'words-spill'], src: "B3b Finish: 'judged: the glyphs read at 1280 by 720 and 1920 by 1080' (the machine half: no words over words, off the screen or out of their box; B3f's README hands words-overlap to B3b)" },
];

const results = [];
const report = (id, source, pass, detail) => { results.push({ id, source, pass, detail }); console.log(`${pass ? 'PASS' : 'FAIL'} ${id} ${JSON.stringify(detail).slice(0, 900)}`); };
const runs = {};
const needLabs = new Set();
for (const o of PT_ORACLES) if (want(o.id)) o.labs.forEach((l) => needLabs.add(l));
for (const seed of seeds) for (const lab of ALL) if (needLabs.has(lab)) runs[`${lab}-${seed}`] = playtest(lab, seed);
for (const o of PT_ORACLES) {
  if (!want(o.id)) continue;
  const per = [];
  for (const seed of seeds) for (const lab of o.labs) {
    const r = runs[`${lab}-${seed}`];
    per.push({ seed, lab, ran: !!(r && r.ran), why: r && !r.ran ? r.why : undefined, faults: faultsOf(r, o.kinds), setAside: r && r.setAside && r.setAside.length ? r.setAside.filter((x) => o.kinds.includes(x.kind)).map((x) => ({ kind: x.kind, detail: String(x.detail || '').slice(0, 200), why: 'the pad was the last thing pressed before the tester read the prompt: its name was the device last used' })) : undefined });
  }
  report(o.id, o.src, per.every((p) => p.ran && p.faults && p.faults.length === 0), per);
}

const own = await import('./own.mjs');
const perSeed = async (fn) => { const per = []; for (const seed of seeds) { try { per.push({ seed, ...(await fn(seed)) }); } catch (e) { per.push({ seed, pass: false, why: String((e && e.message) || e).slice(0, 300) }); } } return per; };
if (want('O4')) { const per = await perSeed((s) => own.o4(dist, s)); report('O4', "B3b Finish: 'one table built from the verb book gives each act its key and its pad button, and drives both the binding and every control name drawn on screen'; 'every verb in the verb book has a key and a pad button, none twice in one context'; 'Every act a key reaches has a pad button'", per.every((p) => p.pass), per); }
// O5, O6, O7: the two routes, pad and keys, over every screen
if (want('O5') || want('O7')) {
  const per = await perSeed(async (s) => { const r = await own.screens(dist, s, 'pad'); const bad = r.per.filter((x) => x.faults); return { pass5: !bad.length && !r.broke.length && r.per.length >= 20, screens: r.per.length, faulty: bad.length, names: r.per.map((x) => `${x.name} (${x.faults})`), bad: bad.slice(0, 40), broke: r.broke, acts: r.acts, pass7: r.acts.length >= 10 && r.acts.every((a) => a.ok && !(a.detail && a.detail.ps === false)) }; });
  if (want('O5')) report('O5', "B3b Finish: 'by a stubbed DualSense on the standard layout, every screen and state the routes reach (title, pause, Labs and each walking drill with its pad check, the Driving yard in and out of the cab, the street's prompts, talk, the Ledger, a fight's prompts) draws no keyboard key and no Xbox name, and each control name it draws is a PlayStation one'; 'Holds read as holds (\"hold R2\"), sticks as sticks'", per.every((p) => p.pass5), per.map(({ acts, pass7, ...x }) => x));
  if (want('O7')) report('O7', "B3b Finish: 'for every prompt drawn on a pad, pressing the button it names performs its act'; 'every named button does the act it names'", per.every((p) => p.pass7), per.map((p) => ({ seed: p.seed, acts: p.acts, broke: p.broke })));
}
if (want('O6')) { const per = await perSeed(async (s) => { const r = await own.screens(dist, s, 'keys'); const bad = r.per.filter((x) => x.faults); return { pass: !bad.length && !r.broke.length && r.per.length >= 20, screens: r.per.length, faulty: bad.length, names: r.per.map((x) => `${x.name} (${x.faults})`), bad: bad.slice(0, 40), broke: r.broke }; }); report('O6', "B3b Finish: 'by keys the same screens draw no pad name'", per.every((p) => p.pass), per); }
if (want('O8')) { const per = await perSeed((s) => own.o8(dist, s)); report('O8', "B3b Finish: 'any pad input redraws every control name on screen, open panels and banners included, by the next frame, and any key or mouse input turns them back'; 'the switch both ways redraws by the next frame'", per.every((p) => p.pass), per); }
if (want('O9')) { const per = await perSeed((s) => own.o9(dist, s)); report('O9', "B3b Finish: 'A pad whose id names a DualSense, Sony or vendor 054c shows PlayStation names and glyphs ...; another pad shows the verb book's names (6.6, chosen 13c)'", per.every((p) => p.pass), per); }
if (want('O10')) { const per = await perSeed((s) => own.o10(dist, s)); report('O10', "B3b Also (1): 'every menu, box and setting is reached and changed by pad alone, Settings included'", per.every((p) => p.pass), per); }
if (want('O11')) { const per = await perSeed((s) => own.o11(dist, s)); report('O11', "B3b Also (2): 'the title shows only what a player needs: New game or Continue, Load, Labs (his builds), Settings, Credits, Quit'; 'How the town watches' leaves the title; 'Subtitles' goes; 'Design notes' and 'Source and files' leave the game", per.every((p) => p.pass), per); }
if (want('O12')) { const r = own.o12(); report('O12', "B3b Also (3): 'a sweep of src/ and data/ finds none in any text a player can see' (no dots between words, no em or en dashes, none of the humanizer skill's AI words)", r.pass, r); }
if (want('O13')) { const r = await own.o13(); report('O13', "B3b Finish: 'no control name is typed into text or data by hand, the text carries the act'", r.pass, r); }

const out = arg('--out');
if (out) writeFileSync(out, JSON.stringify({ step: 'B3b', dist, seeds, quick, results }, null, 1));
process.exit(results.every((r) => r.pass) ? 0 : 1);
