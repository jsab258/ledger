// The driving study's car (Quay Run, round 3) in LEDGER's town. The study's vehicle.js asks its world for the road
// under each tyre; this file answers for the Hook: level ground (the prototype's town is flat), tarmac in the streets
// and setts on the quay, and the weather's one wetness value (6.11.3: grip = 1 - 0.31 x wetness). The study's
// Vehicle reads env.wet as its wet-road shape switch (0 dry, 1 wet); env.wetness is the one wetness value itself,
// which cab.js's tyre-grip factor and the drive log read.
import { G } from '../state.js';

export const SURF = { TARMAC: 0, PAVEMENT: 1, COBBLE: 2 };
export const env = { wet: 0, wetness: 0, tod: 1 };
export const groundY = () => 0;
export const baseY = () => 0;
export const hillSlope = () => 0;
// The Driving yard is the open asphalt hardstanding (data/labs.json drive_yard.yard): tarmac under every tyre.
export const surfaceType = (x, z) => (G.lab && G.lab.drive ? SURF.TARMAC : z > 41.5 && z < 62 ? SURF.COBBLE : SURF.TARMAC);
export const puddleAt = () => 0;
// called once a step by the cab: the one wetness value (6.11.3, light-weather.json weather.wet_road) is the road's
// grip input; the study's wet-shape switch follows it (any wetness above zero uses the wet tyre shape)
export function weatherNow() {
  const w = G.weather && Number.isFinite(G.weather.wet) ? G.weather.wet : 0;
  env.wetness = w;
  env.wet = w > 0 ? 1 : 0;
}
