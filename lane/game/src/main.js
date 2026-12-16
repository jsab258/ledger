// Sector 7: entry point, input, main loop.
import { Renderer } from './renderer.js';
import { buildLevel } from './level.js';
import { buildMaterialMaps } from './textures.js';
import { Player } from './player.js';
import { Effects } from './effects.js';
import { Weapon } from './weapon.js';
import { EnemyManager } from './enemies.js';
import { v3, clamp, lerp } from './math.js';

const canvas = document.getElementById('gl');
const overlay = document.getElementById('overlay');
const loadingEl = document.getElementById('loading');

const state = {
  started: false,
  time: 0,
  input: { forward: false, back: false, left: false, right: false, jump: false, sprint: false, ads: false, lookX: 0, lookY: 0, fire: false, reload: false },
  keys: new Set(),
  reloadQueued: false,
};

let renderer, level, player, effects, weapon, enemies;
const hud = {
  root: null, ammoN: null, ammoR: null, hitmarker: null, crosshair: null,
  hpFill: null, hpNum: null, objText: null,
};

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const w = Math.max(320, Math.floor(window.innerWidth * dpr));
  const h = Math.max(200, Math.floor(window.innerHeight * dpr));
  if (renderer) renderer.resize(w, h);
}

function updateInput() {
  const k = state.keys;
  const inp = state.input;
  inp.forward = k.has('KeyW') || k.has('ArrowUp');
  inp.back = k.has('KeyS') || k.has('ArrowDown');
  inp.left = k.has('KeyA') || k.has('ArrowLeft');
  inp.right = k.has('KeyD') || k.has('ArrowRight');
  inp.jump = k.has('Space');
  inp.sprint = k.has('ShiftLeft') || k.has('ShiftRight');
  inp.ads = k.has('MouseRight') || k.has('KeyQ');
  inp.fire = k.has('MouseLeft');
  inp.reload = state.reloadQueued;
  state.reloadQueued = false;
}

function bindInput() {
  window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyR' && !e.repeat) state.reloadQueued = true;
    state.keys.add(e.code);
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  });
  window.addEventListener('keyup', (e) => state.keys.delete(e.code));
  window.addEventListener('blur', () => state.keys.clear());
  canvas.addEventListener('mousedown', (e) => {
    if (!state.started) { startGame(); return; }
    if (document.pointerLockElement !== canvas) { canvas.requestPointerLock(); return; }
    if (e.button === 0) state.keys.add('MouseLeft');
    if (e.button === 2) state.keys.add('MouseRight');
  });
  window.addEventListener('mouseup', (e) => {
    if (e.button === 0) state.keys.delete('MouseLeft');
    if (e.button === 2) state.keys.delete('MouseRight');
  });
  window.addEventListener('contextmenu', (e) => e.preventDefault());
  window.addEventListener('mousemove', (e) => {
    if (document.pointerLockElement === canvas) {
      const sens = 0.0022;
      state.input.lookX += e.movementX * sens;
      state.input.lookY += e.movementY * sens;
    }
  });
  document.addEventListener('pointerlockchange', () => {
    if (document.pointerLockElement === canvas) overlay.classList.add('hidden');
    else if (state.started) overlay.classList.remove('hidden');
  });
  window.addEventListener('resize', resize);
}

function startGame() {
  state.started = true;
  canvas.requestPointerLock();
}

let lastT = 0;
let frames = 0, fpsT = 0, fps = 0;

function frame(now) {
  const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000 || 0.016));
  lastT = now;
  state.time += dt;
  renderer.time = state.time;

  updateInput();
  const active = state.forceActive || (state.started && document.pointerLockElement === canvas);
  const inp = active ? state.input : { ...state.input, forward: false, back: false, left: false, right: false, jump: false, sprint: false, ads: false, fire: false, reload: false };
  player.update(dt, inp);
  state.input.lookX = 0; state.input.lookY = 0;
  if (active && !player.dead) {
    weapon.update(dt, inp, player.camera, enemies.list);
    enemies.update(dt, state.time);
  } else {
    weapon.update(dt, { ...inp, fire: false, reload: false, ads: false }, player.camera, enemies.list);
    enemies.update(dt, state.time);
  }
  effects.update(dt);
  renderer.damageFlash = clamp(player.hurtFlash * 0.9, 0, 1);
  renderer.desaturate = player.dead ? 0.85 : 0;

  renderer.beginDynamic();
  weapon.build(player.camera, renderer);
  enemies.build(player.camera, renderer, state.time);
  effects.build(player.camera, renderer);
  const lights = [...effects.getLights()];
  renderer.render(player.camera, { lights });
  updateHud(active);
  frames++; fpsT += dt;
  if (fpsT >= 0.5) { fps = frames / fpsT; frames = 0; fpsT = 0; }
  requestAnimationFrame(frame);
}

function updateHud(active) {
  if (!hud.root) return;
  hud.root.classList.toggle('hidden', !active);
  hud.ammoN.textContent = String(weapon.ammo);
  hud.ammoR.textContent = '/ ' + weapon.reserve;
  hud.ammoN.style.color = weapon.ammo <= 5 ? '#ff6a55' : '#e8eef4';
  hud.hitmarker.style.opacity = weapon.hitMarker > 0 ? String(Math.min(1, weapon.hitMarker / 0.1)) : '0';
  // crosshair spread follows weapon state
  const spread = lerp(0.014, 0.0025, weapon.adsBlend) + clamp(player.bobAmount, 0, 1.3) * 0.012 + weapon.heat * 0.011;
  const px = Math.round(spread * 900);
  if (hud.crossParts) {
    hud.crossParts.t.style.transform = `translateY(${-px}px)`;
    hud.crossParts.b.style.transform = `translateY(${px}px)`;
    hud.crossParts.l.style.transform = `translateX(${-px}px)`;
    hud.crossParts.r.style.transform = `translateX(${px}px)`;
  }
  hud.crosshair.style.opacity = String(1 - weapon.adsBlend * 0.85);
  hud.hpFill.style.width = Math.max(0, player.health) + '%';
  hud.hpNum.textContent = String(Math.ceil(Math.max(0, player.health)));
  hud.objText.textContent = enemies.aliveCount() > 0
    ? `Eliminate hostile drones (${enemies.kills} / ${enemies.total})`
    : 'Hostiles cleared. Reach the extraction lift.';
}

function boot() {
  level = buildLevel();
  const maps = buildMaterialMaps();
  renderer = new Renderer(canvas, level, maps);
  player = new Player(level);
  effects = new Effects();
  weapon = new Weapon(player, effects);
  enemies = new EnemyManager(level, effects, player);
  hud.root = document.getElementById('hud');
  hud.ammoN = document.getElementById('ammo-n');
  hud.ammoR = document.getElementById('ammo-r');
  hud.hitmarker = document.getElementById('hitmarker');
  hud.hpFill = document.getElementById('hp-fill');
  hud.hpNum = document.getElementById('hp-num');
  hud.objText = document.getElementById('obj-text');
  hud.crosshair = document.getElementById('crosshair');
  hud.crossParts = {
    t: hud.crosshair.querySelector('.t'), b: hud.crosshair.querySelector('.b'),
    l: hud.crosshair.querySelector('.l'), r: hud.crosshair.querySelector('.r'),
  };
  resize();
  bindInput();
  renderer.resize(Math.max(320, window.innerWidth), Math.max(200, window.innerHeight));
  loadingEl.style.display = 'none';
  overlay.classList.remove('hidden');

  // debug / screenshot API
  window.__game = {
    renderer, level, player, state, effects, weapon, enemies,
    setPose(pos, yaw, pitch) {
      if (pos) player.pos = [...pos];
      if (yaw !== undefined) player.yaw = yaw;
      if (pitch !== undefined) player.pitch = pitch;
    },
    get fps() { return fps; },
    ready: true,
  };
  lastT = performance.now();
  requestAnimationFrame(frame);
}

setTimeout(boot, 30);
