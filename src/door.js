// Builds: 9.13.3 TP-08.3 TP-08.4 TP-09 L5 (the test door: seeded launch, the stepped clock, saves as hand-overs, perf).
// The only calls a driver, an oracle or a bot may make: launch, press, tick, save, restore, perf, places,
// road, control. (screen and mix are the harness's own reads of what is drawn and played.) The door gives
// no record of the simulation, no holding, no world position. It belongs to the shell, above the
// simulation: the simulation never imports it.
import { install } from '../harness/clock.mjs';
import { CLOCK_OPTIONS, clock, tickOfMinute } from './game/time.js';
import { num } from './game/data.js';

const PERF_TICKS = num('tech.perf_window_ticks');
const KEY_TEXT = { Space: ' ', Enter: 'Enter', Escape: 'Escape', Tab: 'Tab', Backspace: 'Backspace' };
// the pad's buttons by the standard layout's places (the door contract's names)
const PAD_BUTTON = { PadA: 0, PadB: 1, PadX: 2, PadY: 3, PadLB: 4, PadRB: 5, PadLT: 6, PadRT: 7, PadBack: 8, PadStart: 9, PadLS: 10, PadRS: 11, PadUp: 12, PadDown: 13, PadLeft: 14, PadRight: 15 };

// A seed for a player's own launch (no door): the one place the machine's chance is read, in the shell.
export function playersSeed() {
  const a = new Uint32Array(1);
  crypto.getRandomValues(a);
  return a[0];
}
// Puts the harness's clock and seeded source on the page for this seed.
export function installClock(seed) {
  return install(globalThis, seed >>> 0, CLOCK_OPTIONS);
}

// x: what only the main file has (the fixed step, the world's start, the save text and its loading, the logs).
export function makeDoor(x) {
  const saves = new Map(); // saves as hand-overs, by name, for this page's life
  let stepsRun = 0; // the step counter since launch: every step runs through LEDGER.step, the game's own fixed step
  const failed = (error) => ({ ok: false, error: String(error).slice(0, 2000) });
  const frameNow = () => (window.__ledgerReads ? window.__ledgerReads.screen().frame : x.frames());
  const door = {
    async launch(a = {}) {
      if (!Number.isInteger(a.seed) || (a.clock !== 'stepped' && a.clock !== 'real')) return failed('launch needs a seed and a clock of stepped or real');
      installClock(a.seed);
      x.setStepped(a.clock === 'stepped');
      if (Number.isInteger(a.width) && Number.isInteger(a.height) && a.width > 0 && a.height > 0) x.sizeTo(a.width, a.height);
      x.freshTitle(); // the world as the page first shows it, made again from this seed
      stepsRun = 0;
      if (x.bankReset) x.bankReset(); // the game's own accumulator starts a launch empty
      clock().set(tickOfMinute(x.G.t));
      // the logs start afresh with the launch: what the page stepped and drew before it, on the machine's
      // clock, is no part of this launch's record (B-038)
      x.tickLog.fresh();
      x.frameLog.fresh();
      await x.ready();
      if (a.save) {
        const r = await door.restore({ name: a.save });
        if (!r.ok) return r;
        return { ok: true, seed: a.seed >>> 0, build: x.build, save: a.save };
      }
      x.present();
      return { ok: true, seed: a.seed >>> 0, build: x.build };
    },
    // Runs whole logic steps, each through LEDGER.step, then shows the result once.
    // frames: presents once a frame, banking dt = 1/fps in the game's own accumulator (8.11.2) and running
    // the whole steps it owes; fps is required (30, 60 or 144, never a default); untilSteps stops once the step
    // counter since launch reaches that many steps; the answer gives the frames run and the step count reached.
    async tick(a = {}) {
      if (Number.isInteger(a.frames) && a.frames >= 1) {
        if (![30, 60, 144].includes(a.fps)) return failed('a frames call needs fps of 30, 60 or 144');
        const fps = a.fps;
        const until = Number.isInteger(a.untilSteps) ? a.untilSteps : Infinity;
        if (!x.bank) return failed('a frames call needs the game\'s own frame bank');
        let ran = 0;
        for (let i = 0; i < a.frames; i++) {
          if (stepsRun >= until) break;
          let n = x.bank(1 / fps); // the game's own bank, never a copy of it
          if (stepsRun + n > until) n = until - stepsRun; // the last frame stops exactly on the step counter
          for (let j = 0; j < n; j++) {
            window.LEDGER.step();
            stepsRun++;
          }
          x.present();
          ran++;
        }
        return { ok: true, frames: ran, steps: stepsRun };
      }
      if (!Number.isInteger(a.steps) || a.steps < 1) return failed('tick needs a whole number of steps');
      for (let i = 0; i < a.steps; i++) {
        window.LEDGER.step();
        stepsRun++;
      }
      x.present();
      return { ok: true, steps: a.steps };
    },
    async press(a = {}) {
      if (a.device === 'pad') {
        // a stubbed pad, read by the game's one input layer as a real pad is (main.js padStep)
        const stick = a.control === 'PadStickL' ? 0 : a.control === 'PadStickR' ? 2 : -1;
        if (stick < 0 && !(a.control in PAD_BUTTON)) return failed('no such pad control: ' + a.control);
        const at = a.stick && Number.isFinite(a.stick.x) && Number.isFinite(a.stick.y) ? a.stick : { x: 0, y: 0 };
        if (a.action === 'down' || a.action === 'tap') x.padSet(stick >= 0 ? { axis: stick, x: at.x, y: at.y } : { button: PAD_BUTTON[a.control], down: true });
        if (a.action === 'up' || a.action === 'tap') x.padSet(stick >= 0 ? { axis: stick, x: 0, y: 0 } : { button: PAD_BUTTON[a.control], down: false });
        return { ok: true };
      }
      if (a.device === 'mouse') {
        // B4 (verb:strike, verb:guard): the verb book's mouse bindings reach the door as the game's own mouse
        // buttons, pressed on the canvas the player clicks (mousedown) and released on the window (mouseup).
        const M = { MouseLeft: 0, MouseMiddle: 1, MouseRight: 2 };
        if (!(a.control in M)) return failed('no such mouse control: ' + a.control);
        const btn = M[a.control];
        const init = { button: btn, buttons: 1 << btn, bubbles: true, cancelable: true };
        const cv = document.getElementById('c') || window;
        if (a.action === 'down' || a.action === 'tap') {
          if ((a.action === 'down' || a.action === 'tap')) cv.dispatchEvent(new MouseEvent('mousedown', init));
        }
        if (a.action === 'up' || a.action === 'tap') window.dispatchEvent(new MouseEvent('mouseup', init));
        return { ok: true };
      }
      if (a.device !== 'keyboard') return failed('only the keyboard and the pad are wired to the door yet (' + a.device + ')');
      const init = { code: a.control, key: KEY_TEXT[a.control] || (/^Key[A-Z]$/.test(a.control) ? a.control.slice(3).toLowerCase() : /^Digit[0-9]$/.test(a.control) ? a.control.slice(5) : a.control), bubbles: true, cancelable: true };
      if (a.action === 'down' || a.action === 'tap') window.dispatchEvent(new KeyboardEvent('keydown', init));
      if (a.action === 'up' || a.action === 'tap') window.dispatchEvent(new KeyboardEvent('keyup', init));
      return { ok: true };
    },
    async save(a = {}) {
      if (!/^[A-Za-z0-9_.-]{1,64}$/.test(a.name || '')) return failed('a save needs a plain name');
      const text = JSON.stringify({ week: x.saveText(), phase: x.G.story.phase }); // the week's own save holds the people and the clock
      saves.set(a.name, text);
      return { ok: true, name: a.name, bytes: text.length };
    },
    async restore(a = {}) {
      const text = saves.get(a.name);
      if (!text) return failed('no save called ' + a.name);
      const s = JSON.parse(text);
      if (!x.loadWeek(s.week, s.phase)) return failed('the save called ' + a.name + ' did not load');
      await x.ready();
      x.present();
      return { ok: true, name: a.name };
    },
    // Logic and frame times over the ticks kept (at least 600 before it means anything: 9.13.3).
    perf() {
      const logic = x.tickLog.read();
      const frame = x.frameLog.read();
      const t = ({ medianMs, p99Ms, p999Ms, worstMs }) => ({ medianMs, p99Ms, p999Ms, worstMs });
      return { ticks: logic.ticks, logic: t(logic), frame: t(frame) };
    },
    // The signs and name plates drawn this frame, where they stand on the page (9.13.3's experience pass; A4).
    places() {
      return { frame: frameNow(), places: x.placesCue ? x.placesCue() : [] };
    },
    // The road or pavement ahead as a player reads it (9.13.3's experience pass; A4): the ways he stands on and
    // near, their direction in his view (0 ahead, positive right), and the doors near him. Never his position.
    road() {
      if (x.roadCue) return Object.assign({ frame: frameNow() }, x.roadCue());
      return { frame: frameNow(), mode: x.G.tom.inCar ? 'car' : 'foot', edges: [], branches: [], obstacles: [], doorways: [] };
    },
    control() {
      return x.control();
    },
  };
  door.needsTicks = PERF_TICKS;
  return door;
}
