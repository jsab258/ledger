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
    // B3f (B-231): the street's own name plate (kind name_plate), not a house's sign that carries the street's name
    // ('4 QUAY STREET'). At the 79 lens fewer signs beside the way are in the picture, so 'nothing else near' no
    // longer means he is close: Mickey's sign is made for only once it is near (or when no way is drawn ahead);
    // from afar he follows The Quay as it is drawn, which keeps him off the bench on its pavement.
    const plate = places.find((p) => p.kind === 'name_plate' && /^\s*quay street\s*$/i.test(p.text || '') && p.band === 'near' && p.at.y < 0.9);
    const rd = mick && mick.band === 'near' ? null : await door.road();
    const edges = (rd && rd.edges) || [];
    if (mick && mick.band === 'near') {
      await steerTo(mick.at.x); // the sign over the door, once it is near
    } else if (plate) {
      await steerTo(plate.at.x); // the street's name plate at the corner: walk to it, then up the street
    } else if (edges.length) {
      await steerTo(edges[edges.length - 1].to.x); // follow the way ahead as it is drawn
    } else if (mick) {
      await steerTo(mick.at.x); // no way drawn ahead: the sign over the door
    } else {
      const br = (rd && rd.branches) || [];
      const b = br.length ? br[0].screenAngleDeg : 0;
      await steerTo(0.5 + Math.max(-0.5, Math.min(0.5, b / 360)));
    }
    if (n === 1999) throw new Error('the walk driver never came to Mickey\'s door (' + JSON.stringify(seen) + ')');
  }
  await turn(false, false);
  await door.press({ device: 'keyboard', control: 'KeyW', action: 'up' });
  const sc = await door.screen();
  const prompts = (sc && sc.prompts) || [];
  return { seed, named: prompts.some((p) => TARGET.test(typeof p === 'string' ? p : p.text || '')), prompts: prompts.slice(0, 3) };
}
