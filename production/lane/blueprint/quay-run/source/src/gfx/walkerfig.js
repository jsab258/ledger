// The player on foot: a simple jointed figure (third person only). Jacket, jeans, trainers; it walks, runs, and
// folds into the driving seat. The look is plain on purpose: the timing and feel of getting in and out is what
// this round is about.
import * as THREE from 'three';
import { Geo, lit } from './core.js';
import { clamp01, lerp, angDiff } from '../util.js';

export const JACKET = [0.34, 0.23, 0.13], JEANS = [0.09, 0.11, 0.2];
const SKIN = [0.62, 0.45, 0.36], HAIR = [0.12, 0.09, 0.07], SHOE = [0.78, 0.78, 0.75];
const HIP = 0.92, THIGH = 0.44, SHIN = 0.46;

export function buildWalkerFig(X) {
  const mat = lit(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }), { key: 'walker' });
  const root = new THREE.Group(); root.visible = false; X.scene.add(root);
  const mesh = (g, parent) => { const m = new THREE.Mesh(g.build(), mat); m.castShadow = true; m.frustumCulled = false; parent.add(m); return m; };
  const body = new THREE.Group(); body.position.y = HIP; root.add(body);
  // torso and head hang off the hips; the head sits on the torso
  const torso = new THREE.Group(); body.add(torso);
  { const g = new Geo(); g.box(0, 0.3, 0, 0.42, 0.6, 0.24, JACKET); g.box(0, 0.02, 0, 0.4, 0.12, 0.23, JEANS); g.box(0, 0.62, 0.0, 0.14, 0.06, 0.14, SKIN); mesh(g, torso); }
  const head = new THREE.Group(); head.position.set(0, 0.64, 0.01); torso.add(head);
  { const g = new Geo(); g.cyl(0, 0, 0, 0.088, 0.17, 0.1, 8, SKIN); g.cyl(0, 0.13, -0.012, 0.108, 0.215, 0.075, 8, HAIR); mesh(g, head); }
  // arms: shoulder, elbow
  const arm = (sx) => {
    const sh = new THREE.Group(); sh.position.set(sx * 0.265, 0.54, 0); torso.add(sh);
    { const g = new Geo(); g.box(0, -0.15, 0, 0.1, 0.32, 0.12, JACKET); mesh(g, sh); }
    const el = new THREE.Group(); el.position.set(0, -0.3, 0); sh.add(el);
    { const g = new Geo(); g.box(0, -0.13, 0, 0.09, 0.27, 0.1, JACKET); g.box(0, -0.3, 0.01, 0.075, 0.09, 0.09, SKIN); mesh(g, el); }
    return { sh, el };
  };
  const leg = (sx) => {
    const hip = new THREE.Group(); hip.position.set(sx * 0.105, 0, 0); body.add(hip);
    { const g = new Geo(); g.box(0, -THIGH / 2, 0, 0.16, THIGH + 0.04, 0.18, JEANS); mesh(g, hip); }
    const knee = new THREE.Group(); knee.position.set(0, -THIGH, 0); hip.add(knee);
    { const g = new Geo(); g.box(0, -SHIN / 2 + 0.03, 0, 0.13, SHIN - 0.06, 0.15, JEANS); g.box(0, -SHIN + 0.045, 0.045, 0.11, 0.09, 0.27, SHOE); mesh(g, knee); }
    return { hip, knee };
  };
  const aL = arm(1), aR = arm(-1), lL = leg(1), lR = leg(-1);
  let yaw = 0, fresh = true, amp = 0, run = 0;
  return {
    group: root,
    // x, y, z, heading: where the figure stands (already blended between physics steps); W: the walker; dt: frame time
    update(x, y, z, heading, W, dt) {
      const show = W.state !== 'drive' && W.sit < 0.97;
      if (!show) { root.visible = false; fresh = true; return; }
      root.visible = true;
      // the simulation turns the walker at once when it sits; the picture takes a moment over it
      if (fresh) { yaw = heading; fresh = false; } else yaw += angDiff(heading, yaw) * Math.min(1, dt * (W.state === 'foot' ? 30 : 9));
      const s = clamp01(W.sit), moving = W.moving, ph = W.gait;
      amp += ((moving ? 1 : 0) - amp) * Math.min(1, dt * 10); run += ((moving === 2 ? 1 : 0) - run) * Math.min(1, dt * 6);
      const A = lerp(0.5, 0.78, run) * amp * (1 - s), B = lerp(0.8, 1.35, run) * amp * (1 - s), C = lerp(0.42, 0.95, run) * amp * (1 - s);
      const sn = Math.sin(ph), cs = Math.cos(ph);
      root.position.set(x, y + Math.abs(cs) * 0.028 * amp * (1 - s), z); root.rotation.y = yaw;
      body.rotation.x = lerp(0.03 + 0.15 * run * amp, -0.14, s);
      // legs: forward swing is a negative turn about x; the knee folds while its leg comes forward
      lL.hip.rotation.x = lerp(-A * sn, -1.42, s); lR.hip.rotation.x = lerp(A * sn, -1.42, s);
      lL.knee.rotation.x = lerp(B * Math.max(0, cs), 1.3, s); lR.knee.rotation.x = lerp(B * Math.max(0, -cs), 1.3, s);
      // arms swing against the legs; elbows bend more at a run; seated, the hands go forward to the wheel
      aL.sh.rotation.x = lerp(C * sn, -1.05, s); aR.sh.rotation.x = lerp(-C * sn, -1.05, s);
      const elb = lerp(-(0.18 + 0.95 * run * amp), -0.45, s); aL.el.rotation.x = elb; aR.el.rotation.x = elb;
      aL.sh.rotation.z = lerp(0.07, 0.02, s); aR.sh.rotation.z = lerp(-0.07, -0.02, s);
      head.rotation.x = lerp(-0.02 - 0.1 * run * amp, 0.1, s);
    },
  };
}
