// B3f builder probe (B-229): the Doors drill's stair hall as the player sees it. Plays the frozen B1 Doors driver's
// first pick by its own steps (the pick, the stair-hall door), then in the stair hall takes pictures and the door's
// nearBlackShare at the camera as it stands, and finishes the drill by the frozen driver (its last goal: try the
// locked stair by the pick). Prints the prompts, the room, each picture's path and the drill's end.
//   node test/builder/b3f_stairhall_probe.mjs DIST SEED OUTDIR
import { openGame } from '../oracles/A1/lib.mjs';
import * as doors from '../drivers/lab-walking/doors.mjs';
import { makeKeys, panelText } from '../drivers/lab-walking/lib.mjs';

const dist = process.argv[2] || 'dist';
const seed = Number(process.argv[3] || 1990);
const out = process.argv[4] || '.';
const g = await openGame(dist, { seed, log: `${out}/door-${seed}.jsonl` });
const door = g.door;
await doors.start(door, { seed });
const K = makeKeys(door);
const shot = async (name) => {
  const p = `${out}/${name}.png`;
  await g.page.screenshot({ path: p });
  const sc = await door.screen();
  console.log(name, p, 'nearBlack', sc.nearBlackShare, 'prompts', JSON.stringify((sc.prompts || []).map((x) => x.text)));
};
await shot('office');
// the first pick: to the stair hall door
for (let n = 0; n < 200; n++) {
  const st = await door.control({ what: 'state' }).catch(() => null);
  const t = await panelText(door);
  const sc = await door.screen();
  const combined = (sc.prompts || []).find((p) => (p.text || '').includes(' / '));
  if (t.includes('stair door') && combined) {
    const parts = combined.text.split(' / ');
    const want = parts.findIndex((x) => /stair hall/i.test(x));
    await K.tap('Tab');
    for (let i = 0; i < 20; i++) await door.tick({ steps: 1 });
    for (let i = 0; i < want; i++) { await K.tap('ArrowDown'); await door.tick({ steps: 1 }); }
    await K.tap('Enter');
    await door.tick({ steps: 40 });
    break;
  }
  await door.tick({ steps: 2 });
}
for (let i = 0; i < 4; i++) { await shot('hall_' + i); await door.tick({ steps: 30 }); }
await doors.default(door, { seed });
console.log('drill done; panel:', (await panelText(door)).slice(0, 200));
await shot('after');
await g.close();
process.exit(0);
