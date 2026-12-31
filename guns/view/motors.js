// motors.js - what moves in the street without being a man: the motor the two came in, the police car, and the front doors of the terrace.
import * as THREE from 'three';
import { Heap } from '../../yard/view/heap.js';
import { car, looks, DOORS } from './dress.js';
import { halo } from './dusk.js';
import { ease, clamp } from '../sim/util.js';

let L = null; const look = (plain, a) => plain ? n => (L ||= {})[n] ||= new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, transparent: n === 'glass', opacity: n === 'glass' ? 0.3 : 1 }) : looks(a);
/** nose along +z, like the cars of the yard. kind: dark (theirs), police */
export class Motor {
  constructor(c, o) {
    this.c = c; const police = c.kind === 'police', H = new Heap(), g = { x: 0, z: 0, yaw: 0 }, r = this.root = new THREE.Group();
    if (o.plain) { const b = police ? 0xd8dadb : 0x2a2d38; H.box('body', -0.83, 0.83, 0.32, 0.92, -2.15, 2.15, { c: b }); H.box('body', -0.68, 0.68, 0.92, 1.38, -1.25, 0.70, { c: police ? 0xb9bcc0 : 0x20222b }); for (const x of [-0.75, 0.75]) for (const z of [-1.3, 1.32]) H.box('body', x - 0.09, x + 0.09, 0, 0.58, z - 0.29, z + 0.29, { c: 0x17181a }); }
    else { car(H, g, police ? [0.52, 0.53, 0.52] : [0.012, 0.018, 0.040], false); const C = 0x9fb0b0, xb = 0.758, xt = 0.66; H.quad('glass', [[-xb, 0.915, 0.92], [xb, 0.915, 0.92], [xt, 1.33, 0.545], [-xt, 1.33, 0.545]], [0, 0.65, 0.76], [[0, 0], [1, 0], [1, 1], [0, 1]], C); for (const s of [-1, 1]) H.quad('glass', [[s * xb, 0.915, -1.32], [s * xb, 0.915, 0.89], [s * xt, 1.33, 0.515], [s * xt, 1.33, -0.92]], [s, 0.22, 0], [[0, 0], [1, 0], [1, 1], [0, 1]], C); }
    if (police) { for (const s of [-1, 1]) H.box(o.plain ? 'body' : 'paint', s * 0.832, s * 0.846, 0.62, 0.75, -2.0, 2.0, { c: 0x1c3f8f }); H.box(o.plain ? 'body' : 'paint', -0.52, 0.52, 1.385, 1.42, -0.30, -0.06, { c: 0xdfe2e4 }); for (const s of [-1, 1]) H.box(o.plain ? 'body' : 'paint', s * 0.30, s * 0.52, 1.42, 1.53, -0.29, -0.07, { c: 0x1d3f9a }); }
    r.add(...H.meshes(look(o.plain, 4))); this.head = [-1, 1].map(s => { const h = halo(0xfff0cf, 1.5, 0.75); h.position.set(s * 0.60, 0.66, 2.22); r.add(h); return h; }); this.tail = [-1, 1].map(s => { const h = halo(0xff3a22, 0.55, 0.6); h.position.set(s * 0.65, 0.70, -2.22); r.add(h); return h; }); this.blue = police ? [-1, 1].map(s => { const h = halo(0x4a78ff, 3.4, 0.9); h.position.set(s * 0.40, 1.55, -0.18); r.add(h); return h; }) : []; this.t = 0; this.dip = 0;
  }
  set(dt, soft) {
    const c = this.c, r = this.root; this.t += dt; r.visible = !c.gone; r.position.set(c.x, 0, c.z); const a = (c.v - (this.v0 ?? c.v)) / Math.max(dt, 1e-3); this.v0 = c.v; this.dip = ease(this.dip, clamp(a * 0.0032, -0.02, 0.014), dt, 7); r.rotation.set(-this.dip, c.yaw, 0, 'YXZ'); for (const h of this.head) h.visible = !!c.lit; for (const h of this.tail) h.visible = !!c.lit; const u = this.t * 1.6 % 1, b = [u < 0.18 || u > 0.26 && u < 0.40, u > 0.5 && u < 0.66 || u > 0.74 && u < 0.88]; this.blue.forEach((h, i) => { h.material.opacity = soft ? 0.35 : b[i] ? 0.95 : 0.06; }); this.on = this.blue.length ? (soft ? 0.35 : b[0] || b[1] ? 1 : 0.08) : 0;
  }
}
/** the front doors: a leaf that turns inwards and a lit hall behind it. Only an open one is drawn */
export class Doors {
  constructor(map) {
    const c = document.createElement('canvas'); c.width = 64; c.height = 128; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, '#d9a45c'); g.addColorStop(0.35, '#b57f42'); g.addColorStop(0.78, '#6a4526'); g.addColorStop(1, '#2c1d13'); x.fillStyle = g; x.fillRect(0, 0, 64, 128); x.fillStyle = 'rgba(40,24,14,.55)'; for (let i = 0; i < 6; i++) x.fillRect(30 + i * 5, 104 - i * 13, 40, 13); x.fillStyle = 'rgba(255,226,160,.9)'; x.beginPath(); x.arc(22, 20, 6, 0, 7); x.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    this.root = new THREE.Group(); this.l = map.houses.map(h => { const G = new THREE.Group(), hall = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 1.98).rotateY(Math.PI), new THREE.MeshBasicMaterial({ map: t })), leaf = new THREE.Mesh(new THREE.BoxGeometry(1, 1.98, 0.03).translate(0.5, 0, 0), new THREE.MeshStandardMaterial({ color: DOORS[(h.i * 5 + 11) % 6], roughness: 0.5 })); hall.position.set(h.door, 1.13, 34.452); leaf.position.set(h.door - 0.46, 1.13, 34.44); G.add(hall, leaf); G.visible = false; this.root.add(G); return { h, G, leaf, k: 0 }; });
  }
  set(dt) { for (const d of this.l) { const on = d.h.open > d.h.shut; d.k = ease(d.k, on ? 1 : 0, dt, on ? 9 : 14); if (d.k < 0.02 && !on) { d.G.visible = false; d.k = 0; continue; } d.G.visible = true; d.leaf.scale.x = Math.max(0.05, 0.92 * Math.cos(d.k * 1.45)); } }
}
