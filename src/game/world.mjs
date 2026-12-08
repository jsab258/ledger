// The stage 1 world state, built from data for one seed. This is the record the
// monitors read by harness/monitor-paths.json: LEDGER.G keeps every path the
// collector probes, at the exact names the frozen paths name (tom is the lead's
// record path; the person is Frank Nowak, RULINGS 24 Nov).
//
// A1 proves no story, so the world is the lead walking his street and a handful
// of anonymous walkers, all moved only by the fixed step (played, never set).

// One anonymous walker, placed by the seeded source so the same seed gives the
// same street. Walkers are not named people (no name, not in G.named).
function makeWalker(id, random, waypoints) {
  const x0 = waypoints[0][0];
  return {
    x: x0,
    z: 0,
    space: 'street',
    moving: true,
    mode: 'walk',
    dead: false,
    holds: [],
    named: false,
    // the routine: a cycle of waypoints along the street (simulation state, saved)
    path: waypoints,
    pathIndex: 1,
  };
}

// The lead's record (the frozen path LEDGER.G.tom).
function makeFrank(numbers) {
  return {
    x: -8,
    z: 0,
    y: 0,
    space: 'street',
    moving: true,
    mode: 'walk',
    dead: false,
    holds: [],
    weapon: null,
    // the lead's own patrol (simulation state, saved)
    path: [[-8, 0], [8, 0]],
    pathIndex: 1,
    walkSpeed: numbers['walk.speedMetersPerSecond'],
  };
}

// Build the whole state for a fresh run. Deterministic: every draw is from the
// seeded source handed in, in a fixed order.
export function createWorld(seed, random, numbers) {
  const walkerCount = numbers['people.walkerCount'];
  const people = {};
  for (let i = 0; i < walkerCount; i++) {
    // a small cycle of waypoints along the street, laid down by the seed
    const n = 2 + (random.int(2)); // 2 or 3 waypoints
    const waypoints = [];
    for (let w = 0; w < n; w++) waypoints.push([-20 + random.range(0, 40), 0]);
    people['walker-' + i] = makeWalker('walker-' + i, random, waypoints);
  }
  return {
    v: 1,
    seed,
    tom: makeFrank(numbers),
    people,
    named: [],
    car: { x: 4.1, z: 37.4, ang: 0 },
    money: {
      clean: numbers['money.pocketPence'],
      dirty: numbers['money.tinPence'],
    },
    // the monitor's economy, deed, telling and Ledger records (all empty at A1)
    x: { v: 1, econ: { holders: {}, flows: [], old: 0 } },
    ev: {},
    transfers: [],
    ledger: { book: { entries: [] } },
    scene: { range: true },
    // wall-clock only, never saved (the monitors drain tickMs; townMs is one number)
    perfLog: { tickMs: [], townMs: 0 },
  };
}
