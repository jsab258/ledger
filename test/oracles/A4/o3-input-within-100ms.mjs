// A4-O3 Input answers within 100 ms, on keys and on the pad.
// Source: STAGE-1-PROMPT heading 5 A4 Finish "input answers within 100 ms"; A4 Builds 1.1.1 (Standard ER-INPUT-01:
// "every action answers within 100 ms"; "turning is quick, starting and stopping have a short ease") and 6.6 (the pad,
// every verb on both devices; VERB-BOOK "Left stick move"); blueprint 8.11.2 (the fixed 1/60 s logic step: 100 ms is
// 6 steps on the stepped clock). Expected, each seed, in control (A1-O9's way: Enter, one tick, Escape, single ticks),
// Frank read every step by the monitor channel:
//   - still 60 steps first (moved at most 0.05 m);
//   - pad (first, from where control came): the left stick pushed up (door.press pad PadStickL, stick 0, 1): moved
//     more than 0.005 m by the 6th step; held 120 steps; let go: his step shrinks below the held step by the 6th step;
//   - keys, after 120 still steps: KeyW down: Frank has moved more than 0.005 m by the 6th step; held 120 steps; KeyD added (W and D): his
//     heading turns by more than 5 degrees by the 6th step; both let go: his step shrinks below the held step by the
//     6th step;
//   - no page error.
// Kept as a regression guard if it passes on the head (marked so in README.md): the walk on the new street must keep it.
import { distOf, guarded, report } from '../A1/lib.mjs';
import { SEEDS, open, frankOf, toControl } from './a4lib.mjs';
const SOURCE = 'A4 Finish "input answers within 100 ms"; 1.1.1 ER-INPUT-01; 6.6; VERB-BOOK left stick; 8.11.2 (6 steps)';
const ANSWER = 6, MOVED = 0.005, TURN_DEG = 5, HOLD = 120;
await guarded('A4-O3 input within 100 ms', SOURCE, async () => {
  const dist = distOf(process.argv);
  const per = [];
  for (const seed of SEEDS) {
    const g = await open(dist, seed, 'o3');
    try {
      if (!g.launched || g.launched.ok !== true) throw new Error('launch failed');
      await toControl(g);
      const at = async () => { const f = await frankOf(g); return { x: f.x, y: f.y }; };
      const tick = () => g.door.tick({ steps: 1 });
      const p0 = await at(); await g.door.tick({ steps: 60 }); const p1 = await at();
      const still = Math.hypot(p1.x - p0.x, p1.y - p0.y);
      // the first step (1..ANSWER) at which f(prev, now, start) holds, else null
      const within = async (test) => { const start = await at(); let prev = start; for (let n = 1; n <= ANSWER; n++) { await tick(); const now = await at(); if (test(prev, now, start)) return n; prev = now; } return null; };
      const press = (device, control, action, stick) => g.door.press(stick ? { device, control, action, stick } : { device, control, action });
      const heldStep = async () => { const a = await at(); await tick(); const b = await at(); return { d: Math.hypot(b.x - a.x, b.y - a.y), hx: b.x - a.x, hy: b.y - a.y }; };
      // pad first, from the spot where control came (open ground on every seed), so no wall cuts the held step
      const pr = await press('pad', 'PadStickL', 'down', { x: 0, y: 1 });
      const pStart = await within((p, n, s) => Math.hypot(n.x - s.x, n.y - s.y) > MOVED);
      await g.door.tick({ steps: HOLD });
      const hP = await heldStep();
      await press('pad', 'PadStickL', 'up', { x: 0, y: 0 });
      const pStop = await within((p, n) => Math.hypot(n.x - p.x, n.y - p.y) < hP.d * 0.95);
      await g.door.tick({ steps: 120 });
      // keys
      await press('keyboard', 'KeyW', 'down');
      const kStart = await within((p, n, s) => Math.hypot(n.x - s.x, n.y - s.y) > MOVED);
      await g.door.tick({ steps: HOLD });
      const hW = await heldStep();
      await press('keyboard', 'KeyD', 'down');
      const kTurn = await within((p, n) => { const dx = n.x - p.x, dy = n.y - p.y; if (Math.hypot(dx, dy) < 1e-6) return false; const c = (dx * hW.hx + dy * hW.hy) / (Math.hypot(dx, dy) * hW.d); return Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI > TURN_DEG; });
      await g.door.tick({ steps: HOLD });
      const hWD = await heldStep();
      await press('keyboard', 'KeyW', 'up'); await press('keyboard', 'KeyD', 'up');
      const kStop = await within((p, n) => Math.hypot(n.x - p.x, n.y - p.y) < hWD.d * 0.95);
      const r = { seed, still: +still.toFixed(3), keysStart: kStart, keysTurn: kTurn, keysStop: kStop, padPress: !!(pr && pr.ok), padStart: pStart, padStop: pStop, heldStep: +hW.d.toFixed(4), padHeldStep: +hP.d.toFixed(4), pageErrors: g.errors.length };
      r.pass = still <= 0.05 && [kStart, kTurn, kStop, pStart, pStop].every((n) => n !== null && n <= ANSWER) && r.padPress && g.errors.length === 0;
      per.push(r);
    } finally { await g.close(); }
  }
  report('A4-O3 input within 100 ms', SOURCE, per.every((r) => r.pass), per);
});
