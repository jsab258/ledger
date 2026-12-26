// Keys and game pad, made into the few things a page can be told. What is held down when a page opens counts for nothing
// until it has been let go: the press that ended the evening must not turn the first leaf.
const KEYS = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', PageUp: 'left', PageDown: 'right', Enter: 'go', ' ': 'go', Escape: 'back', Backspace: 'back', n: 'new', N: 'new', t: 'table', T: 'table', s: 'save', S: 'save', o: 'open', O: 'open' };
const BUTTONS = { 0: 'go', 1: 'back', 2: 'table', 3: 'new', 4: 'left', 5: 'right', 6: 'left', 7: 'right', 8: 'save', 9: 'menu', 12: 'up', 13: 'down', 14: 'left', 15: 'right' };
const AGAIN = 380, THEN = 130; // milliseconds a direction is held before it repeats, and between repeats

export function hears(win, tell) {
  let alive = true, held = {}, first = true, device = 'keys';
  const doc = win.document;
  const key = (e) => {
    if (!alive || e.ctrlKey || e.metaKey || e.altKey) return;
    device = 'keys';
    if (tell('key', { key: e.key, event: e, device })) return void e.preventDefault();
    const what = KEYS[e.key];
    if (what && !(e.repeat && ['go', 'back', 'new', 'table'].includes(what))) {
      e.preventDefault();
      tell(what, { device });
    }
  };
  doc.addEventListener('keydown', key, true);
  const look = (now) => {
    if (!alive) return;
    let pads = [];
    try { pads = win.navigator.getGamepads ? [...win.navigator.getGamepads()] : []; } catch (e) { pads = []; } // a page in a frame may not be let see them
    const down = {};
    for (const p of pads) {
      if (!p) continue;
      p.buttons.forEach((b, i) => { if (b && (b.pressed || b.value > 0.6) && BUTTONS[i]) down[BUTTONS[i]] = true; });
      const x = p.axes[0] || 0, y = p.axes[1] || 0;
      if (x < -0.6) down.left = true;
      if (x > 0.6) down.right = true;
      if (y < -0.6) down.up = true;
      if (y > 0.6) down.down = true;
    }
    for (const what in down) {
      if (held[what] === undefined) {
        held[what] = first ? Infinity : now + AGAIN;
        if (!first) { device = 'pad'; tell(what, { device }); }
      } else if (now > held[what] && ['left', 'right', 'up', 'down'].includes(what)) {
        held[what] = now + THEN;
        tell(what, { device: 'pad' });
      }
    }
    for (const what in held) if (!down[what]) delete held[what];
    first = false;
    win.requestAnimationFrame(look);
  };
  win.requestAnimationFrame(look);
  return { stop() { alive = false; doc.removeEventListener('keydown', key, true); }, get device() { return device; } };
}
