// The numbers the car is tuned toward and checked against, and the list of everything the drives measure.

// ---------------------------------------------------------------------------------------------------------
// FIRST_TARGETS
// first targets from the feel-targets sheet (game band: the real range widened by the allowed game
// departures); replace whole when the sheet changes
//
// Each entry is [low, high]. A number the drives measure that has no entry here has no target yet: it is
// measured, shown and exported, but nothing is tuned toward it. Pitch and roll targets are sizes: the sign
// of the measured value is ignored when checking.
//
// "game" is the set the default car is tuned to since round three: fun and easy first, as open-world games
// that are not sims do it. PROVISIONAL: numbers measured from reference-game footage will replace it.
// "ordinary" and "fast" stay as reference sets (the real 1990 ranges, widened) the results can be checked against.
// ---------------------------------------------------------------------------------------------------------
export const FIRST_TARGETS = {
  // the default car (provisional)
  game: {
    'M1.0_30_s': [3.0, 4.5],                         // 0 to 30 mph
    'M1.0_60_s': [10, 14],                           // 0 to 60 mph
    'M2.top_speed_mph': [95, 110],                   // top speed
    'M2.speed_at_100m_mph': [44, 52],                // speed after 100 m from standstill
    'M3.brake_30_m': [8, 11],                        // braking distance, dry, braking only
    'M3.brake_50_m': [22, 30],
    'M3.brake_70_m': [44, 58],
    'M3.wet_ratio_30': [1.3, 1.6],                   // wet braking distance as a multiple of dry, each speed
    'M3.wet_ratio_50': [1.3, 1.6],
    'M3.wet_ratio_70': [1.3, 1.6],
    'M4.turning_circle_m': [8.5, 9.8],               // turning circle, kerb to kerb
    'M5.yaw_63_s': [0.15, 0.25],                     // time to 63% of settled yaw rate, 30 mph step
    'M5.self_centre_s': [0.4, 0.9],                  // self-centring: release to yaw rate under 5%
    'M6.roll_deg_at_0_5g': [3.5, 6],                 // body roll at 0.5 g (size)
    'M6.pitch_brake_deg_at_0_8g': [2.5, 5],          // pitch at 0.8 g braking (size)
    'M6.pitch_throttle_deg': [1.0, 2.5],             // pitch under full throttle (size)
    'M7.front_load_brake_pct_at_0_8g': [72, 82],     // front load share at 0.8 g braking
    'M8.max_steady_lat_g': [0.82, 0.92],             // highest steady lateral grip (40 m circle)
    'M8.recovery_s': [0.3, 0.8],                     // recovery after counter-steer
    'M9.handbrake_yaw_deg': [120, 180],              // handbrake turn from 30 mph: yaw turned
    'M9.handbrake_settle_s': [1.0, 1.6],             // time for the turn to settle
    'M10.cam_dist_m': [5, 6.5],                      // camera: distance behind (at rest)
    'M10.cam_height_m': [1.6, 2.0],                  // camera height (at rest)
    'M10.cam_lag_s': [0.1, 0.25],                    // camera position lag
    'M10.fov_0_deg': [60, 65],                       // field of view at 0 mph
    'M10.fov_30_deg': [64, 70],                      // at 30 mph
    'M10.fov_60_deg': [70, 78],                      // at 60 mph
    'M10.fov_90_deg': [76, 86],                      // at 90 mph
  },
  // reference: an ordinary 1990 small family hatchback (the default car of round two)
  ordinary: {
    'M1.0_30_s': [3.6, 6.0],                         // 0 to 30 mph
    'M1.0_60_s': [13, 17],                           // 0 to 60 mph
    'M2.top_speed_mph': [90, 100],                   // top speed
    'M2.speed_at_100m_mph': [40, 46],                // speed after 100 m from standstill
    'M3.brake_30_m': [9.5, 14],                      // braking distance, dry, full brake, braking only
    'M3.brake_50_m': [25.5, 38],
    'M3.brake_70_m': [51, 75],
    'M3.wet_ratio_30': [1.5, 2.0],                   // wet braking distance as a multiple of dry, each speed
    'M3.wet_ratio_50': [1.5, 2.0],
    'M3.wet_ratio_70': [1.5, 2.0],
    'M4.turning_circle_m': [9.0, 10.5],              // turning circle, kerb to kerb
    'M5.yaw_63_s': [0.20, 0.35],                     // time to 63% of settled yaw rate after a step steer at 30 mph
    'M5.self_centre_s': [0.6, 1.2],                  // release to yaw rate under 5%
    'M6.roll_deg_at_0_5g': [3, 6],                   // body roll at 0.5 g steady cornering (size)
    'M6.pitch_brake_deg_at_0_8g': [2, 5],            // pitch at 0.8 g braking (size)
    'M6.pitch_throttle_deg': [0.5, 2.25],            // pitch under full throttle (size)
    'M7.front_load_brake_pct_at_0_8g': [75, 82],     // front load share at 0.8 g braking
    'M8.max_steady_lat_g': [0.70, 0.85],             // highest steady lateral grip (40 m circle)
    'M8.recovery_s': [0.5, 1.0],                     // recovery after counter-steer
    'M9.handbrake_yaw_deg': [90, 150],               // handbrake turn from 30 mph: yaw turned (size)
    'M9.handbrake_settle_s': [1.2, 2.0],             // time for the turn to settle
    'M10.cam_dist_m': [5, 7],                        // camera: distance behind
    'M10.cam_height_m': [1.6, 2.2],                  // camera height
    'M10.cam_lag_s': [0.1, 0.3],                     // camera position lag
    'M10.fov_0_deg': [60, 65],                       // field of view at 0 mph
    'M10.fov_30_deg': [62, 68],                      // at 30 mph
    'M10.fov_60_deg': [66, 74],                      // at 60 mph
    'M10.fov_90_deg': [70, 80],                      // at 90 mph
  },
  // reference: a 1990 fast hatch. Everything not listed in the sheet's fast set is as "ordinary", except 0 to 30
  // and speed after 100 m, which have no target in this set
  fast: {
    'M1.0_60_s': [8, 9],
    'M2.top_speed_mph': [118, 122],
    'M3.brake_30_m': [8.5, 12],
    'M3.brake_50_m': [24, 33],
    'M3.brake_70_m': [47, 65],
    'M3.wet_ratio_30': [1.5, 2.0],
    'M3.wet_ratio_50': [1.5, 2.0],
    'M3.wet_ratio_70': [1.5, 2.0],
    'M4.turning_circle_m': [9.0, 10.5],
    'M5.yaw_63_s': [0.20, 0.35],
    'M5.self_centre_s': [0.6, 1.2],
    'M6.roll_deg_at_0_5g': [2, 4.5],
    'M6.pitch_brake_deg_at_0_8g': [2, 5],
    'M6.pitch_throttle_deg': [0.5, 2.25],
    'M7.front_load_brake_pct_at_0_8g': [75, 82],
    'M8.max_steady_lat_g': [0.82, 0.90],
    'M8.recovery_s': [0.5, 1.0],
    'M9.handbrake_yaw_deg': [90, 150],
    'M9.handbrake_settle_s': [1.2, 2.0],
    'M10.cam_dist_m': [5, 7],
    'M10.cam_height_m': [1.6, 2.2],
    'M10.cam_lag_s': [0.1, 0.3],
    'M10.fov_0_deg': [60, 65],
    'M10.fov_30_deg': [62, 68],
    'M10.fov_60_deg': [66, 74],
    'M10.fov_90_deg': [70, 80],
  },
};
export const TARGET_SETS = Object.keys(FIRST_TARGETS);
export const DEFAULT_SET = 'game';          // the set the default car is tuned to, and the one results are checked against first
export const REFERENCE_SET = 'ordinary';   // shown beside it on the results screen

// Everything the drives produce, in the order of the results file. [key, label, unit, drive, decimals]
export const METRICS = [
  ['M1.0_30_s', '0 to 30 mph', 's', 'D1', 2],
  ['M1.0_60_s', '0 to 60 mph', 's', 'D1', 2],
  ['M2.top_speed_mph', 'Top speed', 'mph', 'D1', 1],
  ['M2.speed_at_100m_mph', 'Speed after 100 m', 'mph', 'D1', 1],
  ['M2.top_speed_settled', 'Top speed settled inside 150 s', '', 'D1', 0],
  ['M3.brake_30_m', 'Braking from 30 mph, dry', 'm', 'D2', 2],
  ['M3.brake_50_m', 'Braking from 50 mph, dry', 'm', 'D2', 2],
  ['M3.brake_70_m', 'Braking from 70 mph, dry', 'm', 'D2', 2],
  ['M3.wet_brake_30_m', 'Braking from 30 mph, wet', 'm', 'D2', 2],
  ['M3.wet_brake_50_m', 'Braking from 50 mph, wet', 'm', 'D2', 2],
  ['M3.wet_brake_70_m', 'Braking from 70 mph, wet', 'm', 'D2', 2],
  ['M3.wet_ratio_30', 'Wet over dry at 30 mph', 'x', 'D2', 2],
  ['M3.wet_ratio_50', 'Wet over dry at 50 mph', 'x', 'D2', 2],
  ['M3.wet_ratio_70', 'Wet over dry at 70 mph', 'x', 'D2', 2],
  ['M4.turning_circle_m', 'Turning circle, kerb to kerb', 'm', 'D3', 2],
  ['M5.yaw_63_s', 'Step steer: time to 63% of yaw rate', 's', 'D5', 3],
  ['M5.self_centre_s', 'Self-centring: release to under 5%', 's', 'D5', 3],
  ['M5.slalom_max_clean_mph', 'Slalom: highest clean speed', 'mph', 'D4', 0],
  ['M5.slalom_yaw_lag_s', 'Slalom at 30 mph: steer to yaw delay', 's', 'D4', 3],
  ['M6.roll_deg_at_0_5g', 'Body roll at 0.5 g', 'deg', 'D6', 2],
  ['M6.pitch_brake_deg_at_0_8g', 'Pitch at 0.8 g braking', 'deg', 'D2', 2],
  ['M6.pitch_throttle_deg', 'Pitch under full throttle', 'deg', 'D1', 2],
  ['M7.front_load_brake_pct_at_0_8g', 'Front load share at 0.8 g braking', '%', 'D2', 1],
  ['M8.max_steady_lat_g', 'Highest steady lateral grip', 'g', 'D6', 3],
  ['M8.slide_onset_mph', 'Slide onset speed', 'mph', 'D6', 1],
  ['M8.slide_onset_lat_g', 'Lateral g at slide onset', 'g', 'D6', 3],
  ['M8.recovery_s', 'Recovery after counter-steer', 's', 'D6', 3],
  ['M9.handbrake_yaw_deg', 'Handbrake turn: yaw turned', 'deg', 'D7', 1],
  ['M9.handbrake_settle_s', 'Handbrake turn: time to settle', 's', 'D7', 3],
  ['M10.cam_dist_m', 'Camera distance behind', 'm', 'D8', 2],
  ['M10.cam_height_m', 'Camera height', 'm', 'D8', 2],
  ['M10.cam_lag_s', 'Camera position lag', 's', 'D8', 3],
  ['M10.fov_0_deg', 'Field of view at 0 mph', 'deg', 'D8', 1],
  ['M10.fov_30_deg', 'Field of view at 30 mph', 'deg', 'D8', 1],
  ['M10.fov_60_deg', 'Field of view at 60 mph', 'deg', 'D8', 1],
  ['M10.fov_90_deg', 'Field of view at 90 mph', 'deg', 'D8', 1],
  ['M10.fov_widen_deg', 'Field of view widening, 0 to 90 mph', 'deg', 'D8', 1],
].map(([key, label, unit, drive, dec]) => ({ key, label, unit, drive, dec }));
export const METRIC_KEYS = METRICS.map((m) => m.key);

// Check one value against a set. Returns 'in', 'out', or 'none' when the set has no target for it.
// Targets are compared by size (the sign is ignored), as the feel-targets tool does for pitch and roll.
export function checkTarget(set, key, value) {
  const t = (FIRST_TARGETS[set] || {})[key];
  if (!t) return 'none';
  if (value == null || typeof value !== 'number' || !isFinite(value)) return 'out';
  const v = Math.abs(value);
  return v >= t[0] && v <= t[1] ? 'in' : 'out';
}
export const targetRange = (set, key) => (FIRST_TARGETS[set] || {})[key] || null;
