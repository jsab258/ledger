// C5-O2 The pin and the grade are light-weather.json's.
// Source: 5.12.2 step 2 ("the pin from light-weather.json's exposure_pin curve (day 4.0, night 0.4 ...)"), step 3
// ("white balance, lift, gamma and gain, the tone curve and saturation, by state ... from colour_grade (LEDGER data;
// day 7000 K, contrast 1.06, saturation 0.8, a cool lift)"), step 4 (tone map a fixed blend of ACES and AgX at 0.25
// AgX) and its first line ("the renderer's own tone mapping off"); 5.4.3 (one colour grade shared with Unreal, the same
// numbers); STAGE-1-PROMPT 5 C5 Builds 5.4.3 5.12.2, Reads data/light-weather.json; Proves "the grey-day view".
// Expected, each seed, in play by day, read at the start of play and after 1,200 ticks (the clock moved):
//   - look().pin within 2% of elevation_keys.curves.exposure_pin at look().sunElevationDeg (log interpolation, c5lib pinAt);
//   - look().state one of light-weather.json's states by id less "state_" (day, dusk, night, ...), and "day" here;
//   - look().grade's white_balance_K, contrast, saturation, lift_rgb, gamma_rgb and gain_rgb equal to
//     colour_grade.by_state[state] (within 1e-6 each);
//   - look().toneMap.agx 0.25 and look().rendererToneMapping "none".
// Planted faults (calibration): saturation 0.9 by day; pin 4.0 at night elevation.
import { distOf, SEEDS, guarded, report, openInPlay, lookRead, pinAt, LW } from './c5lib.mjs';
const NAME = 'C5-O2 pin and grade from light-weather.json';
const SOURCE = '5.12.2 steps 2 to 4 and its first line; 5.4.3; STAGE-1-PROMPT 5 C5 Builds and Reads';
const FIELDS = ['white_balance_K', 'contrast', 'saturation', 'lift_rgb', 'gamma_rgb', 'gain_rgb'];
const STATES = LW.states.map((s) => s.id.replace(/^state_/, ''));
const same = (a, b) => (Array.isArray(b) ? Array.isArray(a) && a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) <= 1e-6) : Math.abs(a - b) <= 1e-6);
await guarded(NAME, SOURCE, async () => {
  const dist = distOf(process.argv);
  const misses = [], measured = {};
  for (const seed of SEEDS) {
    const g = await openInPlay(dist, seed, 'o2');
    try {
      measured[seed] = [];
      for (const when of ['start', 'after 1200']) {
        if (when !== 'start') await g.door.tick({ steps: 1200 });
        const st = await lookRead(g.page);
        if (st === null) { misses.push(`${seed} ${when}: the game has no look() read`); break; }
        const want = pinAt(st.sunElevationDeg);
        measured[seed].push({ when, state: st.state, elev: st.sunElevationDeg, pin: st.pin, want: want && +want.toFixed(4), grade: st.grade, toneMap: st.toneMap, rendererToneMapping: st.rendererToneMapping });
        if (!(typeof st.sunElevationDeg === 'number')) misses.push(`${seed} ${when}: no sunElevationDeg`);
        else if (!(Math.abs(st.pin - want) <= 0.02 * want)) misses.push(`${seed} ${when}: pin ${st.pin}, the curve gives ${want.toFixed(4)} at ${st.sunElevationDeg} degrees`);
        if (!STATES.includes(st.state)) misses.push(`${seed} ${when}: state ${st.state} not a light-weather.json state`);
        if (st.state !== 'day') misses.push(`${seed} ${when}: state ${st.state}, S01's afternoon is day`);
        const g0 = LW.colour_grade.by_state[st.state];
        if (!g0) misses.push(`${seed} ${when}: no colour_grade for ${st.state}`);
        else for (const f of FIELDS) if (!st.grade || !same(st.grade[f], g0[f])) misses.push(`${seed} ${when}: grade ${f} ${JSON.stringify(st.grade && st.grade[f])}, colour_grade gives ${JSON.stringify(g0[f])}`);
        if (!st.toneMap || Math.abs(st.toneMap.agx - 0.25) > 1e-6) misses.push(`${seed} ${when}: tone map AgX share ${JSON.stringify(st.toneMap)}, not 0.25`);
        if (st.rendererToneMapping !== 'none') misses.push(`${seed} ${when}: renderer tone mapping ${st.rendererToneMapping}, not none`);
      }
    } finally { await g.close(); }
  }
  report(NAME, SOURCE, misses.length === 0, { misses: misses.slice(0, 40), measured });
});
