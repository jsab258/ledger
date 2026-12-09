// Builds: A4 (Proves S01's walk; Finish "Frank walks from the ferry to Mickey's door by keys alone").
// The S01 walk driver: from the title it presses New game, waits for control, then walks Frank from the ferry
// landing up The Quay and into Quay Street until the use prompt names Mickey's. By keys alone and by cues: the
// signs and name plates the game's door reports as drawn (places()), the road ahead when no sign is in view
// (road()), and the prompts the harness reads (screen()). No world position is read and no tick count steers it;
// a harness reload or the pad in place of its keys leaves it walking.
const TARGET = /mickey/i;
const STEER = 0.06; // the sign may sit this far off the middle of the page before he turns
export default async function (door, { seed } = {}) {
  // New game by Enter alone (the ferry shot ends by itself, A4-O1); single polls until control is his.
  await door.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
  for (let n = 0; n < 1500; n++) {
    const c = await door.control();
    if (c && c.movesFrank) break;
    await door.tick({ steps: 5 });
    if (n === 1499) throw new Error('control never came within the walk driver');
  }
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
  const steerTo = async (sx) => {
    const d = sx - 0.5;
    await turn(d < -STEER, d > STEER);
  };
  let seen = { places: 0 };
  for (let n = 0; n < 2000; n++) {
    await door.tick({ steps: 5 });
    const sc = await door.screen();
    const prompts = (sc && sc.prompts) || [];
    if (prompts.some((p) => TARGET.test(typeof p === 'string' ? p : p.text || ''))) break;
    const pl = await door.places();
    const places = (pl && pl.places) || [];
    seen = { places: places.length, near: places.filter((p) => p.band === 'near').length };
    const mick = places.find((p) => TARGET.test(p.text || ''));
    const near = places.filter((p) => p.band === 'near');
    const plate = places.find((p) => /quay street/i.test(p.text || ''));
    if (mick && (mick.band === 'near' || !near.length)) {
      await steerTo(mick.at.x); // the sign over the door, once it is near or nothing else is
    } else if (plate && plate.band === 'near' && plate.at.y < 0.9) {
      await steerTo(plate.at.x); // the street's name plate at the corner: walk to it, then up the street
    } else {
      const rd = await door.road();
      const edges = (rd && rd.edges) || [];
      if (edges.length) await steerTo(edges[edges.length - 1].to.x); // follow the way ahead as it is drawn
      else {
        const br = (rd && rd.branches) || [];
        const b = br.length ? br[0].screenAngleDeg : 0;
        await steerTo(0.5 + Math.max(-0.5, Math.min(0.5, b / 360)));
      }
    }
    if (n === 1999) throw new Error('the walk driver never came to Mickey\'s door (' + JSON.stringify(seen) + ')');
  }
  await turn(false, false);
  await door.press({ device: 'keyboard', control: 'KeyW', action: 'up' });
  const sc = await door.screen();
  const prompts = (sc && sc.prompts) || [];
  return { seed, named: prompts.some((p) => TARGET.test(typeof p === 'string' ? p : p.text || '')), prompts: prompts.slice(0, 3) };
}
