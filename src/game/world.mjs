// The stage 1 world state, built from data for one seed. This is the record the
// monitors read by harness/monitor-paths.json: LEDGER.G keeps every path the
// collector probes, at the exact names the frozen paths name (tom is the lead's
// record path; the person is Frank Nowak, RULINGS 24 Nov). Every number comes
// from data (the numbers map), none is written here (STAGE-1-PROMPT heading 2).
//
// A1 proves no story, so the world is the lead walking his street and a handful
// of anonymous walkers, all moved only by the fixed step (played, never set).

// One anonymous walker, placed by the seeded source so the same seed gives the
// same street. Walkers are not named people (no name, not in G.named).
function makeWalker(id, waypoints) {
  return {
    x: waypoints[0][0],
    z: waypoints[0][1],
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
  const z = numbers['street.z'];
  return {
    x: numbers['street.frankPatrolA'],
    z,
    y: z,
    space: 'street',
    moving: true,
    mode: 'walk',
    dead: false,
    holds: [],
    weapon: null,
    // the lead's own patrol (simulation state, saved)
    path: [[numbers['street.frankPatrolA'], z], [numbers['street.frankPatrolB'], z]],
    pathIndex: 1,
  };
}

// Build the whole state for a fresh run. Deterministic: every draw is from the
// seeded source handed in, in a fixed order.
export function createWorld(seed, random, numbers) {
  const z = numbers['street.z'];
  const xMin = numbers['street.xMin'];
  const xMax = numbers['street.xMax'];
  const wMin = numbers['street.walkerWaypointsMin'];
  const wMax = numbers['street.walkerWaypointsMax'];
  const people = {};
  for (let i = 0; i < numbers['people.walkerCount']; i++) {
    // a small cycle of waypoints along the street, laid down by the seed
    const n = wMin + random.int(wMax - wMin + 1);
    const waypoints = [];
    for (let w = 0; w < n; w++) waypoints.push([xMin + random.range(0, xMax - xMin), z]);
    people['walker-' + i] = makeWalker('walker-' + i, waypoints);
  }
  return {
    v: 1,
    seed,
    tom: makeFrank(numbers),
    people,
    named: [],
    car: { x: numbers['street.carX'], z: numbers['street.carZ'], ang: 0 },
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
