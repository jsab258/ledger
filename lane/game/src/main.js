// Sector 7: entry point, input, game flow, main loop.
import { Renderer } from './renderer.js';
import { buildLevel } from './level.js';
import { buildMaterialMaps } from './textures.js';
import { Player } from './player.js';
import { Effects } from './effects.js';
import { Weapon } from './weapon.js';
import { EnemyManager } from './enemies.js';
import { AudioEngine } from './audio.js';
import { PickupManager } from './pickups.js';
import { v3, clamp, lerp } from './math.js';

const canvas = document.getElementById('gl');
const overlay = document.getElementById('overlay');
const menuEl = document.getElementById('menu');
const loadingEl = document.getElementById('loading');

const state = {
  started: false,
  time: 0,
  runTime: 0,
  input: { forward: false, back: false, left: false, right: false, jump: false, sprint: false, ads: false, lookX: 0, lookY: 0, fire: false, reload: false },
  keys: new Set(),
  reloadQueued: false,
  flashlight: true,
  heartbeatT: 0,
  breached: false,
  lightningT: 7 + Math.random() * 8,
  flashT: 0,
  flash: 0,
};

let renderer, level, player, effects, weapon, enemies, audio, pickups;
let gameState = 'menu'; // menu | playing | paused | dead | victory
let deathTimer = 0;
let victoryTimer = -1;

const hud = {
  root: null, ammoN: null, ammoR: null, hitmarker: null, crosshair: null,
  hpFill: null, hpNum: null, objText: null, toast: null, dmgdir: null, bossbar: null, bossFill: null,
};

const KEY_LINE = '<b>WASD</b> move &nbsp;&middot;&nbsp; <b>Mouse</b> aim &nbsp;&middot;&nbsp; <b>Left click</b> fire &nbsp;&middot;&nbsp; <b>Right click</b> aim down sights &nbsp;&middot;&nbsp; <b>R</b> reload &nbsp;&middot;&nbsp; <b>Shift</b> sprint &nbsp;&middot;&nbsp; <b>Space</b> jump &nbsp;&middot;&nbsp; <b>F</b> torch &nbsp;&middot;&nbsp; <b>Esc</b> pause';

function showOverlay(mode) {
  gameState = mode;
  let html = '';
  if (mode === 'menu') {
    html = `<h1>SECTOR 7</h1><h2>Pump Station &mdash; Containment Breach</h2>
      <p>Security drones in the pump station have gone hostile. Get in, clear the bay and reach the extraction lift.</p>
      <div class="play" id="play-btn">Click to deploy</div>
      <div class="keys">${KEY_LINE}</div>`;
  } else if (mode === 'paused') {
    html = `<h1 class="small">PAUSED</h1><h2>Pump Station &mdash; Containment Breach</h2>
      <div class="play" id="play-btn">Click to resume</div>
      <div class="keys">${KEY_LINE}</div>`;
  } else if (mode === 'dead') {
    html = `<h1 class="small red">SIGNAL LOST</h1><h2>You were terminated by station security</h2>
      <p>Drones destroyed: <b>${enemies.kills} / ${enemies.total}</b></p>
      <div class="play" id="play-btn">Click to redeploy</div>`;
  } else if (mode === 'victory') {
    const acc = weapon.shotsFired ? Math.round((weapon.hits / weapon.shotsFired) * 100) : 0;
    html = `<h1 class="small green">EXTRACTION COMPLETE</h1><h2>Pump station cleared</h2>
      <p>Drones destroyed: <b>${enemies.total} / ${enemies.total}</b> &nbsp;&middot;&nbsp; Time: <b>${state.runTime.toFixed(1)} s</b> &nbsp;&middot;&nbsp; Accuracy: <b>${acc} %</b></p>
      <div class="play" id="play-btn">Click to play again</div>`;
  }
  menuEl.innerHTML = html;
  overlay.classList.remove('hidden');
  if (hud.root) hud.root.classList.add('hidden');
  if (mode === 'playing') overlay.classList.add('hidden');
}

function resetRun() {
  player.reset();
  weapon.reset();
  enemies.reset();
  effects.reset();
  if (pickups) pickups.reset();
  state.runTime = 0;
  state.breached = false;
  state.lightningT = 7 + Math.random() * 8;
  state.flashT = 0; state.flash = 0;
  deathTimer = 0;
  victoryTimer = -1;
  renderer.damageFlash = 0;
  renderer.desaturate = 0;
}

function startPlaying() {
  if (audio) { audio.start(); audio.resume(); audio.uiClick(); }
  if (gameState === 'menu') {
    // leave the title-screen camera pan and start at the deployment pose
    player.pos = [...level.playerSpawn.pos];
    player.yaw = level.playerSpawn.yaw || 0;
    player.pitch = level.playerSpawn.pitch || 0;
  }
  if (gameState === 'dead' || gameState === 'victory') resetRun();
  gameState = 'playing';
  overlay.classList.add('hidden');
  if (hud.root) hud.root.classList.remove('hidden');
  try {
    const p = canvas.requestPointerLock();
    if (p && p.catch) p.catch(() => {});
  } catch (e) { /* pointer lock unavailable: keep playing without mouse capture */ }
}

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
  let w = Math.max(320, Math.floor(window.innerWidth * dpr));
  let h = Math.max(200, Math.floor(window.innerHeight * dpr));
  // cap the internal render resolution at 1920 x 1080 worth of pixels
  const maxPixels = 1920 * 1080;
  if (w * h > maxPixels) { const k = Math.sqrt(maxPixels / (w * h)); w = Math.floor(w * k); h = Math.floor(h * k); }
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
    if (e.code === 'KeyF' && !e.repeat) state.flashlight = !state.flashlight;
    state.keys.add(e.code);
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  });
  window.addEventListener('keyup', (e) => state.keys.delete(e.code));
  window.addEventListener('blur', () => state.keys.clear());
  overlay.addEventListener('mousedown', (e) => {
    e.preventDefault();
    if (gameState === 'menu' || gameState === 'paused') startPlaying();
    else if (gameState === 'dead' || gameState === 'victory') { resetRun(); startPlaying(); }
  });
  canvas.addEventListener('mousedown', (e) => {
    if (gameState !== 'playing') return;
    if (document.pointerLockElement !== canvas) {
      try { const p = canvas.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (err) {}
      return;
    }
    if (e.button === 0) state.keys.add('MouseLeft');
    if (e.button === 2) state.keys.add('MouseRight');
  });
  window.addEventListener('mouseup', (e) => {
    if (e.button === 0) state.keys.delete('MouseLeft');
    if (e.button === 2) state.keys.delete('MouseRight');
  });
  window.addEventListener('contextmenu', (e) => e.preventDefault());
  window.addEventListener('mousemove', (e) => {
    if (document.pointerLockElement === canvas && gameState === 'playing') {
      const sens = 0.0022;
      state.input.lookX += e.movementX * sens;
      state.input.lookY += e.movementY * sens;
    }
  });
  document.addEventListener('pointerlockchange', () => {
    if (document.pointerLockElement === canvas) {
      if (gameState === 'paused' || gameState === 'menu') { gameState = 'playing'; overlay.classList.add('hidden'); if (hud.root) hud.root.classList.remove('hidden'); }
    } else if (gameState === 'playing') {
      state.keys.clear();
      showOverlay('paused');
    }
  });
  window.addEventListener('resize', resize);
}

let lastT = 0;
let frames = 0, fpsT = 0, fps = 0;

// One step of game simulation (no rendering). Returns whether player input is active.
function simulate(dt) {
  state.time += dt;
  renderer.time = state.time;

  // living title screen: the camera slowly pans around the airlock while the menu is up
  if (gameState === 'menu' && !state.forceActive) {
    player.yaw = Math.sin(state.time * 0.17) * 0.24;
    player.pitch = 0.02 + Math.sin(state.time * 0.11) * 0.02;
  }

  updateInput();
  const active = state.forceActive || gameState === 'playing';
  const inp = active && !player.dead
    ? state.input
    : { ...state.input, forward: false, back: false, left: false, right: false, jump: false, sprint: false, ads: false, fire: false, reload: false };

  if (active) state.runTime += dt;
  player.update(dt, inp);
  state.input.lookX = 0; state.input.lookY = 0;

  if (active && !player.dead) {
    weapon.update(dt, inp, player.camera, enemies.list);
  } else {
    weapon.update(dt, { ...inp, fire: false, reload: false, ads: false }, player.camera, enemies.list);
  }
  enemies.update(dt, state.time);
  pickups.update(dt, state.time);
  effects.ambientDust(level.shafts, dt);
  effects.ambientRain(level.shafts, dt);
  effects.ambientSteam(dt);
  effects.update(dt);

  // audio listener & drone hum bed
  if (audio) {
    audio.setListener(player.eye, player.forward);
    const alerted = enemies.list.reduce((n, e) => n + (e.alive && e.state === 'chase' ? 1 : 0), 0);
    audio.setDroneHum(alerted / 4);
    // muffle the mix when badly hurt or dead
    audio.setMuffle(player.dead ? 1 : (player.health < 35 ? ((35 - player.health) / 35) * 0.8 : 0));
  }

  // low-health heartbeat and desaturation
  if (active && !player.dead && player.health < 35) {
    state.heartbeatT -= dt;
    if (state.heartbeatT <= 0) {
      const k = 1 - player.health / 35;
      if (audio) audio.heartbeat(0.55 + k * 0.45);
      state.heartbeatT = 0.55 + (1 - k) * 0.55;
    }
  } else state.heartbeatT = 0;

  // breach beat: first time the player steps into the main hall
  if (gameState === 'playing' && !state.breached && player.pos[2] < -1.3) {
    state.breached = true;
    if (pickups) pickups.notify('CONTAINMENT BREACH — HOSTILES ACTIVE', '#ff9a5c');
    if (audio) audio.klaxon();
  }

  // lightning through the skylights: a quick double flash in the ambient light, thunder follows
  if (state.flashT > 0) {
    state.flashT = Math.max(0, state.flashT - dt);
    const e = 0.55 - state.flashT;
    state.flash = e < 0.07 ? 1 : e < 0.13 ? 0.2 : e < 0.2 ? 0.8 : 0.82 * Math.exp(-(e - 0.2) * 11);
  } else state.flash = 0;
  state.lightningT -= dt;
  if (state.lightningT <= 0) {
    state.lightningT = 11 + Math.random() * 15;
    state.flashT = 0.55;
    if (audio) audio.thunder(0.65 + Math.random() * 0.35, 400 + Math.random() * 900);
  }

  // game flow transitions
  if (gameState === 'playing' && !state.forceActive) {
    if (player.dead) {
      deathTimer += dt;
      if (deathTimer > 1.1) {
        if (audio) audio.stinger(false);
        try { document.exitPointerLock(); } catch (e) {}
        showOverlay('dead');
      }
    } else if (enemies.aliveCount() === 0) {
      const ex = level.extraction;
      const p = player.pos;
      if (p[0] > ex.min[0] - 0.5 && p[0] < ex.max[0] + 0.8 && p[2] > ex.min[2] - 0.5 && p[2] < ex.max[2] + 0.5) {
        victoryTimer = 0;
        gameState = 'victory-pending';
        if (audio) { audio.extraction(); setTimeout(() => audio.stinger(true), 900); }
        try { document.exitPointerLock(); } catch (e) {}
      }
    }
  }
  if (gameState === 'victory-pending') {
    victoryTimer += dt;
    if (victoryTimer > 1.8) showOverlay('victory');
  }

  renderer.damageFlash = clamp(player.hurtFlash * 0.9, 0, 1);
  renderer.desaturate = player.dead ? 0.85 : (player.health < 35 ? ((35 - player.health) / 35) * 0.35 : 0);
  return active;
}

function frame(now) {
  const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000 || 0.016));
  lastT = now;
  const active = simulate(dt);

  renderer.beginDynamic();
  weapon.build(player.camera, renderer);
  enemies.build(player.camera, renderer, state.time);
  pickups.build(player.camera, renderer, state.time);
  effects.build(player.camera, renderer);
  const lights = [];
  // weapon-mounted torch attached to the camera (casts the scene shadow map); first so it is never cut
  if (state.flashlight) {
    const cam = player.camera;
    const f = cam.forward;
    let r = v3.cross(f, [0, 1, 0]);
    r = v3.len(r) < 1e-4 ? [1, 0, 0] : v3.norm(r);
    const u = v3.cross(r, f);
    const fp = [cam.pos[0] + r[0] * 0.16 - u[0] * 0.13 + f[0] * 0.25, cam.pos[1] + r[1] * 0.16 - u[1] * 0.13 + f[1] * 0.25, cam.pos[2] + r[2] * 0.16 - u[2] * 0.13 + f[2] * 0.25];
    lights.push({ pos: fp, color: [1.0, 0.93, 0.82], intensity: 3.6, range: 26, type: 'spot', dir: f, cone: [0.74, 0.92], shadow: true });
  }
  // soft fill light so the weapon view model always reads in dark corners (short range)
  {
    const cam = player.camera;
    const f = cam.forward;
    let r = v3.cross(f, [0, 1, 0]);
    r = v3.len(r) < 1e-4 ? [1, 0, 0] : v3.norm(r);
    const u = v3.cross(r, f);
    lights.push({ pos: [cam.pos[0] - r[0] * 0.10 - u[0] * 0.24 + f[0] * 0.36, cam.pos[1] - r[1] * 0.10 - u[1] * 0.24 + f[1] * 0.36, cam.pos[2] - r[2] * 0.10 - u[2] * 0.24 + f[2] * 0.36], color: [0.78, 0.84, 0.96], intensity: 0.62, range: 2.6, type: "point" });
  }
  // lightning flash (cool white burst through the skylights) and matching ambient lift
  if (state.flash > 0.01) {
    lights.push({ pos: [0, 7.4, -11], color: [0.72, 0.82, 1.0], intensity: 55 * state.flash, range: 48, type: 'point' });
  }
  renderer.ambientSky = [0.035 + state.flash * 0.28, 0.045 + state.flash * 0.34, 0.065 + state.flash * 0.48];
  renderer.ambientGround = [0.015 + state.flash * 0.07, 0.013 + state.flash * 0.08, 0.012 + state.flash * 0.1];
  // transient effect lights (muzzle flashes, explosions), most recent first, capped
  const fxLights = effects.getLights();
  for (let i = fxLights.length - 1; i >= 0 && lights.length < 24; i--) lights.push(fxLights[i]);
  renderer.render(player.camera, { lights });
  updateHud(active && (gameState === 'playing' || state.forceActive));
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
  if (hud.dmgdir) {
    // arc pointing toward the attacker, relative to the view direction
    if (player.hurtDir && player.hurtFlash > 0.04) {
      const f = player.forward;
      let r = v3.cross(f, [0, 1, 0]);
      r = v3.len(r) < 1e-4 ? [1, 0, 0] : v3.norm(r);
      const dx = v3.dot(player.hurtDir, r), dz = v3.dot(player.hurtDir, f);
      const ang = Math.atan2(dx, dz) * 180 / Math.PI;
      hud.dmgdir.style.transform = `rotate(${ang.toFixed(1)}deg)`;
      hud.dmgdir.style.opacity = String(Math.min(1, player.hurtFlash * 1.8));
    } else {
      hud.dmgdir.style.opacity = '0';
    }
  }
  if (hud.bossbar) {
    const heavy = enemies.list.find((e) => e.heavy);
    const show = heavy && heavy.alive && (heavy.state !== 'idle' || heavy.hp < heavy.maxHp);
    hud.bossbar.style.opacity = show ? '1' : '0';
    if (heavy) hud.bossFill.style.width = Math.max(0, (heavy.hp / heavy.maxHp) * 100) + '%';
  }
  if (hud.toast) {
    hud.toast.textContent = pickups.message;
    hud.toast.style.opacity = String(Math.min(1, pickups.messageT / 0.5));
    hud.toast.style.color = pickups.messageColor;
  }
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
  audio = new AudioEngine();
  weapon = new Weapon(player, effects);
  enemies = new EnemyManager(level, effects, player);
  pickups = new PickupManager(player, weapon, audio);
  hud.root = document.getElementById('hud');
  hud.ammoN = document.getElementById('ammo-n');
  hud.ammoR = document.getElementById('ammo-r');
  hud.hitmarker = document.getElementById('hitmarker');
  hud.hpFill = document.getElementById('hp-fill');
  hud.hpNum = document.getElementById('hp-num');
  hud.objText = document.getElementById('obj-text');
  hud.toast = document.getElementById('toast');
  hud.dmgdir = document.getElementById('dmgdir');
  hud.bossbar = document.getElementById('bossbar');
  hud.bossFill = document.getElementById('boss-fill');
  hud.crosshair = document.getElementById('crosshair');
  hud.crossParts = {
    t: hud.crosshair.querySelector('.t'), b: hud.crosshair.querySelector('.b'),
    l: hud.crosshair.querySelector('.l'), r: hud.crosshair.querySelector('.r'),
  };
  resize();
  bindInput();

  // --- wire game events to sound
  player.onFootstep = (sprinting) => audio.footstep(sprinting);
  weapon.onShot = () => { audio.gunshot(); enemies.alertNear(player.pos, 15); };
  weapon.onReloadStart = () => audio.reloadStart();
  weapon.onReloadEnd = () => audio.reloadEnd();
  weapon.onEmpty = () => audio.dryFire();
  weapon.onHit = (enemyHit) => { if (enemyHit) audio.hitMarker(false); };
  enemies.onDroneShot = (e) => audio.droneCharge(e);
  enemies.onDroneFired = (e) => audio.droneShot(e);
  enemies.onDroneKilled = (e) => {
    audio.explosion(e.pos, 1.15); audio.hitMarker(true);
    pickups.notify(e.heavy ? 'WARDEN DESTROYED' : 'DRONE DESTROYED', e.heavy ? '#ffd27f' : '#ffb070');
  };
  enemies.onPlayerHit = () => audio.playerHurt();

  loadingEl.style.display = 'none';
  showOverlay('menu');

  // debug / screenshot API
  window.__game = {
    renderer, level, player, state, effects, weapon, enemies, audio, pickups,
    get gameState() { return gameState; },
    setPose(pos, yaw, pitch) {
      if (pos) player.pos = [...pos];
      if (yaw !== undefined) player.yaw = yaw;
      if (pitch !== undefined) player.pitch = pitch;
    },
    get fps() { return fps; },
    simulate(dt) { return simulate(dt); },
    ready: true,
  };
  lastT = performance.now();
  requestAnimationFrame(frame);
}

setTimeout(boot, 30);
