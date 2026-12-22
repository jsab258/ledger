// B4 builder's test (1.3.4; his ladder in combat-design.md, rung 5 "Lands a committed blow"; 1.3.1 revision 1, CS-02 and
// CS-05, "a guarded blow on the forearms"; B-269): which of Frank's blows are the ladder's strike. Played in the Fight
// ring's ladder scene by the game's own keys and mouse, through the door; the page is read, never set.
//   node test/builder/b4_strike_deed.mjs DIST SEED [CLIMBS]
// exit 0 when every case holds
// Each climb: stare, square up, threaten, shove, then blows until one meets him. The shove leaves him 2.45 m off, past the
// 2.0 m Frank closes from (1.3.3), so the first blow falls short: nothing is written of it. The blow that meets him,
// stopped on his guard or not, is one strike in the town's record, at its own step, and the blows after it are no more.
// Climbs differ by how long Frank waits, so that some first blows are stopped and some are not; the test wants both.
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { openGame } from '../oracles/A1/lib.mjs';
import { start } from '../drivers/lab-fight/ladder.mjs';
const [dist, seedS, climbsS] = process.argv.slice(2),
  seed = Number(seedS),
  CLIMBS = Number(climbsS || 14);
let bad = 0,
  n = 0;
const check = (what, ok, detail) => { n++; if (!ok) bad++; console.log((ok ? 'PASS ' : 'FAIL ') + what + ' :: ' + JSON.stringify(detail === undefined ? null : detail).slice(0, 300)); };
const g = await openGame(dist, { seed, log: join(tmpdir(), `b4-strike-deed-${seed}.door.jsonl`) });
const tap = (device, control) => g.door.press({ device, control, action: 'tap' }),
  tick = (steps) => g.door.tick({ steps });
// Frank's own blows in the fight's record, and the strikes in the town's (the lab writes a deed as the street does)
const read = () => g.page.evaluate(() => {
  const L = window.LEDGER, F = L.F;
  return {
    rung: F.rung, st: F.st, on: F.on, struck: !!F.struck, faults: (window.FAULTS || []).length,
    met: (F.tele || []).filter((e) => e.actor === 'player' && /^(hit_contact|block|miss)$/.test(e.ev)).map((e) => e.ev),
    strikes: Object.values(L.G.ev).filter((e) => e.kind === 'strike').length,
  };
});
const seen = { hit_contact: 0, block: 0, miss: 0 };
try {
  await start(g.door, { seed });
  await g.page.evaluate(() => { window.LEDGER_NORENDER = true; }); // the logic steps on; the picture costs more than it
  for (let c = 0; c < CLIMBS && !(seen.block && seen.hit_contact && seen.miss); c++) {
    if (c) { await tap('keyboard', 'KeyR'); await tick(30); } // the ring's own Reset: the scene from its start
    await tap('keyboard', 'KeyF');
    for (let i = 0; i < 3; i++) { await tick(45); await tap('mouse', 'MouseLeft'); }
    await tick(45);
    let r = await read();
    if (r.rung !== 4 || r.strikes) { check(`climb ${c + 1}: up to the shove, and no strike yet`, r.rung >= 4 && !r.strikes, r); if (r.strikes) continue; }
    let first = null,
      before = null;
    for (let b = 0; b < 10 && !first; b++) {
      await tap('mouse', 'MouseLeft');
      for (let k = 0; k < 20 && !first; k++) {
        before = r;
        await tick(1);
        r = await read();
        if (r.met.length > before.met.length) {
          const what = r.met[r.met.length - 1];
          seen[what]++;
          if (what === 'miss') check(`climb ${c + 1}: a blow that meets nobody writes no strike`, r.strikes === 0 && !r.struck, [r.met, r.strikes]);
          else first = what;
          break;
        }
      }
      if (!first) for (let k = 0; k < 60 + 7 * c; k += 5) { await tick(5); r = await read(); if (r.st === 'idle' && k >= 7 * c) break; }
    }
    if (!first) { check(`climb ${c + 1}: a blow met him`, false, r); continue; }
    check(`climb ${c + 1}: his first blow to meet him, ${first === 'block' ? 'stopped on his guard' : 'landing'}, is one strike, written at that step`, before.strikes === 0 && r.strikes === 1 && r.struck, [r.met, before.strikes, r.strikes]);
    for (let b = 0; b < 2; b++) { await tick(60); await tap('mouse', 'MouseLeft'); }
    await tick(20);
    r = await read();
    check(`climb ${c + 1}: and the blows after it are no more`, r.strikes === 1 && r.faults === 0, [r.met, r.strikes, r.faults]);
  }
  check('a miss, a blow stopped and a blow landing were all seen', seen.miss && seen.block && seen.hit_contact, seen);
} finally {
  await g.close();
}
console.log(bad ? `${bad} of ${n} failed` : `all ${n} cases hold`);
process.exit(bad ? 1 : 0);
