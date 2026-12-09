// Builds: A4 (Proves S01's walk; Finish "Frank walks from the ferry to Mickey's door by keys alone").
// The S01 walk driver: from the title it presses New game, waits for control, then walks Frank from the ferry
// landing up The Quay and into Quay Street until the use prompt names Mickey's. By keys alone and by cues: the
// road and the doors the game's own door reports (road()), and the prompts the harness reads (screen()). No tick
// count steers it and no world position is read; a harness reload or the pad in place of its keys leaves it walking.
const ENTER_STEPS = { step: 5, poll: 5 };
const TARGET_DOOR = 'd_qs_1'; // harness/whitelist.json: Mickey's front door, map.json x 125.125, y 9.15
const DOOR_STOP_M = 2.0; // well inside the whitelist's door radius 2.5 and the prompt's 2.2
const TURN_DEG = 8;
export default async function (door, { seed } = {}) {
  // New game by Enter alone (the ferry shot ends by itself, A4-O1); single polls until control is his.
  await door.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
  for (let n = 0; n < 1500; n++) {
    const c = await door.control();
    if (c && c.movesFrank) break;
    await door.tick({ steps: ENTER_STEPS.poll });
    if (n === 1499) throw new Error('control never came within the walk driver');
  }
  // the keys are held through the walk; A and D are tapped to steer by the road's own bearing
  await door.press({ device: 'keyboard', control: 'KeyW', action: 'down' });
  let left = false,
    right = false;
  const turn = async (l, r) => {
    if (l !== left) {
      await door.press({ device: 'keyboard', control: 'KeyA', action: l ? 'down' : 'up' });
      left = l;
    }
    if (r !== right) {
      await door.press({ device: 'keyboard', control: 'KeyD', action: r ? 'down' : 'up' });
      right = r;
    }
  };
  const nearestBearing = (cue) => {
    const onRoad = (cue.on || []).length > 0;
    const doorCue = (cue.doorways || []).find((d) => d.id === TARGET_DOOR);
    // off every way (the landing, the apron): head for the nearest way. On a way: the door once it is in
    // reach of his eyes, else the way that leads to it (Quay Street), else the nearest way.
    if (!onRoad) {
      if (cue.nearest) return { bearing: cue.nearest.bearingDeg, distance: cue.nearest.distanceM, where: cue.nearest.id };
      return { bearing: 0, distance: Infinity, where: 'none' };
    }
    if (doorCue) return { bearing: doorCue.bearingDeg, distance: doorCue.distanceM, where: 'door' };
    const qs = (cue.branches || []).find((b) => b.id === 'quay_street');
    if (qs) return { bearing: qs.bearingDeg, distance: qs.distanceM, where: 'quay street' };
    if (cue.nearest) return { bearing: cue.nearest.bearingDeg, distance: cue.nearest.distanceM, where: cue.nearest.id };
    return { bearing: 0, distance: Infinity, where: 'none' };
  };
  let at = null;
  for (let n = 0; n < 1400; n++) {
    await door.tick({ steps: ENTER_STEPS.step });
    const cue = await door.road();
    at = nearestBearing(cue);
    if (at.where === 'door' && at.distance <= DOOR_STOP_M) break;
    const b = at.bearing;
    await turn(b < -TURN_DEG, b > TURN_DEG);
    if (n === 1399) throw new Error('the walk driver never came to Mickey\'s door (last cue ' + JSON.stringify(at) + ')');
  }
  await turn(false, false);
  await door.press({ device: 'keyboard', control: 'KeyW', action: 'up' });
  // the prompt the harness reads names Mickey's: the cue the oracle judges on
  const sc = await door.screen();
  const prompts = (sc && sc.prompts) || [];
  const named = prompts.some((p) => /mickey/i.test(typeof p === 'string' ? p : JSON.stringify(p)));
  return { seed, at, named, prompts: prompts.slice(0, 3) };
}
