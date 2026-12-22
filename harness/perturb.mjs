// The perturbations for second routes (BUILD-METHOD 4.12 and 4.5 point 3; STAGE-1-PROMPT heading 4, "Routes").
// Built by the verifier hb-20261209-0744-verify, the harness piece due before A4. Frozen with harness/: read-only
// to the builder; only a verifier amends it, with an audit line.
//
//   import { pickRoute, pickMark, perturb } from '../../harness/perturb.mjs';
//   const route = pickRoute(['P', 'R'], seed);                 // the step block's Routes line, picked by seed
//   const { door: door2, applied } = perturb(door, { route, mark: pickMark(seed, lo, hi), replay: 600 });
//   ... hand door2 to the driver in place of door; the driver is never told ...
//   applied()  // what the harness did, kept apart from the door; a run whose route was never applied (complete
//              // false) is not a second route
//
// The wrapper has exactly the door's calls (harness/door-record.mjs CALLS), so the driver cannot tell it from the
// door, and every call still goes through the recorder and its log. What each route does:
//   P  pad for keys: every keyboard or mouse press the driver sends goes to the game as the pad press VERB-BOOK.md's
//      "The pad, first values" binds to it (the map below, frozen from that paragraph, settled 7 Dec 2026). W A S D
//      held become the left stick (Z held makes it a light touch, a slow walk); Shift held is the left
//      stick click held, from its press to its release. A key the paragraph gives no single pad press (the number
//      keys, typing, G, V, Space) stops the run with a "P cannot carry" error: route P is not valid for that driver
//      and the verifier picks again; it never counts against the game.
//   S  Save and Continue mid-way: when the driver's ticks reach the mark, the harness saves and at once restores that
//      save, and the driver goes on. The story must end as it would have.
//   R  a reload before the consequence: at the mark the harness saves; after `replay` further steps (the consequence
//      lies inside them) it restores that save, putting the game back to the mark, and the driver, which steers by
//      cues and never by tick counts (BUILD-METHOD 4.4), goes on from there and meets the consequence again.
//   H  another hour in the window, by the wait key: before the driver's first press or tick, the harness holds the
//      wait (Frank standing, no other key down) until the game clock reads at least an hour on, lets it go, and hands
//      the game to the driver. The caller gives clock() (the game minute, read by the monitor channel; the driver
//      never sees it) and window [lo, hi] (the story's window in game minutes): an hour that would end past hi is
//      refused with a RouteError, never shortened. The verifier picks again; it never counts against the game.
//   N  night, by the wait key: the same, until the caller's night() reads true (the lamps fully lit, read by the
//      monitor channel), and refused if the window ends first.
//   For H and N a wait that does not bring the clock on is a RouteError naming it ("the wait key does not bring the
//      clock on"), so a dead wait key is never mistaken for a pass and a long idle stand is never passed off as a
//      wait: the clock must run at least twice its idle pace over the wait (idle: a game minute in 120 logic steps;
//      measured at C5's opening, a waited hour took 1,801 steps, four times idle, and N from minute 936 to the lamps
//      fully lit 6,241), and the target must come within maxWaitSteps (12,000 by default). waitKey is the game's wait as bound when the route runs
//      (default KeyZ held standing still, src/player.js at C5's opening; the binding home's B held sitting,
//      data/verbs.json key.wait, comes with sitting at C2, and the caller then passes it after sitting down).
// The mark is a count of logic steps the driver has ticked since the wrapper was made; pickMark chooses it by seed
// inside the window the caller gives (the step's story window, before its consequence), never outside it.
export const BUILT = ['H', 'N', 'P', 'S', 'R'];
export const ROUTES = ['H', 'N', 'P', 'S', 'R'];
const CALLS = ['launch', 'press', 'tick', 'save', 'restore', 'screen', 'mix', 'perf', 'places', 'road', 'control'];

// VERB-BOOK.md "The pad, first values" (production/lane/blueprint/VERB-BOOK.md line 19), keys to pad, on foot, in
// talk, in the Ledger and in menus. "E use ... A use"; "C crouch ... B crouch"; "F grab ... Y grab"; "left mouse
// strike ... X strike"; "middle mouse a heavy without the hold ... RT with hands empty a heavy without the hold";
// "right mouse held guards ... RB guard"; "Tab the pick ... LB the pick"; "Q draws ... LT draws"; "R reloads ...
// RT reloads"; "L the Ledger ... D-pad up the Ledger"; "B sit ... down sit"; "T the watch ... left the watch";
// "X the hands pick ... right the hands pick"; "M the map ... View the map"; "Esc pauses ... Menu pauses";
// "H re-centres ... right stick click re-centres"; in talk and menus "Enter ... A says", "Backspace ... B steps
// back", "arrows ... the D-pad moving".
export const KEY_TO_PAD = Object.freeze({
  KeyE: 'PadA', Enter: 'PadA',
  KeyC: 'PadB', Backspace: 'PadB',
  KeyF: 'PadY',
  MouseLeft: 'PadX',
  MouseMiddle: 'PadRT', KeyR: 'PadRT',
  MouseRight: 'PadRB',
  Tab: 'PadLB',
  KeyQ: 'PadLT',
  KeyL: 'PadUp', ArrowUp: 'PadUp',
  KeyB: 'PadDown', ArrowDown: 'PadDown',
  KeyT: 'PadLeft', ArrowLeft: 'PadLeft',
  KeyX: 'PadRight', ArrowRight: 'PadRight',
  KeyM: 'PadBack',
  Escape: 'PadStart',
  KeyH: 'PadRS',
});
const MOVE = { KeyW: [0, 1], KeyS: [0, -1], KeyA: [-1, 0], KeyD: [1, 0] };
const RUN = new Set(['ShiftLeft', 'ShiftRight']);
const SLOW = 'KeyZ';
// "a light touch walks slowly": the stick's slow-walk deflection, the harness's first value (above the game's dead
// zone, well short of full).
export const SLOW_TOUCH = 0.35;

export class RouteError extends Error {}

// One route from the step block's list, by seed. 'none', [] or ['none'] gives null (the step runs from two seeds).
export function pickRoute(routes, seed) {
  const list = (Array.isArray(routes) ? routes : String(routes).split(/[\s,]+/)).map((r) => String(r).trim()).filter((r) => r && r !== 'none');
  if (!list.length) return null;
  const all = list.length === 1 && list[0] === 'all' ? ROUTES.slice() : list;
  for (const r of all) if (!ROUTES.includes(r)) throw new RouteError(`no such route: ${r} (H, N, P, S, R, all or none)`);
  return all[hash(seed, 1) % all.length];
}

// A mark inside [lo, hi] logic steps, by seed. The caller's window must lie inside the story's window and before
// its consequence; a window that is empty or reversed is refused, never widened.
export function pickMark(seed, lo, hi) {
  if (!Number.isInteger(lo) || !Number.isInteger(hi) || lo < 1 || hi < lo) throw new RouteError(`no mark can be picked in [${lo}, ${hi}]`);
  return lo + (hash(seed, 2) % (hi - lo + 1));
}

function hash(seed, salt) {
  let h = ((seed >>> 0) ^ Math.imul(salt, 0x9e3779b1)) >>> 0;
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35) >>> 0;
  return (h ^ (h >>> 16)) >>> 0;
}

// door: what openDoor (harness/door-record.mjs) returned. onApplied(event): awaited after each thing the harness
// does (the tests read the monitor channel there; drivers never see it).
export function perturb(door, { route, mark, replay = 600, onApplied, clock, night, window: win, waitKey = 'KeyZ', maxWaitSteps = 12000, waitChunk = 30, idleStepsPerMinute = 120 } = {}) {
  if (route == null) return { door, applied: () => ({ route: null, complete: false, events: [] }) };
  if (!ROUTES.includes(route)) throw new RouteError(`no such route: ${route}`);
  if (!BUILT.includes(route)) throw new RouteError(`route ${route} is not built yet (harness/perturb.mjs; due before C5)`);
  if ((route === 'S' || route === 'R') && !(Number.isInteger(mark) && mark >= 1)) throw new RouteError(`route ${route} needs a mark (pickMark)`);
  if (route === 'R' && !(Number.isInteger(replay) && replay >= 1)) throw new RouteError('route R needs replay, a whole number of steps');
  if ((route === 'H' || route === 'N') && typeof clock !== 'function') throw new RouteError(`route ${route} needs clock(), the game minute by the monitor channel`);
  if ((route === 'H' || route === 'N') && !(Array.isArray(win) && win.length === 2 && win[0] <= win[1])) throw new RouteError(`route ${route} needs window [lo, hi], the story's window in game minutes`);
  if (route === 'N' && typeof night !== 'function') throw new RouteError('route N needs night(), read by the monitor channel');
  const events = [];
  const note = async (e) => { events.push(e); if (onApplied) await onApplied(e); };
  const out = {};
  for (const c of CALLS) out[c] = (a) => door[c](a);
  let ticked = 0, applied = null;
  const SAVE = `perturb-${route}`;

  if (route === 'P') {
    const held = new Set();
    let running = false;
    const stick = () => {
      let x = 0, y = 0;
      for (const k of held) if (MOVE[k]) { x += MOVE[k][0]; y += MOVE[k][1]; }
      const m = Math.hypot(x, y);
      if (!m) return { x: 0, y: 0 };
      const s = (held.has(SLOW) ? SLOW_TOUCH : 1) / m;
      return { x: +(x * s).toFixed(4), y: +(y * s).toFixed(4) };
    };
    const sendStick = (a) => {
      const at = stick();
      return door.press({ device: 'pad', control: 'PadStickL', action: at.x || at.y ? 'down' : 'up', stick: at, ...(a.holdMs != null ? { holdMs: a.holdMs } : {}) });
    };
    out.press = async (a = {}) => {
      if (a.device === 'pad') return door.press(a);
      if (a.device !== 'keyboard' && a.device !== 'mouse') return door.press(a);
      const k = a.control;
      const down = a.action === 'down' || a.action === 'tap', up = a.action === 'up' || a.action === 'tap';
      if (MOVE[k] || k === SLOW) {
        let r;
        if (down) { held.add(k); r = await sendStick(a); }
        if (up) { held.delete(k); r = await sendStick(a); }
        await note({ route, key: k, action: a.action, pad: 'PadStickL', stick: stick() });
        return r;
      }
      if (RUN.has(k)) {
        // "Shift (held)" on keys, L3 held on the pad: down at the press, up at the release (his word of 21 Dec 2026, B4f
        // Finish 1; amended 22 Dec by hb-20261222-1221-verify on B-282: it was a click at each, the verb book's old toggle)
        let r = { ok: true };
        if (down && !running) { running = true; r = await door.press({ device: 'pad', control: 'PadLS', action: 'down' }); }
        if (up && running) { running = false; r = await door.press({ device: 'pad', control: 'PadLS', action: 'up' }); }
        await note({ route, key: k, action: a.action, pad: 'PadLS' });
        return r;
      }
      const pad = KEY_TO_PAD[k];
      if (!pad) throw new RouteError(`P cannot carry ${k}: VERB-BOOK's pad paragraph gives it no single pad press, so route P is not valid for this driver`);
      const r = await door.press({ device: 'pad', control: pad, action: a.action, ...(a.holdMs != null ? { holdMs: a.holdMs } : {}) });
      await note({ route, key: k, action: a.action, pad });
      return r;
    };
  } else if (route === 'H' || route === 'N') {
    // before the driver's first press or tick: hold the wait until the hour (H) or night (N), then hand over
    let done = false, from = null, to = null, steps = 0;
    const wait = async () => {
      if (done) return;
      done = true;
      from = await clock();
      if (from < win[0] || from > win[1]) throw new RouteError(`route ${route}: the game minute ${from} is outside the window [${win[0]}, ${win[1]}]`);
      const target = route === 'H' ? from + 60 : null;
      if (route === 'H' && target > win[1]) throw new RouteError(`route H: an hour from minute ${from} ends past the window's ${win[1]}`);
      const reached = async () => (route === 'H' ? (await clock()) >= target : !!(await night()));
      await door.press({ device: 'keyboard', control: waitKey, action: 'down' });
      await note({ route, at: 0, did: 'wait', key: waitKey, from });
      try {
        while (!(await reached())) {
          if (steps >= maxWaitSteps) throw new RouteError(`route ${route}: the wait key does not bring the clock on (minute ${from} to ${await clock()} in ${steps} steps)`);
          const r = await door.tick({ steps: waitChunk });
          if (!r || r.ok !== true) throw new RouteError('tick failed under the route: ' + JSON.stringify(r).slice(0, 200));
          steps += waitChunk;
          if ((await clock()) > win[1]) throw new RouteError(`route ${route}: the window ended at ${win[1]} before ${route === 'H' ? 'the hour' : 'night'}`);
        }
      } finally {
        await door.press({ device: 'keyboard', control: waitKey, action: 'up' });
      }
      const gained = (await clock()) - from;
      if (gained < (2 * steps) / idleStepsPerMinute) throw new RouteError(`route ${route}: the wait key does not bring the clock on (${gained.toFixed(1)} game minutes in ${steps} steps, idle pace ${(steps / idleStepsPerMinute).toFixed(1)})`);
      const t1 = await door.tick({ steps: 1 });
      if (!t1 || t1.ok !== true) throw new RouteError('tick failed under the route: ' + JSON.stringify(t1).slice(0, 200));
      steps += 1;
      to = await clock();
      await note({ route, at: 0, did: 'handed over', from, to, steps });
    };
    out.press = async (a) => { await wait(); return door.press(a); };
    out.tick = async (a) => { await wait(); return door.tick(a); };
    applied = () => ({ route, from, to, steps, complete: done && to != null, events: events.slice() });
  } else {
    // S and R: split the driver's ticks at the mark (and, for R, at the mark plus replay)
    let saved = false, restored = false;
    out.tick = async (a = {}) => {
      if (!Number.isInteger(a.steps) || a.steps < 1) return door.tick(a);
      let left = a.steps;
      const step = async (n) => { const r = await door.tick({ steps: n }); if (!r || r.ok !== true) throw new RouteError('tick failed under the route: ' + JSON.stringify(r).slice(0, 200)); ticked += n; left -= n; };
      while (left > 0) {
        const nextAt = !saved ? mark : route === 'R' && !restored ? mark + replay : Infinity;
        const n = Math.min(left, nextAt - ticked);
        if (n > 0) await step(n);
        if (ticked !== nextAt) continue;
        if (!saved) {
          const s = await door.save({ name: SAVE });
          if (!s || s.ok !== true) throw new RouteError('the route could not save: ' + JSON.stringify(s).slice(0, 200));
          saved = true;
          await note({ route, at: ticked, did: 'save', name: SAVE });
          if (route === 'S') {
            const r = await door.restore({ name: SAVE });
            if (!r || r.ok !== true) throw new RouteError('the route could not restore: ' + JSON.stringify(r).slice(0, 200));
            restored = true;
            await note({ route, at: ticked, did: 'restore', name: SAVE });
          }
        } else if (route === 'R' && !restored) {
          const r = await door.restore({ name: SAVE });
          if (!r || r.ok !== true) throw new RouteError('the route could not restore: ' + JSON.stringify(r).slice(0, 200));
          restored = true;
          await note({ route, at: ticked, did: 'restore', name: SAVE, back_to: mark });
        }
      }
      return { ok: true, steps: a.steps };
    };
    applied = () => ({ route, mark, replay: route === 'R' ? replay : undefined, ticked, saved, restored, complete: saved && restored, events: events.slice() });
  }
  if (!applied) applied = () => ({ route, complete: events.length > 0, events: events.slice() });
  return { door: Object.freeze(out), applied };
}
