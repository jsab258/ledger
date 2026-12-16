// Builds: 1.4.2 1.4.3 2.2.3 2.2.4 G12 6.11.5 LAB-STEALTH-LIGHTDARK LAB-STEALTH-NOISYFLOOR (B6, Sight and sound).
// One sight and sound map for the lab and the town (G12): the light on Frank, the light's reach at a given light,
// the reach of a footstep by surface, gait, hour and weather, and the careful lab bot (6.11.5 Test B) played on the
// game's own rules at the 1/60 s step. Every number is a row of data/labs.json stealth, each with its src.
// The lab's sight reach is CS-12's model (see the B6 decision line B-186); the town code's Perception.h reach disagrees
// and is not followed in the stage 1 browser build.
import LAB_TEXT from '../data/labs.json' with { type: 'text' };
const LAB = JSON.parse(LAB_TEXT);
export const STEALTH = LAB.stealth;
const LIGHTS = STEALTH.lights;
const SIGHT = STEALTH.sight;
const NOISE = STEALTH.noise;
const BOT = STEALTH.bot;

export function noiseReach(spec = {}) {
  if (spec.act !== 'footstep') return 0;
  // data/sounds.json surface ids map to CS-12's surface names (surf_wet is wet_cobbles and surf_iron is metal_deck)
  // Only CS-12's four surfaces and the drills' data/sounds.json ids (surf_wet, surf_iron, surf_flagstone) are mapped;
  // the town's other surface ids (surf_tarmac, surf_setts, surf_boards_lino) return 0 until a later step maps them.
  const alias = { surf_wet: 'wet_cobbles', surf_iron: 'metal_deck', surf_flagstone: 'dry_flags' };
  const surf = STEALTH.surface_noise[spec.surface] != null ? STEALTH.surface_noise[spec.surface] : STEALTH.surface_noise[alias[spec.surface]];
  if (!Number.isFinite(surf)) return 0;
  const hour = Number.isFinite(spec.hour) ? spec.hour : 3;
  if (hour >= NOISE.noon_from_hour && hour < NOISE.noon_until_hour) return 0;
  const slow = spec.gait === 'slow_walk' || spec.gait === 'gait_slow_walk';
  return (
    STEALTH.footstep_base_m *
    surf *
    (spec.crouch ? NOISE.crouch_factor : 1) *
    (slow ? NOISE.slow_walk_factor : 1) *
    (spec.rain ? NOISE.rain_factor : 1)
  );
}

export function sightReach(spec = {}) {
  const light = Number.isFinite(spec.light) ? Math.max(0, Math.min(1, spec.light)) : 1;
  let r = (SIGHT.base_m + SIGHT.per_light_m * light) * (spec.moving === false ? SIGHT.still_factor : 1);
  if (spec.crouch && light < SIGHT.crouch_dark_below_light) r *= SIGHT.crouch_dark_factor;
  return r;
}

// The drill's own light at Frank: a light zone of the drill (1.4.2), else its default. Null when the drill has none.
export function labLightAt(drill, x, z) {
  if (!drill || !Array.isArray(drill.light_zones)) return null;
  for (const z0 of drill.light_zones) if (x >= z0.x0 && x <= z0.x1 && z >= z0.y0 && z <= z0.y1) return z0.light;
  return Number.isFinite(drill.light_default) ? drill.light_default : 0.25;
}
export function inZone(zone, x, z) {
  return !!zone && x >= zone.x0 && x <= zone.x1 && z >= zone.y0 && z <= zone.y1;
}
export function zoneNamed(drill, id) {
  return ((drill && drill.light_zones) || []).find((q) => q.id === id) || null;
}
// The drill's own surface at a foot (Noisy floors: surf_iron, surf_wet); null when the drill has none.
export function labSurfaceAt(drill, x, z) {
  if (!drill || !Array.isArray(drill.surface_zones)) return null;
  for (const z0 of drill.surface_zones) if (x >= z0.x0 && x <= z0.x1 && z >= z0.y0 && z <= z0.y1) return z0.surface;
  return drill.surface_default || null;
}

// ---------- the careful lab bot (6.11.5 Test B; CS-12; combat_sim.py approach revision 1) ----------
const mulberry32 = (a) => () => {
  a |= 0;
  a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
function rngFor(seed, sceneIdx, i) {
  let h = ((seed >>> 0) ^ Math.imul(sceneIdx + 1, 0x9e3779b1) ^ Math.imul(i + 1, 0x85ebca6b)) >>> 0;
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35) >>> 0;
  return mulberry32((h ^ (h >>> 16)) >>> 0);
}
const SCENE_LIGHT = { doorway_dark: 'doorway', unlit_street: 'unlit_street', lamp: 'lamp', day: 'day' };
const SCENE_INDEX = {
  'doorway_dark|wet_cobbles': 0,
  'unlit_street|wet_cobbles': 1,
  'lamp|wet_cobbles': 2,
  'day|wet_cobbles': 3,
  'unlit_street|metal_deck': 4,
};
export function labBot(opts = {}) {
  const runs = opts.runs;
  const seed = (opts.seed >>> 0) || 0;
  const scene = String(opts.scene || '');
  const [lname, surface] = scene.split('|');
  const lk = SCENE_LIGHT[lname];
  if (!lk || !Number.isFinite(LIGHTS[lk]) || !Number.isFinite(STEALTH.surface_noise[surface]))
    return { error: 'unknown scene ' + scene };
  if (!Number.isInteger(runs) || runs < 1) return { error: 'runs must be a whole number' };
  const light = LIGHTS[lk];
  const zeroReaction = opts.reaction === 0;
  const dt = 1 / 60;
  const TD = BOT.takedown_reach_m;
  const sight = (crouch, moving) => sightReach({ light, crouch, moving });
  // CS-12's careful play judges loud ground by the map's night reach (3.6 m base); the reported hear_m is the map's own at the scene's hour.
  const hear = (crouch, slow, rain) => noiseReach({ act: 'footstep', surface, gait: slow ? 'slow_walk' : 'walk', crouch, hour: 3, rain });
  // the scene's hour: by day for the day scene (12:00), night for the rest (03:00)
  const hour = lk === 'day' ? 12 : 3;
  const drySlow = hear(true, false, false) > TD;
  const gait = drySlow ? 'slow_walk' : 'walk';
  const reaches = {
    sight_moving_m: sight(true, true),
    sight_still_m: sight(true, false),
    hear_m: noiseReach({ act: 'footstep', surface, gait, crouch: true, hour, rain: false }),
    gait,
    hour,
  };
  const endings = {};
  const sceneIdx = SCENE_INDEX[scene] != null ? SCENE_INDEX[scene] : 0;
  let steps = 0;
  let rxCount = 0, rxSum = 0, rxMin = Infinity, rxMax = -Infinity;
  const add = (k) => (endings[k] = (endings[k] || 0) + 1);
  for (let i = 0; i < runs; i++) {
    const rng = rngFor(seed, sceneIdx, i);
    const rain = rng() < BOT.rain_chance;
    const glanceEvery = BOT.glance_every_s[0] + (BOT.glance_every_s[1] - BOT.glance_every_s[0]) * rng();
    const glanceLen = BOT.glance_len_s[0] + (BOT.glance_len_s[1] - BOT.glance_len_s[0]) * rng();
    const glancePhase = BOT.glance_phase_s[0] + (BOT.glance_phase_s[1] - BOT.glance_phase_s[0]) * rng();
    const shadow = rng() < BOT.shadow_chance;
    // careful play: crouched, slow on ground whose own step carries beyond the takedown reach
    const crouch = true;
    const slow = hear(true, false, rain) > TD;
    const speed = BOT.crouch_speed_mps * (slow ? BOT.slow_speed_share : 1);
    let dist = BOT.start_m,
      t = 0,
      uneasyAt = null,
      committed = false,
      waited = 0,
      n = 0,
      glanceActive = false,
      resumeAt = 0;
    let done = null;
    const maxSteps = Math.round(60 * BOT.max_run_s);
    while (dist > TD && n < maxSteps) {
      t += dt;
      n++;
      const phase = (((t + glancePhase) % glanceEvery) + glanceEvery) % glanceEvery;
      const glancing = phase < glanceLen;
      if (glancing && !glanceActive) glanceActive = true;
      else if (!glancing && glanceActive) {
        glanceActive = false;
        if (!zeroReaction) {
          const r = Math.max(0.001, BOT.reaction_mean_s + BOT.reaction_spread_s * (2 * rng() - 1));
          resumeAt = t + r;
          rxCount++;
          rxSum += r;
          if (r < rxMin) rxMin = r;
          if (r > rxMax) rxMax = r;
        }
      }
      let moving = true;
      if (glancing || t + 1e-9 < resumeAt) {
        moving = false;
      } else if (!committed) {
        const danger = Math.max(sight(true, true), hear(true, slow, rain)) + BOT.danger_margin_m;
        if (dist - speed * dt <= danger) {
          const left = glanceEvery - phase;
          const need = (dist - TD) / speed + BOT.commit_step_s;
          if (need < left) committed = true;
          else {
            moving = false;
            waited += dt;
            if (waited > BOT.held_back_waits * glanceEvery) {
              done = 'held_back';
              break;
            }
          }
        }
      }
      if (moving) dist -= speed * dt;
      if (glancing || (uneasyAt !== null && t >= uneasyAt)) {
        let reach = sight(crouch, moving);
        if (!moving && !shadow && light >= BOT.shadow_freeze_light) reach = sight(crouch, true) * BOT.shadow_freeze_factor;
        if (dist <= reach) {
          done = glancing ? 'spotted' : 'heard_turned';
          break;
        }
      }
      if (moving && uneasyAt === null && dist <= hear(crouch, slow, rain)) uneasyAt = t + BOT.unaware_turn_s;
    }
    steps += n;
    if (!done) {
      if (n >= maxSteps) done = 'held_back';
      else if (uneasyAt !== null && t + BOT.commit_step_s >= uneasyAt) done = 'heard_turned';
      else done = 'out';
    }
    add(done);
  }
  const reactions = zeroReaction || rxCount === 0
    ? { count: 0, mean_s: 0, min_s: 0, max_s: 0, source: '6.11.1 first values: reaction 0 (control run)' }
    : {
        count: rxCount,
        mean_s: +(rxSum / rxCount).toFixed(4),
        min_s: +rxMin.toFixed(4),
        max_s: +rxMax.toFixed(4),
        source: '6.11.1 first values: 0.25 s plus or minus 0.05 s a glance event, drawn from the seed',
      };
  return { runs, endings, steps, reactions, reaches };
}
