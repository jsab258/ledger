// C5b-O4 Brick and paving in the grey day sit inside the Hook sheet's colour, from tones that live in data/look.json.
// Source: STAGE-1-PROMPT 5 C5b Finish (the five faults each named and passed: "brick and paving too warm and saturated
// for the grey base"; the Hook sheet and data/look.json decide colour); BLUEPRINT-05 5.10 (the Hook sheet governs
// palette; measured values and the Hook sheet win on colour, his ruling of 24 Nov); 5.3.1 prior research (Hull red and
// buff, Grimsby red-brown); light-weather.json colour_grade.by_state.day saturation 0.8 as read on 14 Dec 2026.
// The Hook sheet (production/reference/hook-sheet.png, pass 4, 22 Sep, 2048 by 1088), measured by the advisor on
// 14 Dec 2026 in CIE L*a*b* (D65) from its sRGB values, pixels with chroma over 3 for the hue:
//   brick, the near walls: the left wall (0,140)-(250,860) hue 45.3, chroma 26.3; its upper wall (250,150)-(600,420)
//   hue 44.3, chroma 19.1; between the windows (640,200)-(760,420) hue 44.9, chroma 12.0; the right cottage
//   (1830,420)-(2048,780) hue 49.7, chroma 16.5; their pink share (chroma over 4, hue under 35 or over 330) 0.05 to 0.11;
//   flags: the left pavement, wet (0,930)-(700,1080) chroma 13.7, hue 78.8; the right pavement (1740,800)-(1990,1000)
//   chroma 5.3, pink share 0.24.
// F01's grey day, measured the same way at 1280 by 720: brick hue 27.1 to 27.9 with pink shares 0.55 to 0.80 (a crimson
// the Hook sheet does not have), chroma 8.1 to 10.7; flags chroma 3.5 to 3.8. The current head: brick hue 27.8.
// Expected, each seed, in the grey day (S01's afternoon) at Mickey's front and Quay Street from the quay, after SETTLE:
//   - the kinds view (README) shows at least MIN_SHARE of the frame as brick and MIN_PAVING_SHARE as paving;
//   - brick: median hue inside BRICK_HUE (the near walls' 44.3 to 49.7, seven degrees either side); mean chroma inside
//     BRICK_CHROMA (at least 8: brick reads as brick; at most 0.8 x 26.3 = 21.0: the grade's day saturation on the
//     sheet's most saturated wall); pink share at most BRICK_PINK;
//   - paving: mean chroma at most PAVING_CHROMA (0.8 x 13.7 = 11.0); pink share at most PAVING_PINK (the sheet's 0.24);
//   - data/look.json carries the tones they are made from: number rows look.colour.brick_* and look.colour.paving_*
//     (value an sRGB triple 0 to 1, src naming the Hook sheet), at least one each; each brick tone's hue inside
//     TONE_BRICK_HUE and each paving tone's chroma at most TONE_PAVING_CHROMA.
// The machine half of the fault: the judge names it in C5b-O2 (the warmth beside Saltline and the grey base is seen).
// Planted faults (calibration, README): the head (no kinds view, no colour rows); F01's crimson brick.
import { distOf, SEEDS, guarded, report, openInPlay, standAt, STANDS, greyDay, settle, grab, kindsPicture, analyse, lookJson, labOf, KINDS, KEY_TOL } from './c5blib.mjs';
const NAME = 'C5b-O4 brick and paving inside the Hook sheet\'s colour, tones from data/look.json';
const SOURCE = 'STAGE-1-PROMPT 5 C5b Finish (brick and paving too warm and saturated for the grey base; the Hook sheet and data/look.json decide colour); BLUEPRINT-05 5.10; the Hook sheet measured 14 Dec 2026';
const MIN_SHARE = 0.03;
// Amended 14 Dec 2026 by hb-20261214-1754-verify on the builder's flag B-146: the share is a sample floor for the colour
// measure, not a source line. At Quay Street from the quay the game's own hint box lies over the near pavement 270 steps
// after the stand is set, and paving read 0.0285 on both seeds (build f26a44c32211; 0.0468 before the hint shows; 0.0907
// at Mickey's front). 0.02 of the frame is 18,432 pixels, ample for a median and a mean, and still fails a street with
// no flags drawn. Brick keeps 0.03.
const MIN_PAVING_SHARE = 0.02;
const BRICK_HUE = [37, 57], BRICK_CHROMA = [8, 21.0], BRICK_PINK = 0.15;
const PAVING_CHROMA = 11.0, PAVING_PINK = 0.25;
const TONE_BRICK_HUE = [30, 65], TONE_PAVING_CHROMA = 16;
const WHERE = ['mickeys_front', 'quay_street_from_quay'];
await guarded(NAME, SOURCE, async () => {
  const dist = distOf(process.argv);
  const misses = [], measured = {};
  // the data's tones
  const rows = (lookJson().numbers || []).filter((r) => /^look\.colour\.(brick|paving)_/.test(String(r.id)));
  const tones = { brick: rows.filter((r) => r.id.startsWith('look.colour.brick_')), paving: rows.filter((r) => r.id.startsWith('look.colour.paving_')) };
  measured.tones = {};
  for (const k of ['brick', 'paving']) {
    if (!tones[k].length) misses.push(`data/look.json has no look.colour.${k}_ row`);
    for (const r of tones[k]) {
      const v = r.value;
      if (!Array.isArray(v) || v.length !== 3 || v.some((x) => typeof x !== 'number' || x < 0 || x > 1)) { misses.push(`${r.id}: value is not an sRGB triple 0 to 1`); continue; }
      if (!/hook sheet/i.test(String(r.src || ''))) misses.push(`${r.id}: its src does not name the Hook sheet`);
      const q = labOf(v);
      measured.tones[r.id] = { hue: +q.h.toFixed(1), chroma: +q.C.toFixed(1) };
      const h = q.h > 300 ? q.h - 360 : q.h;
      if (k === 'brick' && (h < TONE_BRICK_HUE[0] || h > TONE_BRICK_HUE[1])) misses.push(`${r.id}: hue ${h.toFixed(1)} outside ${TONE_BRICK_HUE.join(' to ')}`);
      if (k === 'paving' && q.C > TONE_PAVING_CHROMA) misses.push(`${r.id}: chroma ${q.C.toFixed(1)} over ${TONE_PAVING_CHROMA}`);
    }
  }
  for (const seed of SEEDS) {
    const g = await openInPlay(dist, seed, 'o4');
    const m = (measured[seed] = {});
    try {
      const grey = await greyDay(g);
      if (!grey.ok) misses.push(`${seed} grey day: ${grey.why}`);
      for (const id of WHERE) {
        const s = STANDS.find((x) => x.id === id);
        await standAt(g, s);
        await settle(g);
        const pic = await grab(g.page);
        const kp = await kindsPicture(g);
        if (!kp.ok) { misses.push(`${seed} ${id}: ${kp.why}`); break; }
        const c = await analyse(g.page, pic.png, { kind: 'colour', keys: { brick: KINDS.brick, paving: KINDS.paving }, keyTol: KEY_TOL }, kp.png);
        m[id] = c;
        const b = c.brick, p = c.paving, w = `${seed} ${id}`;
        if (!(b.share >= MIN_SHARE)) misses.push(`${w}: brick ${b.share} of the frame in the kinds view, under ${MIN_SHARE}`);
        else {
          if (!(b.hueMedian >= BRICK_HUE[0] && b.hueMedian <= BRICK_HUE[1])) misses.push(`${w}: brick hue ${b.hueMedian}, outside the Hook sheet's ${BRICK_HUE.join(' to ')}`);
          if (!(b.chroma >= BRICK_CHROMA[0] && b.chroma <= BRICK_CHROMA[1])) misses.push(`${w}: brick chroma ${b.chroma}, outside ${BRICK_CHROMA.join(' to ')}`);
          if (!(b.pinkShare <= BRICK_PINK)) misses.push(`${w}: brick pink share ${b.pinkShare}, over ${BRICK_PINK}`);
        }
        if (!(p.share >= MIN_PAVING_SHARE)) misses.push(`${w}: paving ${p.share} of the frame in the kinds view, under ${MIN_PAVING_SHARE}`);
        else {
          if (!(p.chroma <= PAVING_CHROMA)) misses.push(`${w}: paving chroma ${p.chroma}, over ${PAVING_CHROMA}`);
          if (!(p.pinkShare <= PAVING_PINK)) misses.push(`${w}: paving pink share ${p.pinkShare}, over ${PAVING_PINK}`);
        }
      }
      await g.page.evaluate(() => window.__ledgerReads.view(null));
    } finally { await g.close(); }
  }
  report(NAME, SOURCE, misses.length === 0, { misses: misses.slice(0, 40), measured });
});
