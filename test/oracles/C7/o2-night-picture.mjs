// C7-O2 The night picture: near-black share, the 5 m disc and the 10 to 1 lamp ratio.
// Source: STAGE-1-PROMPT 5 C7 Finish (the changed mend of R11's check of J13's FIXES.md C7 item 3); 5.4.2's floor
// (tune.json light.night_floor 0.05) and 5.12.8's lamp rule; light-weather.json lamp; 5.12.2 and 5.12.8's S lines.
//
// Luminance space: 5.12.2 and 5.12.8 mean linear luminance, the light the scene carries before the display tone.
// A screenshot holds display sRGB values, so each channel is decoded to linear before the Rec. 709 luminance; a
// display-value read would make the 10 to 1 lamp bar wrong or unmeetable.
//
// Read, each seed, at A4a's quay_street_from_quay stand (eye and look) at 22:00 on the seeded night, Frank placed
// on Quay Street in the frame, the harness's fixed camera at the game camera's fov (86 degrees):
//   - the near-black share from screen().nearBlackShare (64 by 36, black_level 24), at most 0.45;
//   - the mean linear luminance inside the projected 5 m circle round Frank, above night_floor (0.05);
//   - the mean linear luminance of a 9 by 9 patch at the nearest quay_street lamp's foot and one at the midpoint
//     to the next lamp on the road, their ratio at least 10 to 1.
// Planted faults (calibration): the night fill lifted until the midpoint patch reads at the lamp's level; Frank's
// ground darkened under the floor; the lamp removed from the drawn scene.
import { distOf, SEEDS, guarded, report, openInPlay, nightStand, lampPair, nightPicture, nightAt, NIGHT_FLOOR } from './c7lib.mjs';
const NAME = 'C7-O2 night picture';
const SOURCE = 'STAGE-1-PROMPT 5 C7 Finish; 5.4.2 floor (light.night_floor); 5.12.8 lamp ratio; 5.12.2 and 5.12.8 S lines';
const NEAR_BLACK_MAX = 0.45;
const RATIO_MIN = 10;
const FRANK = { x: 120, z: 8 };
await guarded(NAME, SOURCE, async () => {
  const dist = distOf(process.argv);
  const stand = nightStand();
  const lamps = lampPair(stand.eye);
  const misses = [], measured = {};
  for (const seed of SEEDS) {
    const g = await openInPlay(dist, seed, 'o2night');
    try {
      const at = await nightAt(g, stand, FRANK);
      const scr = await g.door.screen();
      const pic = await nightPicture(g.page, { stand, frank: FRANK, lamp: lamps.lamp, mid: lamps.mid });
      if (pic.error) { misses.push(`${seed}: ${pic.error}`); continue; }
      if (scr.nearBlackShare > NEAR_BLACK_MAX) misses.push(`${seed}: near-black share ${scr.nearBlackShare}, over ${NEAR_BLACK_MAX}`);
      if (!(pic.disc > NIGHT_FLOOR)) misses.push(`${seed}: the 5 m disc reads ${pic.disc}, at or under ${NIGHT_FLOOR}`);
      if (!(pic.ratio >= RATIO_MIN)) misses.push(`${seed}: lamp foot to midpoint is ${pic.ratio}, under ${RATIO_MIN} to 1`);
      measured[seed] = {
        at: at.t,
        nearBlackShare: scr.nearBlackShare,
        disc: pic.disc,
        discPixels: pic.discPixels,
        lamp: pic.lamp,
        mid: pic.mid,
        ratio: pic.ratio,
        lampIds: lamps.ids,
        screenSize: [pic.w, pic.h],
      };
    } finally {
      await g.close();
    }
  }
  report(NAME, SOURCE, misses.length === 0, { misses, measured, stand: stand.id, fovDeg: stand.fovDeg, frank: FRANK });
});
