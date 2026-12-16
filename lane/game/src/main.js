// Sector 7: entry point, input, main loop.
import { Renderer } from './renderer.js';
import { buildLevel } from './level.js';
import { buildMaterialMaps } from './textures.js';
import { Player } from './player.js';
import { v3, clamp } from './math.js';

const canvas = document.getElementById('gl');
const overlay = document.getElementById('overlay');
const loadingEl = document.getElementById('loading');

const state = {
  started: false,
  time: 0,
  input: { forward: false, back: false, left: false, right: false, jump: false, sprint: false, ads: false, lookX: 0, lookY: 0 },
  keys: new Set(),
};

let renderer, level, player;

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
}

function bindInput() {
  window.addEventListener('keydown', (e) => {
    state.keys.add(e.code);
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  });
  window.addEventListener('keyup', (e) => state.keys.delete(e.code));
  window.addEventListener('blur', () => state.keys.clear());
  canvas.addEventListener('mousedown', (e) => {
    if (!state.started) { startGame(); return; }
    if (document.pointerLockElement !== canvas) { canvas.requestPointerLock(); return; }
    if (e.button === 2) state.keys.add('MouseRight');
  });
  window.addEventListener('mouseup', (e) => { if (e.button === 2) state.keys.delete('MouseRight'); });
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
  if (state.started && document.pointerLockElement === canvas) {
    player.update(dt, state.input);
  } else {
    // keep view bob calm and consume look deltas
    player.update(dt, { ...state.input, forward: false, back: false, left: false, right: false, jump: false, sprint: false, lookX: state.input.lookX, lookY: state.input.lookY });
  }
  state.input.lookX = 0; state.input.lookY = 0;

  renderer.beginDynamic();
  renderFrame(dt);
  renderer.render(player.camera, renderFrame.opts || {});
  frames++; fpsT += dt;
  if (fpsT >= 0.5) { fps = frames / fpsT; frames = 0; fpsT = 0; }
  requestAnimationFrame(frame);
}

function renderFrame(dt) {
  // dynamic geometry hooks arrive in later slices
}

function boot() {
  level = buildLevel();
  const maps = buildMaterialMaps();
  renderer = new Renderer(canvas, level, maps);
  player = new Player(level);
  resize();
  bindInput();
  renderer.resize(Math.max(320, window.innerWidth), Math.max(200, window.innerHeight));
  loadingEl.style.display = 'none';
  overlay.classList.remove('hidden');

  // debug / screenshot API
  window.__game = {
    renderer, level, player, state,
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
