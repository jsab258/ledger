// hands.js - keys, mouse and pad become the hands of one step (sim/game.js, step). The owner's layout: ref/BUTTONS.md.
import { clamp } from '../sim/util.js';
export const none = () => ({ f: 0, r: 0, dyaw: 0, dpitch: 0 });
const GAME = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight', 'KeyE', 'KeyC', 'KeyQ', 'KeyX', 'KeyR', 'KeyH', 'KeyZ', 'Space', 'Tab'];
export class Hands {
  /** o: { canvas, any(code): a key or button was pressed; speed } */
  constructor(o) {
    this.o = o; this.key = {}; this.once = {}; this.mouse = { l: false, r: false }; this.dx = this.dy = 0; this.speed = 1; this.pad = false; this.was = {}; this.rt = -9; this.t = 0; this.locked = false; this.edge = [0, 0]; this.on = false; const c = this.c = o.canvas, k = this.key, once = this.once;
    addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey) return; if (GAME.includes(e.code)) e.preventDefault(); if (!e.repeat) { k[e.code] = true; once[e.code] = true; } this.pad = false; if (!e.repeat) o.any(e.code); }); addEventListener('keyup', e => { k[e.code] = false; }); addEventListener('blur', () => this.loose()); c.addEventListener('contextmenu', e => e.preventDefault());
    c.addEventListener('mousedown', e => { this.pad = false; if (e.button === 2) this.mouse.r = true; const first = !this.on; this.on = true; if (e.button === 0) { this.mouse.l = true; if (!first || this.mouse.r) once.fire = true; } this.lock(); o.any('mouse'); }); addEventListener('mouseup', e => { if (e.button === 2) this.mouse.r = false; if (e.button === 0) this.mouse.l = false; });
    addEventListener('mousemove', e => { if (!this.on || o.asleep?.()) return; this.dx += e.movementX; this.dy += e.movementY; if (!this.locked) { const x = e.clientX / innerWidth, y = e.clientY / innerHeight; this.edge = [x < 0.05 ? -1 : x > 0.95 ? 1 : 0, y < 0.05 ? -1 : y > 0.95 ? 1 : 0]; } else this.edge = [0, 0]; });
    document.addEventListener('pointerlockchange', () => { const l = document.pointerLockElement === c; if (this.locked && !l) o.any('unlock'); this.locked = l; });
  }
  lock() { try { if (document.pointerLockElement !== this.c) this.c.requestPointerLock?.({ unadjustedMovement: true })?.catch?.(() => { try { this.c.requestPointerLock()?.catch?.(() => { }); } catch { } }); } catch { } }
  free() { try { document.exitPointerLock?.(); } catch { } }
  loose() { for (const k in this.key) this.key[k] = false; this.mouse.l = this.mouse.r = false; }
  pads() { try { return [...(navigator.getGamepads?.() || [])].filter(g => g && g.connected); } catch { return []; } }
  /** a pad's button went down this moment */
  hit(g, i, at = 0.5) { const p = (g.buttons[i]?.value || (g.buttons[i]?.pressed ? 1 : 0)) > at, r = p && !this.was[i]; this.was[i] = p; return r; }
  /** while the game stands still only the menu's buttons are read */
  asleep() { for (const g of this.pads()) for (const [i, c] of [[0, 'padA'], [1, 'padB'], [8, 'padView'], [9, 'padMenu'], [12, 'padUp'], [13, 'padDown']]) if (this.hit(g, i)) { this.pad = true; this.o.any(c); } }
  /** f: Frank as he is; words: the numbers of the sentences there are to say. help: "go on", when the picture offers it */
  read(dt, f, words) {
    const h = none(), k = this.key, o = this.once, K = c => !!(k[c] || o[c]); this.t += dt; let x = (K('KeyD') || K('ArrowRight') ? 1 : 0) - (K('KeyA') || K('ArrowLeft') ? 1 : 0), y = (K('KeyW') || K('ArrowUp') ? 1 : 0) - (K('KeyS') || K('ArrowDown') ? 1 : 0); const aim = this.mouse.r, m = this.speed * (f.up > 0.4 ? 0.00125 : 0.0022); if (K('KeyZ')) { x *= 0.45; y *= 0.45; }
    h.dyaw = -this.dx * m; h.dpitch = -this.dy * m * (this.flip ? -1 : 1); this.dx = this.dy = 0; if (this.edge[0] || this.edge[1]) { h.dyaw -= this.edge[0] * 1.6 * dt; h.dpitch -= this.edge[1] * 0.7 * dt; } h.run = !!(k.ShiftLeft || k.ShiftRight); h.aim = aim; h.fire = !!o.fire; h.crouch = !!o.KeyC; h.use = !!o.KeyE; h.draw = !!o.KeyQ; h.swap = !!o.KeyX; h.load = !!o.KeyR; h.loadHeld = !!k.KeyR; h.center = !!o.KeyH; h.help = !!(o.Space || o.Enter); for (const i of words) if (o['Digit' + i] || o['Numpad' + i]) h.say = i;
    for (const g of this.pads()) {
      const V = i => g.buttons[i]?.value || (g.buttons[i]?.pressed ? 1 : 0), gx = g.axes[0] || 0, gy = -(g.axes[1] || 0), q = Math.hypot(gx, gy); if (q > 0.18) { this.pad = true; const n = clamp((q - 0.18) / 0.72, 0, 1); x = gx / q * n; y = gy / q * n; } const rx = g.axes[2] || 0, ry = g.axes[3] || 0, rq = Math.hypot(rx, ry); if (rq > 0.13) { this.pad = true; const n = ((rq - 0.13) / 0.87) ** 1.7, s = (f.up > 0.4 ? 1.35 : 2.9) * this.speed; h.dyaw -= rx / rq * n * s * dt; h.dpitch -= ry / rq * n * s * 0.72 * dt * (this.flip ? -1 : 1); } for (let i = 0; i < 17; i++) if (V(i) > 0.5) this.pad = true; const lt = V(6) > 0.35; if (lt) h.aim = true; h.run ||= V(10) > 0.5 || V(5) > 0.5;
      // RT: fires while LT aims, or up to a tenth of a second before it; alone it loads a round
      if (this.hit(g, 7, 0.4)) { if (lt || f.up > 0.4) h.fire = true; else this.rt = this.t; } if (this.rt > 0 && lt && this.t - this.rt <= 0.12) { h.fire = true; this.rt = -9; } if (this.rt > 0 && this.t - this.rt > 0.12) { h.load = true; this.rt = -9; } if (V(7) > 0.4 && !lt) h.loadHeld = true;
      if (this.hit(g, 1)) h.crouch = true; if (this.hit(g, 0)) { h.use = h.help = true; this.o.any('padA'); } if (this.hit(g, 11)) h.center = true; if (this.hit(g, 9)) this.o.any('padMenu'); if (this.hit(g, 8)) this.o.any('padView');
      const D = [12, 13, 14, 15].map(i => this.hit(g, i)); D.forEach((d, i) => { if (d && words.includes(i + 1) && (lt || i < 3)) h.say = i + 1; }); if (lt) this.dr = null; else { if (D[3]) this.dr = this.t; if (this.dr != null) { if (V(15) > 0.5) { if (this.t - this.dr > 0.28) { h.draw = true; this.dr = null; } } else { h.swap = true; this.dr = null; } } }
    }
    const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } h.f = Math.round(y * 100) / 100; h.r = Math.round(x * 100) / 100; if (h.center) { h.dpitch = -f.vp * 0.9; h.dyaw = Math.atan2(Math.sin(f.yaw - f.vy), Math.cos(f.yaw - f.vy)); } h.dyaw = Math.round(h.dyaw * 1e5) / 1e5; h.dpitch = Math.round(h.dpitch * 1e5) / 1e5; for (const c in o) o[c] = false; return h;
  }
  shake(strong, weak, ms) { if (!this.pad) return; for (const g of this.pads()) try { g.vibrationActuator?.playEffect?.('dual-rumble', { duration: ms, strongMagnitude: Math.min(1, strong), weakMagnitude: Math.min(1, weak) })?.catch?.(() => { }); } catch { } }
}
