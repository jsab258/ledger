// The recorder on a stand-in page: a clean door's log passes door_check.py; a door leaking a world
// position is caught. Run: node harness/tests/door_record_test.mjs OUTDIR
import { openDoor } from '../door-record.mjs';
const out = process.argv[2];
const fakePage = (leak) => ({
  evaluate: async (fn, arg) => {
    const door = {
      launch: (a) => ({ ok: true, seed: a.seed, build: 'abc1234' }),
      press: () => ({ ok: true }),
      tick: (a) => ({ ok: true, steps: a.steps }),
      screen: () => ({ frame: 1, subtitles: [], prompts: [], panels: [], ledgerOpen: false, nearBlackShare: 0.01,
        people: [Object.assign({ label: 'Ron', at: { x: 0.5, y: 0.5 }, facesCamera: true }, leak ? { xMetres: 4 } : {})] }),
      places: () => ({ frame: 1, places: [] }),
      road: () => ({ frame: 1, mode: 'foot', edges: [], branches: [], obstacles: [], doorways: [] }),
      control: () => ({ movesFrank: true, picksLine: false, cutScene: false, paused: false }),
      mix: () => ({ frame: 1, sounds: [] }),
    };
    // screen() and mix() come from the harness's reads (harness/reads/reads.js); here a stand-in of them.
    globalThis.window = { LEDGER: { door }, __ledgerReads: { screen: door.screen, mix: door.mix } };
    return fn(arg);
  },
});
for (const [name, leak] of [['clean', false], ['leak', true]]) {
  const d = openDoor(fakePage(leak), `${out}/${name}.jsonl`);
  await d.launch({ seed: 7, clock: 'stepped' });
  await d.press({ device: 'keyboard', control: 'KeyW', action: 'tap' });
  await d.tick({ steps: 10 });
  await d.screen();
  await d.logFrame(0); await d.logFrame(250);
  let refused = false;
  try { await d.screen({ id: 'walsh' }); } catch { refused = true; }
  if (!refused || 'G' in d || 'person' in d) { console.log('TEST FAIL: the recorder opened a way past the contract'); process.exit(1); }
}
console.log('recorder wrote clean.jsonl and leak.jsonl');
