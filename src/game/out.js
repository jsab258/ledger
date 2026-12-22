// Builds: 9.13.1 TP-02.5 TP-05 (no layer calls upward; presentation reads state and writes only its own view).
// The simulation's way out to the screen. A system that has something to show or to ask says so here;
// presentation plugs itself in at start (ui.js) and does the showing. Nothing in src/game/ imports
// presentation. With nothing plugged in, a call is a fault of the system that made it, kept in FAULTS.
const shown = {};
export function plug(fns) {
  Object.assign(shown, fns);
}
const out =
  (name) =>
  (...args) => {
    const fn = shown[name];
    if (!fn) throw new Error('nothing is plugged in to show "' + name + '"');
    return fn(...args);
  };
export const sub = out('sub');
export const say = out('say');
export const choose = out('choose');
export const scene = out('scene');
export const panel = out('panel');
export const closePanel = out('closePanel');
export const showWatch = out('showWatch');
export const noted = out('noted');
export const tomName = out('tomName');
export const after = out('after');
export const fade = out('fade');
export const bubble = out('bubble');
export const soundWord = out('soundWord');
// What stands open on the screen (the box that holds the world still, the lines waiting). The systems
// read it; presentation owns the rest of its view state in ui.js.
export const ui = { modal: null, subs: [], bubs: [], hooks: {}, camera: null, hudT: 0, wait: false, notes: [] };
