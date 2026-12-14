// Keyboard and game controller. Keys are read by physical position (event.code), so the layout is the same on
// QWERTY, QWERTZ and AZERTY boards.
//
// poll() runs once per drawn frame: it reads the controller, works out which device was used last and queues
// button presses. step() runs once per physics step with the fixed step time: keys are on or off, so they are
// ramped into analogue values there at the rates in the tuning panel; a controller's stick and triggers are
// already analogue and pass through after their dead zones and the steering curve.
// Scripted drives never read any of this.
import { clamp, approach } from './util.js';

const KEYMAP = {
  KeyW: 'thr', ArrowUp: 'thr', KeyS: 'brk', ArrowDown: 'brk', KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right', Space: 'hb',
  KeyE: 'up', KeyQ: 'down', Period: 'up', Comma: 'down', KeyC: 'cam', KeyB: 'back', KeyR: 'repair', KeyF: 'enter', Enter: 'enter', Backspace: 'reset', KeyT: 'tune', Escape: 'menu', KeyP: 'menu',
  Digit1: 'weather', Digit2: 'tod', KeyL: 'lights', KeyO: 'wipers', KeyH: 'horn', KeyN: 'indL', KeyM: 'indR', KeyJ: 'hazard', KeyG: 'gearbox', KeyK: 'assist', KeyY: 'police',
  ShiftLeft: 'run', ShiftRight: 'run',
};
const HOLD = { thr: 1, brk: 1, left: 1, right: 1, hb: 1, back: 1, horn: 1, run: 1 };
// Standard-mapping buttons that are single presses. Triggers (6, 7), the handbrake (0 and 5), look-behind (4)
// and the horn (10) are held, so they are read as levels instead. Y (3) gets in and out of the car.
const PAD_EVENTS = { 1: 'up', 2: 'down', 3: 'enter', 8: 'reset', 9: 'menu', 11: 'cam', 12: 'lights', 13: 'wipers', 14: 'indL', 15: 'indR' };
const LOOK_DEAD = 0.18;   // dead zone of the right stick (free look)

export class Input {
  // p: the tuning settings (dead zones, steering curve and key ramp rates are read from it live)
  constructor(p) {
    this.p = p; this.down = {}; this.events = []; this.enabled = true;
    this.device = 'Keyboard';                     // whichever was used last
    this.pad = null; this.padSeen = false; this.padOdd = false; this.padId = ''; this.padPrev = []; this.onPad = null;
    this.raw = { steer: 0, thr: 0, brk: 0, hb: 0, back: false, horn: false, lookX: 0, lookY: 0, moveX: 0, moveY: 0, run: false };
    this.k = { steer: 0, thr: 0, brk: 0, hb: 0 };
    this.out = { steer: 0, throttle: 0, brake: 0, handbrake: 0, up: false, down: false, back: false, horn: false, direct: false, analog: false };
    this.walk = { fwd: 0, turn: 0, moveX: 0, moveY: 0, run: false, stick: false };   // on foot: keys walk and turn, the left stick moves where it points
    this.spin = 0; this.ease = 0; this.foot = true;   // slip ratio of the driven wheels, fed in by the game
    window.addEventListener('keydown', (e) => {
      const a = KEYMAP[e.code]; if (!a) return;
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) { if (a !== 'menu') return; }
      if (!e.ctrlKey && !e.metaKey && !e.altKey) e.preventDefault();
      if (e.repeat) return;
      if (HOLD[a]) { this.down[a] = true; this.device = 'Keyboard'; } else this.events.push(a);
    });
    window.addEventListener('keyup', (e) => { const a = KEYMAP[e.code]; if (a && HOLD[a]) this.down[a] = false; });
    window.addEventListener('blur', () => { this.down = {}; });
    // controllers can come and go while the game runs; polling picks the change up, these only tell the player
    window.addEventListener('gamepadconnected', (e) => { if (this.onPad) this.onPad(true, e.gamepad); });
    window.addEventListener('gamepaddisconnected', (e) => { if (this.onPad) this.onPad(false, e.gamepad); });
  }

  // Once per frame. Uses the first connected controller whose mapping is "standard".
  poll() {
    let gp = null, odd = false;
    try { const pads = navigator.getGamepads ? navigator.getGamepads() : []; for (const g of pads) { if (!g || !g.connected) continue; if (g.mapping === 'standard') { if (!gp) gp = g; } else odd = true; } } catch (e) { gp = null; }
    this.pad = gp; this.padOdd = odd && !gp;
    const r = this.raw;
    if (!gp) { r.steer = r.thr = r.brk = r.hb = 0; r.back = r.horn = r.run = false; r.lookX = r.lookY = r.moveX = r.moveY = 0; this.padPrev.length = 0; if (this.device === 'Controller') this.device = 'Keyboard'; return; }
    this.padSeen = true; this.padId = gp.id || '';
    const P = this.p, val = (i) => (gp.buttons[i] ? gp.buttons[i].value : 0), pr = (i) => !!(gp.buttons[i] && gp.buttons[i].pressed);
    // left stick, axis 0: dead zone, then the steering curve (an exponent above 1 makes small moves gentle)
    let x = gp.axes[0] || 0; const dz = P.padDeadzone, ax = Math.abs(x);
    x = ax <= dz ? 0 : Math.sign(x) * Math.pow(Math.min(1, (ax - dz) / (1 - dz)), P.padCurve);
    // triggers as analogue values: right = button 7 = throttle, left = button 6 = brake
    const tz = P.padTrigger, trig = (v) => (v <= tz ? 0 : Math.min(1, (v - tz) / (1 - tz)));
    r.steer = -x; r.thr = trig(val(7)); r.brk = trig(val(6));
    r.hb = pr(0) || pr(5) ? 1 : 0;                // A (cross on PlayStation layouts) or the right bumper
    r.back = pr(4); r.horn = pr(10); r.run = pr(0);
    // right stick: free look. Left stick both ways: walking on foot.
    const dead = (v, z) => { const a = Math.abs(v); return a <= z ? 0 : Math.sign(v) * (a - z) / (1 - z); };
    r.lookX = dead(gp.axes[2] || 0, LOOK_DEAD); r.lookY = dead(gp.axes[3] || 0, LOOK_DEAD);
    r.moveX = dead(gp.axes[0] || 0, dz); r.moveY = dead(gp.axes[1] || 0, dz);
    let used = x !== 0 || r.thr > 0 || r.brk > 0 || r.lookX !== 0 || r.lookY !== 0 || r.moveY !== 0;
    for (let i = 0; i < gp.buttons.length; i++) {
      const now = pr(i); if (now) used = true;
      if (now && !this.padPrev[i] && PAD_EVENTS[i] && this.enabled) this.events.push(PAD_EVENTS[i]);
      this.padPrev[i] = now;
    }
    if (used) this.device = 'Controller';
  }
  // True when the player is plainly asking to drive (used to take over from the demo lap).
  wants() {
    const d = this.down, r = this.raw;
    return !!(d.thr || d.brk || d.left || d.right) || (this.device === 'Controller' && (Math.abs(r.steer) > 0.3 || r.thr > 0.2 || r.brk > 0.2));
  }

  // Once per physics step. Returns steer (-1..1, + left, the driver's input before any steering help), throttle,
  // brake and handbrake (0..1).
  step(dt) {
    const P = this.p, o = this.out, k = this.k, r = this.raw, d = this.enabled ? this.down : {};
    o.direct = false; o.analog = false;
    if (this.device === 'Controller' && this.pad && this.enabled) {
      k.steer = r.steer; k.thr = r.thr; k.brk = r.brk; k.hb = r.hb; this.ease = 0;     // so the keys carry on from here without a jump
      o.steer = r.steer; o.throttle = r.thr; o.brake = r.brk; o.handbrake = r.hb; o.back = r.back || !!d.back; o.horn = r.horn || !!d.horn; o.analog = true;
      return o;
    }
    // steering ramps in while a key is held and returns to centre when it is let go
    const st = (d.left ? 1 : 0) - (d.right ? 1 : 0);
    if (st !== 0 && k.steer * st >= 0) k.steer = approach(k.steer, st, P.keySteerIn * dt); else k.steer = approach(k.steer, 0, P.keySteerOut * dt);
    // A held key is all or nothing, a right foot is not: while the driven wheels spin well past their grip the
    // foot eases off part of the way (only with no driver aids selected).
    let thr = d.thr ? 1 : 0;
    if (this.foot && thr > 0 && P.keyThrottleEase > 0) { const e = clamp((this.spin - 0.3) / 0.6, 0, 1); this.ease += (e - this.ease) * Math.min(1, dt * (e > this.ease ? 4 : 6)); thr *= 1 - P.keyThrottleEase * this.ease; } else this.ease = 0;
    k.thr = approach(k.thr, thr, dt * (thr > k.thr ? P.keyThrottleIn : P.keyThrottleOut));
    const brk = d.brk ? P.keyBrakeMax : 0;
    k.brk = approach(k.brk, brk, dt * (brk > k.brk ? P.keyBrakeIn : P.keyBrakeOut));
    k.hb = approach(k.hb, d.hb ? 1 : 0, dt * 9);
    o.steer = k.steer; o.throttle = k.thr; o.brake = k.brk; o.handbrake = k.hb; o.back = !!d.back; o.horn = !!d.horn;
    return o;
  }
  // Once per physics step while on foot. Keys: forward and back, and turning on the spot (no mouse is needed).
  // Left stick: move where the stick points, seen from the camera.
  stepWalk() {
    const w = this.walk, r = this.raw, d = this.enabled ? this.down : {};
    if (this.device === 'Controller' && this.pad && this.enabled) { w.stick = true; w.moveX = r.moveX; w.moveY = r.moveY; w.fwd = 0; w.turn = 0; w.run = r.run || !!d.run; return w; }
    w.stick = false; w.moveX = w.moveY = 0; w.fwd = (d.thr ? 1 : 0) - (d.brk ? 1 : 0); w.turn = (d.left ? 1 : 0) - (d.right ? 1 : 0); w.run = !!d.run;
    return w;
  }
  // the look-behind button, read directly (on foot the driving inputs are not stepped)
  get lookBack() { return this.enabled && (!!this.down.back || this.raw.back); }
  // the right stick, for the camera's free look (zero on the keyboard)
  get lookX() { return this.device === 'Controller' && this.pad && this.enabled ? this.raw.lookX : 0; }
  get lookY() { return this.device === 'Controller' && this.pad && this.enabled ? this.raw.lookY : 0; }
  take() { const e = this.events; this.events = []; return e; }
}
