// One fixed logic step's pure work (blueprint 8.11.2; TECH-PLAN section 5).
// This file holds no time measurement, no randomness of its own and no reading
// of the clock beyond what the caller hands in: the door measures and times, and
// every draw comes from the harness's seeded source (STAGE-1-PROMPT heading 2).
// It never imports src/render/, ui.js or audio.js (blueprint 9.13.1, TP-05).

// Move one person one step toward (tx, tz). Returns true when they arrive.
// A step of zero distance (already there) arrives too, so no tolerance literal
// is needed and there is no division by zero.
function arrive(person, tx, tz, speed, dt) {
  const dx = tx - person.x;
  const dz = tz - person.z;
  const dist = Math.hypot(dx, dz);
  const step = speed * dt;
  if (dist <= step) {
    person.x = tx;
    person.z = tz;
    return true;
  }
  person.x += (dx / dist) * step;
  person.z += (dz / dist) * step;
  return false;
}

// Walking: each person moves along their routine's waypoint cycle by the fixed
// step's distance. Played, never set: nothing teleports anyone.
export function stepMove(G, numbers) {
  const dt = numbers['step.logicStepSeconds'];
  const speed = numbers['walk.speedMetersPerSecond'];
  for (const person of [G.tom, ...Object.values(G.people)]) {
    const path = person.path;
    if (!path || !path.length) continue;
    const target = path[person.pathIndex % path.length];
    if (arrive(person, target[0], target[1], speed, dt)) {
      person.pathIndex = (person.pathIndex + 1) % path.length;
    }
    person.moving = true;
  }
}

// The town's own step (the hourly call spread over ticks, TECH-PLAN 5 and 6).
// A1's town is small, so the whole call runs in the tick where the hour turns;
// the job queue's 2 ms allowance is honoured because the work is far under it.
export function townStep(G, clock, random, numbers) {
  const stepsPerHour = numbers['clock.stepsPerGameHour'];
  if (clock.tick % stepsPerHour !== 0) return;
  // A fresh hour: each walker picks their next waypoint (seeded, so the same
  // seed gives the same week). Nothing else is owed before any story.
  for (const person of Object.values(G.people)) {
    const path = person.path;
    if (!path || !path.length) continue;
    person.pathIndex = random.int(path.length);
  }
}
