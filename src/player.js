// Tom: keyboard, mouse and touch; walking, doors, the cab, the coat; the third-person camera.
import { G, hour, drivenCar } from './state.js';
import { hyp, clamp, angDiff, pick } from './util.js';
import { blocked, ROOMS, roomPos, PROPS, BLD, WALLS, groundY, roomSightBlocked, bigThingAt, thinThingAt } from './map.js';
import { inRect } from './util.js';
import { nightF } from './seeing.js';

import { BARKS } from './cast.js';
import { ui, key as uiKey, ownsPageKeys, setPrompts, sub, bubble, tomName, show, promptText } from './ui.js';
import { F, frontUp, climb, backDown, input as fightInput, block as fightBlock, target, grab as fightGrab, takeUp, canHold, takeHold, behindMan, pinnedMan, overWall, cannotRun, facedMan, fightNum, fightPrompts } from './fight.js';
import { stepCar, nearCar, exitPoint, footSolid, footClear, clearGround, vehicleAt } from './drive.js';
import { LAB } from './labs.js';
import { SEAT, seatFree, doorOut, beginOut, beginIn, walkToDoor, climbTo } from './seat.js'; // B4f: his way between a car's seat and its door
import { takeCarPrompts, yardCars, forcingDoor } from './takecar.js'; // B3: 1.2.10, the yard's parked cars
import { bootPrompts, bootAtBoot, boxDepth, bothHands, boxBusy } from './boot.js'; // B3: GV-01, the cab's boot
import { hotspots, beatFor } from './scenes.js';
import { fareAccept } from './fares.js';
import { startTalk } from './talk.js';
import { ACTS, keyIs, setDevice, CTL, fillHTML, onDevice, row as ctlRow, heldAct } from './controls.js';
import { setInside } from './render/effects.js';
import { OLD } from './render/core.js';
import { AT_ONCE } from './talk_lines.js';
import { RULES } from './rules.js';
import { gameKey, gameCarPrompts, freshLine } from './game/index.js';
import { num } from './game/data.js';
// A4: the walk is on map.json's town (src/game/mapwalk.js), and his paces are the data's (1.1.1; FIT-G4)
import {
  blocked as mapBlocked,
  thingWithin,
  blockedInRoom,
  groundAt,
  roadAhead,
  doorById,
  doorRoomOf,
  doorOfRoom,
  doorLocked,
  lockedPrompt,
  LOCKED_SAID,
  roomBuilt,
  lockedWayPrompt,
  triedLocked,
  roomExists,
  roomOutline,
  roomName,
  roomCentre,
  polyDist,
  cameraBlocked,
  DOORS,
  ROOM,
} from './game/mapwalk.js';
import { standInRoom, unstandRoom } from './game/mapstand.js';
import { drawnGroundAt, drawnWallDepth, drawnThingDepth, noGroundAt } from './qr/world.js';
const WALK_MPS = num('feel.walk_mps');
const SLOW_WALK_MPS = num('feel.slow_walk_mps');
const RUN_MPS = num('feel.run_mps');
const HOLDALL_RUN_MPS = num('feel.holdall_run_mps');
const DOOR_STEP_M = num('kit.door.inside_m');
const CAMERA_CLEAR_M = num('kit.walk.camera_m');
// numbers from data/tune.json (A3: numbers only in data files, each with its src)
const N_ABS_1EM3 = num('code.top.player.abs_1em3');
const N_ABS_2P4 = num('code.top.player.abs_2p4');
const N_ANG = num('code.top.player.ang');
const N_ATAN = num('code.top.player.atan');
const N_A_6 = num('code.top.player.a_6');
const N_BUBBLE_ARG_2 = num('code.top.player.bubble_arg_2');
const N_CAB_ARM_SWING_PER_SECOND = num('code.top.player.cab_arm_swing_per_second');
const N_CLAMP = num('code.top.player.clamp');
const N_CLAMP_ARG_1_0P1 = num('code.top.player.clamp_arg_1_0p1');
const N_CLAMP_ARG_1_0P12 = num('code.top.player.clamp_arg_1_0p12');
const N_CLAMP_ARG_1_0P42 = num('code.top.player.clamp_arg_1_0p42');
const N_CLAMP_ARG_1_0P7 = num('code.top.player.clamp_arg_1_0p7');
const N_CLAMP_ARG_1_2P6 = num('code.top.player.clamp_arg_1_2p6');
const N_CLAMP_ARG_2_0P7 = num('code.top.player.clamp_arg_2_0p7');
const N_CLAMP_ARG_2_1P0 = num('code.top.player.clamp_arg_2_1p0');
const N_CLAMP_ARG_2_1P1 = num('code.top.player.clamp_arg_2_1p1');
const N_CLAMP_ARG_2_1P15 = num('code.top.player.clamp_arg_2_1p15');
const N_CLAMP_ARG_2_9 = num('code.top.player.clamp_arg_2_9');
const N_D = num('code.top.player.d');
const N_DIST_5P4 = num('code.top.player.dist_5p4');
const N_DIST_6P4 = num('code.top.player.dist_6p4');
const N_DT_0P7 = num('code.top.player.dt_0p7');
const N_DT_1P2 = num('code.top.player.dt_1p2');
const N_DT_3 = num('code.top.player.dt_3');
const N_DX_50 = num('code.top.player.dx_50');
const N_DX_60 = num('code.top.player.dx_60');
const N_DY_50 = num('code.top.player.dy_50');
const N_DY_60 = num('code.top.player.dy_60');
const N_EXP_ARG_0 = num('code.top.player.exp_arg_0');
const N_RECENTRE_PER_SECOND = num('code.top.player.recentre_per_second'), N_RECENTRE_DONE = num('code.top.player.recentre_done_radians'), N_RECENTRE_MOST = num('code.top.player.recentre_most_radians_per_second');
const N_FX = num('code.top.player.fx');
const N_FZ = num('code.top.player.fz');
const N_HEAVY_WHEN_HELD_REAL_MILLISECONDS = num('code.top.player.heavy_when_held_real_milliseconds');
const N_IDLE_0P8 = num('code.top.player.idle_0p8');
const N_IDLE_1P2 = num('code.top.player.idle_1p2');
const N_IDLE_1P6 = num('code.top.player.idle_1p6');
const N_IDLE_9 = num('code.top.player.idle_9');
const N_IN_RECT_ARG_3_0P3 = num('code.top.player.in_rect_arg_3_0p3');
const N_IN_RECT_ARG_3_0P35 = num('code.top.player.in_rect_arg_3_0p35');
const N_K_12 = num('code.top.player.k_12');
const N_L = num('code.top.player.l');
const N_LAST_P = num('code.top.player.last_p');
const N_LOOK_AT_ARG_0 = num('code.top.player.look_at_arg_0');
const N_LOOK_AT_ARG_1 = num('code.top.player.look_at_arg_1');
const N_MAT = num('code.top.player.mat');
const N_MAX_ARG_0_0P5 = num('code.top.player.max_arg_0_0p5');
const N_MAX_ARG_0_0P9 = num('code.top.player.max_arg_0_0p9');
const N_MAX_ARG_1_0P25 = num('code.top.player.max_arg_1_0p25');
const N_MAX_ARG_1_5P2 = num('code.top.player.max_arg_1_5p2');
const N_MIN_ARG_1 = num('code.top.player.min_arg_1');
const N_MOVEMENT_X = num('code.top.player.movement_x');
const N_MOVEMENT_Y = num('code.top.player.movement_y');
const N_PITCH_0P004 = num('code.top.player.pitch_0p004');
const N_PITCH_0P3 = num('code.top.player.pitch_0p3');
const N_PITCH_0P62 = num('code.top.player.pitch_0p62');
const N_PX = num('code.top.player.px');
const N_PY_0P3 = num('code.top.player.py_0p3');
const N_PY_3 = num('code.top.player.py_3');
const N_RANDOM = num('code.top.player.random');
const N_ROOM_POS_MICKEYS_ARG_1 = num('code.top.player.room_pos_mickeys_arg_1');
const N_ROOM_POS_MICKEYS_ARG_2 = num('code.top.player.room_pos_mickeys_arg_2');
const N_R_0P1 = num('code.top.player.r_0p1');
const N_R_1P5 = num('code.top.player.r_1p5');
const N_SET_ARG_0 = num('code.top.player.set_arg_0');
const N_SET_ARG_1 = num('code.top.player.set_arg_1');
const N_SIGN = num('code.top.player.sign');
const N_SIN_0P4 = num('code.top.player.sin_0p4');
const N_SIN_1P6 = num('code.top.player.sin_1p6');
const N_SIN_3 = num('code.top.player.sin_3');
const N_SOLID_CAM = num('code.top.player.solid_cam');
const N_STAIR_0P5 = num('code.top.player.stair_0p5');
const N_STAIR_0P9 = num('code.top.player.stair_0p9');
const N_SUB_ARG_3_2P5 = num('code.top.player.sub_arg_3_2p5');
const N_SUB_ARG_3_3 = num('code.top.player.sub_arg_3_3');
const N_SUB_ARG_3_3P5 = num('code.top.player.sub_arg_3_3p5');
const N_SUB_ARG_3_4 = num('code.top.player.sub_arg_3_4');
const N_S_0P35 = num('code.top.player.s_0p35');
const N_S_0P45 = num('code.top.player.s_0p45');
const N_S_0P6 = num('code.top.player.s_0p6');
const N_TAN_ARG_0 = num('code.top.player.tan_arg_0');
const N_TRANSFORM = num('code.top.player.transform');
const N_TX = num('code.top.player.tx');
const N_TY_0P15 = num('code.top.player.ty_0p15');
const N_TY_1P35 = num('code.top.player.ty_1p35');
const N_TY_1P5 = num('code.top.player.ty_1p5');
const N_TY_2P6 = num('code.top.player.ty_2p6');
const N_TY_3P4 = num('code.top.player.ty_3p4');
const N_TZ = num('code.top.player.tz');
const N_T_0P04 = num('code.top.player.t_0p04');
const N_T_0P05 = num('code.top.player.t_0p05');
const N_T_0P07 = num('code.top.player.t_0p07');
const N_T_0P55 = num('code.top.player.t_0p55');
const N_V = num('code.top.player.v');
const N_WAITING = num('code.top.player.waiting');
const N_X = num('code.top.player.x');
const N_Y = num('code.top.player.y');
const N_YAW_0P006 = num('code.top.player.yaw_0p006');
const N_YAW_1P57 = num('code.top.player.yaw_1p57');
const N_Z_24 = num('code.top.player.z_24');
const N_Z_46 = num('code.top.player.z_46');
const N_Z_70 = num('code.top.player.z_70');
const SHOPS = RULES.shops;
const PADS = RULES.pad;
const LAD = RULES.ladder;
const TOMS = RULES.tom;
const STORY = RULES.story;

export const keys = {},
  cam = {
    yaw: Math.PI,
    pitch: N_PITCH_0P3,
    dist: N_DIST_5P4,
    px: 0,
    py: N_PY_3,
    pz: 0,
    tx: 0,
    ty: N_TY_1P5,
    tz: 0,
    idle: N_IDLE_9,
    shake: 0,
  };
const touch = { x: 0, y: 0, on: false, run: false };
// Round 6 (the gate): what a pad is holding now. The frame loop reads the pad (main.js padStep) and writes it here;
// its buttons come through onKey like keys. x, y: the left stick (y forward). cx, cy: the right stick. gas, brake:
// the triggers, 0 to 1.
export const pad = { x: 0, y: 0, cx: 0, cy: 0, gas: 0, brake: 0, hb: false, run: false };
// what the hands are doing that a save does not hold: how far Tom is into his stride, a press made a moment early,
// how long he has pushed at something without moving
// (side, sideS: the hand by which he is walking round a thing, and how much longer he keeps to it)
const feel = { stride: 0, wx: 0, wz: 0, sp: 0, early: null, stuck: 0, side: 0, sideS: 0 };
let mdown = 0,
  mbtn = -1,
  mheight = null,
  lastP = 0,
  prompts = [],
  showsPrompts = true,
  locked = false,
  camera = null,
  canvasEl = null;
const HOURS = {
  caff: [SHOPS.caffOpensAtHour, SHOPS.caffShutsAtHour],
  fish: [SHOPS.fishOpensAtHour, SHOPS.fishShutsAtHour],
  laund: [SHOPS.launderetteOpensAtHour, SHOPS.launderetteShutsAtHour],
  grocer: [SHOPS.grocerOpensAtHour, SHOPS.grocerShutsAtHour],
  tangs: [SHOPS.chipShopOpensAtHour, SHOPS.chipShopShutsAtHour],
  news: [SHOPS.newsagentOpensAtHour, SHOPS.newsagentShutsAtHour],
  iron: [SHOPS.ironmongerOpensAtHour, SHOPS.ironmongerShutsAtHour],
  tearoom: [SHOPS.tearoomOpensAtHour, SHOPS.tearoomShutsAtHour],
  rita: [SHOPS.ritasOpensAtHour, SHOPS.ritasShutsAtHour],
  chandler: [SHOPS.chandlerOpensAtHour, SHOPS.chandlerShutsAtHour],
  coin: [SHOPS.coinShopOpensAtHour, SHOPS.coinShopShutsAtHour],
  chapel: [SHOPS.chapelOpensAtHour, SHOPS.chapelShutsAtHour],
  harbour: [SHOPS.harbourOpensAtHour, SHOPS.harbourShutsAtHour],
};
const isOpen = (id) => {
  const o = HOURS[id];
  if (!o) return true;
  const h = hour();
  return h >= o[0] && h < o[1];
};

export function initPlayer(cv, cameraObj) {
  camera = cameraObj;
  ui.hooks.redrawPrompts = () => setPrompts(prompts || []); // B3b: a device change names them again at once
  canvasEl = cv;
  addEventListener('keydown', (e) => {
    const pageKey = ['PageDown', 'PageUp', 'Home', 'End'].includes(e.code);
    // J16: in a text box, text area, slider, select or editable area the control keeps Home, End, PageUp and
    // PageDown; the panel's page keys must not take them away.
    if (ui.modal && pageKey && (ownsPageKeys(e.target) || ownsPageKeys(document.activeElement))) return;
    // typing is for talk and for the settings: a typing box swallows the keys only while its own page is open (a box
    // left in focus behind a shut page took the move keys with it)
    if (
      e.target &&
      e.target.tagName === 'INPUT' &&
      ui.modal &&
      !['Enter', 'Escape', 'Tab', 'ArrowUp', 'ArrowDown', 'PageDown', 'PageUp', 'Home', 'End', 'F2', 'Backspace'].includes(e.code)
    )
      return;
    if (
      e.code === 'Tab' ||
      e.code === 'F2' ||
      (ui.modal && pageKey) ||
      (e.target && e.target.tagName === 'INPUT' && e.code.startsWith('Arrow'))
    )
      e.preventDefault();
    if (e.repeat && !['KeyZ'].includes(e.code)) {
      keys[e.code] = true;
      return;
    }
    keys[e.code] = true;
    if (!ui.padSent) setDevice('keys'); // round 6, B3b: back on the keys, every control name shows the keys again
    ui.keyNow = e; // A6: the press in hand, so a screen this press brings up does not take the same press again (main.js toTitle)
    onKey(e.code);
    if (['Space', 'ArrowUp', 'ArrowDown'].includes(e.code) && e.target.tagName !== 'INPUT')
      e.preventDefault();
  });
  addEventListener('keyup', (e) => {
    keys[e.code] = false;
    if (e.code === 'KeyK' && !G.settings.holdAsTap) fightBlock(false);
  });
  addEventListener('blur', () => {
    for (const k in keys) keys[k] = false;
  });
  // B3b: any mouse input turns the names back to the keys, as a key does
  addEventListener('mousedown', () => setDevice('keys'), true);
  addEventListener('mousemove', (e) => {
    if (e.movementX || e.movementY) setDevice('keys');
  });
  cv.addEventListener('mousedown', (e) => {
    if (ui.modal || G.story.phase !== 'play') return;
    mdown = G.played; // L5: how long the button is held is counted in the game's own steps, in a lab too, where the town's clock stands
    mbtn = e.button;
    mheight = dirHeld(); // B4 (1.3.1, CS-02): the move held at the press gives the blow's height
    // B4 (CS-01: no fight mode; verb:guard): the right mouse held is the guard, fight or none
    if (e.button === 2) fightBlock(G.settings.holdAsTap ? !F.guardHeld : true); // AX-05: held, or a press to start and one to stop
    else if (F.on && F.rung < LAD.strikeRung && e.button === 0) doAct('step it up'); // B3b: the strike's button steps a front-up on (verb book key.strike)
    if (!locked && cv.requestPointerLock && !G.settings.touch) {
      try {
        const p = cv.requestPointerLock();
        if (p && p.catch) p.catch(() => {});
      } catch (err) {
        /* refused */
      }
    }
  });
  addEventListener('mouseup', (e) => {
    if (mbtn === 2 && !G.settings.holdAsTap) fightBlock(false);
    // B4 (CS-01, verb:strike): a blow at any time on foot, fight or none; in a front-up the button steps it on instead
    const fronting = F.on && F.rung < LAD.strikeRung,
      onFoot = !ui.modal && G.story.phase === 'play' && !G.tom.inCar && !carMove;
    if (mbtn === 0 && !fronting && onFoot) {
      const heldS = G.played - mdown;
      fightInput(heldS * N_HEAVY_WHEN_HELD_REAL_MILLISECONDS > LAD.heavyWhenHeldRealMilliseconds ? 'heavy' : 'light', mheight);
    }
    if (mbtn === 1 && onFoot) fightInput(mheight === 'back' ? 'kick' : 'heavy', mheight); // key.fight_heavy; S with it kicks (key.fight_kick)
    mbtn = -1;
  });
  addEventListener('mousemove', (e) => {
    if (ui.modal || G.story.phase !== 'play') return;
    // B4 slice 2 (B-248; L5, 8.11.2): only a mouse that moved turns the camera and resets its idle time. With the pointer
    // locked (a mousedown asks for it) the page also hears moves of no movement whenever it lays itself out, by the
    // machine's clock: each set cam.idle to 0, so the fight camera's turn to the man (after 0.8 s idle) came at steps
    // that depended on how often frames were drawn, and the same presses walked Frank a different way (B4-O1)
    if ((locked || mbtn >= 0) && (e.movementX || e.movementY)) {
      cam.recentre = false;
      cam.yaw += e.movementX * N_MOVEMENT_X * G.settings.sens; // A4: map frame, yaw grows to the right
      cam.pitch = clamp(
        cam.pitch + e.movementY * N_MOVEMENT_Y * G.settings.sens * (G.settings.invertY ? -1 : 1),
        -N_CLAMP_ARG_1_0P12,
        N_CLAMP_ARG_2_1P15,
      );
      cam.idle = 0;
    }
  });
  cv.addEventListener('contextmenu', (e) => e.preventDefault());
  cv.addEventListener(
    'wheel',
    (e) => {
      cam.dist = clamp(cam.dist + Math.sign(e.deltaY) * N_SIGN, N_CLAMP_ARG_1_2P6, N_CLAMP_ARG_2_9);
    },
    { passive: true },
  );
  document.addEventListener('pointerlockchange', () => {
    locked = document.pointerLockElement === cv;
  });
  initTouch(cv);
}
export const unlock = () => {
  if (locked && document.exitPointerLock) document.exitPointerLock();
};
// One key, as the keyboard sends it. The test hook comes through here too, so it takes the same path.
// B3b (6.6): which act a key reaches comes from the one control table (src/controls.js, built from the verb book),
// by the context he is in; the pad's buttons reach the same acts through doAct (main.js padStep).
// the direction held at a press (verb book: "F and a direction", "Space and a direction")
const dirHeld = () => (keys.KeyA || keys.ArrowLeft ? 'left' : keys.KeyD || keys.ArrowRight ? 'right' : keys.KeyS || keys.ArrowDown ? 'back' : keys.KeyW || keys.ArrowUp ? 'forward' : null);
// the same from either hand: the keys, or how the left stick is held (verb:strike, "the left stick at the press gives the
// height"), for the height of a blow and for what is done with a man in his hands
const PAD_HEIGHT = fightNum('fight.pad_height_from'),
  PADS_BACK = fightNum('fight.pad_back_from'),
  BACK_OFF_S = fightNum('fight.back_off_held_s');
let backHeld = 0;
const heldWay = () => dirHeld() || (pad.y < -PAD_HEIGHT ? 'back' : pad.x < -PAD_HEIGHT ? 'left' : pad.x > PAD_HEIGHT ? 'right' : pad.y > PAD_HEIGHT ? 'forward' : null);
export const actContext = () => (G.tom.inCar ? 'car' : F.on ? (F.rung >= LAD.strikeRung ? 'fight' : 'fronting') : 'foot');
const ctxOf = (a, c) => a.context === c || a.context === 'all' || (c === 'fight' && a.context === 'fight, a man down');
export function actOfKey(code, c = actContext()) {
  for (const a of ACTS) if (ctxOf(a, c) && keyIs(code, a.row, a.act)) return a.act;
  return null;
}
export function onKey(code) {
  if (G.story.phase !== 'play' || ui.shot) return; // nothing is his to do while the ferry comes in (Escape there ends the shot: main.js)
  if (uiKey(code)) return;
  // B-188, B3b: the pick takes its own keys while it is up; the pick's key opens it where several things share the
  // use key, or where a second thing is on offer
  if (pickKey(code)) return;
  if (!G.paused && !ui.modal && actOfKey(code) === 'pick' && openPick()) return;
  if (ui.hooks.labKey && ui.hooks.labKey(code)) return;
  const act = actOfKey(code);
  if (act === 'pause') {
    unlock();
    if (ui.hooks.pause) ui.hooks.pause();
    return;
  }
  if (act === 'the Ledger') {
    unlock();
    if (ui.hooks.ledger) ui.hooks.ledger('keyboard');
    return;
  }
  if (act === 're-centre the camera') return doAct(act);
  if (G.paused) return;
  if (gameKey(code)) return; // the whole game's systems may take a key first (game/core.js)
  if (act) doAct(act);
}
// An act, by its name in the table (src/controls.js ACTS), from a key or a pad button.
const SYSTEM_ACTS = new Set(['the watch', 'torch', 'the paper map', 'stand about', 'how things stand', 'the way again']);
export function doAct(act) {
  if (SYSTEM_ACTS.has(act)) {
    // the town's own systems take these by their key (game/ledgerx.js, crime.js, way.js, foot.js)
    if (G.paused) return;
    const a = ACTS.find((x) => x.act === act),
      r = a && ctlRow(a.row);
    if (r && r.codes[0]) gameKey(r.codes[0]);
    return;
  }
  if (act === 're-centre the camera') {
    // PC2 fix 10: the re-centre swings the camera round behind him (stepCamera), never a cut: a cut moved the camera
    // metres in one step
    cam.recentre = true;
    cam.idle = 0;
    cam.yawV = 0;
    return;
  }
  if (G.paused) return;
  // the hands-on run's fault: E moves a talk on and E goes through a door, so the press that ended a talk at a
  // doorway took him in and out. The use key rests for a moment after a written scene ends.
  if (act === 'use') {
    if (ui.sceneEndedAt != null && G.played - ui.sceneEndedAt >= 0 && G.played - ui.sceneEndedAt < RULES.game.feel.useKeyRestsAfterASceneRealSeconds) return;
    return useKey('E');
  }
  if (act === 'get out') return carKey();
  if (act === 'take the fare') return useKey('Y');
  if (act === 'front up') {
    // B4 (verb:grab, CS-08, CS-13): behind an unaware man within reach F takes hold; from the hold F and a direction
    // chokes him and F alone lets go; anywhere else F fronts up
    if (takeHold(heldWay())) return;
    // B-086: no fronting up in a map room (the act has no staging there; the talk is its act).
    const P = target();
    if (P && !G.tom.inCar && !roomExists(G.tom.space) && (!G.lab || G.lab.fight) && !overWall(P)) frontUp(P); // B4: the Fight ring fronts up as the street does
    return;
  }
  if (act === 'coat on or off') return coat();
  if (act === 'step it up') return climb();
  // key.fight_back_off and key.fight_height share S and the stick: before blows the press walks away; in blows it is a
  // step back and a blow's height, and only held does it walk away (stepPlayer below); on a man held it is a direction
  if (act === 'walk away') return F.hold || (F.on && F.rung >= LAD.strikeRung) ? undefined : backDown();
  // verb:grab: a man within reach before a thing (CS-08); in a front-up only the man (CS-35's hand on his collar)
  if (act === 'grab him') return void takeHold(heldWay());
  if (act === 'grab what is to hand') return takeHold(heldWay()) || fightGrab();
  if (act === 'weapon out') return climb(); // at the striking rung, with a weapon carried, the step up draws it
  if (carMove && /^(strike|heavy blow|kick or heavy)$/.test(act)) return; // at a car's door: the trigger pressed early is to drive with, never a blow
  if (act === 'strike') return fightInput('light', heldWay());
  if (act === 'heavy blow') return fightInput('heavy', heldWay());
  if (act === 'kick or heavy') return fightInput(heldWay() === 'back' ? 'kick' : 'heavy', heldWay()); // the button for a heavy without the hold
  if (act === 'slip') return fightInput('dodge', heldWay());
  if (act === 'guard') return fightBlock(G.settings.holdAsTap ? !F.guardHeld : true);
}
function coat() {
  const t = G.tom;
  if (!t.hasCoat || t.inCar) return;
  t.coat = !t.coat;
  sub(
    t.coat
      ? "Mickey's coat. Collar up. Harder to name after dark; a strange thing to wear at noon."
      : 'Coat off, over your arm.',
    '',
    'over',
    N_SUB_ARG_3_3P5,
  );
  if (G.hooks.sfx) G.hooks.sfx('paper');
}
// B3 (1.2.3; verb:getin): getting in takes 1.5 to 2.5 s from door to seated (data/labs.json drive_yard.getin:
// 120 logic steps), getting out under 2 s (60 steps); counted in the game's own logic steps, never wall time.
// B4f (Finish 4): in the Driving yard both are movements (src/seat.js): to the door and in, or out and to his feet by it.
let carMove = null; // { kind: 'in' | 'out', steps, car, walk, climb, done, pace }
export function resetCarMove() {
  carMove = null;
  seatFree();
}
const inYard = () => !!(G.lab && G.lab.drive);
// could he stand here, whatever he stands in now: the walk's own ground and everything that stops his feet, the cars too
// B4f (Finish 7): no ground is drawn under this place, and it is an edge: a crack between two floors that his own body
// spans (the ferry landing's deck and the quay, 0.1 m apart) is stepped over, or the story's first walk ends there
const overEdge = (x, z) => {
  if (!noGroundAt(x, z)) return false;
  const r = TOMS.bodyRadiusMetres;
  return (noGroundAt(x - r, z) || noGroundAt(x + r, z)) && (noGroundAt(x, z - r) || noGroundAt(x, z + r));
};
function clearSpot(x, z, rad = TOMS.bodyRadiusMetres) {
  if (mapBlocked(x, z, rad, inYard()) || overEdge(x, z) || drawnWallDepth(x, z, rad) > 0 || drawnThingDepth(x, z, rad) > 0 || boxDepth(x, z, rad) > 0) return false;
  return true;
}
// the cars that stand where he walks: the Driving yard's cab and its parked cars (1.2.10). The story's car two is drawn in the
// old prototype's own frame, never on this street, and stopped him at open ground with nothing there, as Kevin's cab did
const carsHere = () => (inYard() ? [G.car, ...yardCars()] : []);
const clearOfCars = (x, z, but) => carsHere().every((o) => o === but || carGap(o, x, z) >= TOMS.bodyRadiusMetres);
// B3 (1.2.10): into a parked car of the yard by the same movement (takecar.js); done seats him
export function enterCar(c, done) {
  carMove = Object.assign({ kind: 'in', steps: 0, car: c, done }, beginIn(c, LAB.drive_yard.getin.enter_steps));
  lastP = 0;
}
// B2f (6.11.1): while he gets out the cab is held by his own feet, never set: the footbrake against its roll while it
// is faster than he can leave it, then the handbrake (a footbrake held at a stand puts the automatic into reverse)
function carLeaving() {
  if (!carMove || carMove.kind !== 'out') return null;
  const v = drivenCar().v;
  return Math.abs(v) > TOMS.cabLeftBelowMetresPerSecond ? { kx: 0, x: 0, y: -Math.sign(v), hb: false } : { kx: 0, x: 0, y: 0, hb: true };
}
function stepCarMove(dt) {
  if (!carMove) return;
  carMove.steps += 1;
  const t = G.tom,
    c = G.car,
    G_ = LAB.drive_yard.getin;
  if (carMove.kind === 'in') {
    if (carMove.car && carMove.steps <= carMove.walk + carMove.climb) {
      // to the door, then in by it
      carMove.pace = carMove.steps <= carMove.walk ? walkToDoor(dt) : 0;
      if (carMove.steps > carMove.walk) {
        walkToDoor(dt);
        climbTo(carMove.car, 1 - (carMove.steps - carMove.walk) / carMove.climb);
      }
      if (carMove.steps < carMove.walk + carMove.climb) return;
    }
    if (carMove.car || carMove.steps >= G_.enter_steps) {
      const done = carMove.done;
      carMove = null;
      seatFree();
      lastP = 0;
      if (done) {
        cam.idle = N_IDLE_9;
        feel.early = null;
        return done();
      }
      t.inCar = true;
      t.x = c.x;
      t.z = c.z;
      t.ang = c.ang;
      t.v = 0;
      c.v = 0;
      cam.idle = N_IDLE_9;
      feel.early = null;
    }
  } else if (inYard()) {
    // B2f (6.11.1): he steps out once the cab is slow enough to leave (carLeaving holds it meanwhile). B4f: by his own
    // door if a man can stand there, a movement from the seat to his feet, the place he is drawn at its end his own
    const dc = drivenCar();
    if (!SEAT.car) {
      if (Math.abs(dc.v) > TOMS.cabLeftBelowMetresPerSecond) return;
      let spot = doorOut(dc, (x, z) => clearSpot(x, z) && clearOfCars(x, z, dc), (x, z) => clearSpot(x, z, N_X_THIN));
      if (!spot) {
        const [x, z] = exitPoint();
        spot = { x, z };
      }
      carMove.spot = spot;
      carMove.from = carMove.steps;
      beginOut(dc, spot);
    }
    const u = (carMove.steps - carMove.from) / Math.max(G_.exit_steps - carMove.from, G_.exit_steps - 1);
    climbTo(dc, u);
    if (u < 1) return;
    const at = carMove.spot, right = SEAT.side * Math.PI / 2;
    carMove = null;
    seatFree();
    t.inCar = false;
    t.x = at.x;
    t.z = at.z;
    t.ang = dc.ang + right;
    t.v = 0;
    feel.early = null;
    lastP = 0; // the car's prompts go with the seat
  } else if (carMove.steps >= G_.exit_steps && Math.abs(drivenCar().v) <= TOMS.cabLeftBelowMetresPerSecond) {
    carMove = null;
    const [x, z] = exitPoint();
    t.inCar = false;
    t.x = x;
    t.z = z;
    t.v = 0;
    feel.early = null;
    lastP = 0;
  }
}
function carKey(again) {
  const t = G.tom,
    c = t.inCar ? drivenCar() : G.car; // at the wheel, the car he sits in (B3: a taken parked car or the cab); on foot, the cab
  if (F.on) return;
  if (carMove) return; // already at the door, getting in or out
  const early = () => {
    if (!again) feel.early = { k: 'F', t: TOMS.earlyPressCountsRealSeconds }; // round 6: a press a moment early still counts
  };
  if (t.inCar) {
    // B2f (6.11.1; PC2 item 5): pressed while the cab still rolls, the press is never lost: his foot goes on the
    // brake (carLeaving) and he gets out once it is slow enough to leave, as a player expects of a get-out button
    carMove = { kind: 'out', steps: 0 };
    feel.early = null;
    lastP = 0;
    if (G.hooks.sfx) G.hooks.sfx('cardoor');
    return;
  }
  if (bothHands() || boxBusy()) return; // B4f: with a box in both hands no door is opened: he puts it down first
  if (t.space !== 'street' || !nearCar(TOMS.cabWithinMetres)) return early();
  if (!c.keys) return again ? null : sub('Locked. The keys will be in the office.', '', 'over');
  if (inYard()) enterCar(c, null);
  else carMove = { kind: 'in', steps: 0 };
  c.v = 0;
  feel.early = null;
  if (G.hooks.sfx) G.hooks.sfx('cardoor');
}
// A4: a door of map.json's town puts him in its room, at the door, facing in (1.1.3: in or out in under 2 s)
export function enterMapRoom(doorId, quiet) {
  const t = G.tom,
    e = doorRoomOf(doorId);
  if (!e || doorLocked(doorId)) return false; // B-221: a door onto a plot with no built inside stays shut
  const d = doorById.get(doorId);
  t.space = e.room;
  t.x = e.x;
  t.z = e.y;
  t.y = 0;
  t.ang = Math.atan2(e.x - d.x, e.y - d.y);
  t.inCar = false;
  const c = roomCentre(e.room),
    light = { id: e.room, k: c ? c.k : 'office', ox: c ? c.x : e.x, oz: c ? -c.y - OLD.z : -e.y - OLD.z };
  setInside(light);
  ui.roomName = roomName(e.room);
  cam.yaw = t.ang;
  cam.pitch = N_PITCH_0P62;
  cam.dist = N_DIST_6P4;
  snapCam();
  // A5: the people whose routine has them in this room stand in it while he is here (the map's frame; B-083)
  standInRoom(e.room);
  if (!quiet && G.hooks.sfx) G.hooks.sfx('door');
  return true;
}
export function leaveMapRoom() {
  const t = G.tom,
    d = doorOfRoom(t.space);
  if (!d) return false;
  const e = doorRoomOf(d.id),
    lx = e.x - d.x,
    ly = e.y - d.y,
    l = Math.hypot(lx, ly) || 1;
  unstandRoom(t.space);
  t.space = 'street';
  t.x = d.x - (lx / l) * DOOR_STEP_M;
  t.z = d.y - (ly / l) * DOOR_STEP_M;
  t.ang = Math.atan2(-lx, -ly);
  setInside(null);
  ui.roomName = null;
  cam.yaw = t.ang;
  cam.pitch = N_PITCH_0P3;
  cam.dist = N_DIST_5P4;
  snapCam();
  if (G.hooks.sfx) G.hooks.sfx('door');
  return true;
}
// 6.1.1 (B1, Doors and prompts): an inner door or stair connects the map's rooms, at its connection point.
export function crossRoom(c, fromId) {
  if (!roomBuilt(c.to)) return false; // B-227: never into a room the town does not draw
  const t = G.tom,
    to = c.to;
  if (!roomExists(to) || !roomExists(fromId)) return false;
  const centre = roomCentre(to) || { x: c.x, y: c.y };
  let vx = centre.x - c.x,
    vz = centre.y - c.y;
  const l = Math.hypot(vx, vz) || 1;
  vx /= l;
  vz /= l;
  let x = null,
    z = null;
  for (let d = 0.4; d <= 3; d += 0.1) {
    const nx = c.x + vx * d,
      nz = c.y + vz * d;
    if (!blockedInRoom(to, nx, nz, TOMS.bodyRadiusMetres)) {
      x = nx;
      z = nz;
      break;
    }
  }
  if (x == null) {
    x = centre.x;
    z = centre.y;
  }
  unstandRoom(fromId);
  t.space = to;
  t.x = x;
  t.z = z;
  t.y = 0;
  t.ang = Math.atan2(vx, vz);
  t.inCar = false;
  t.v = 0;
  const cc = roomCentre(to);
  setInside({ id: to, k: cc ? cc.k : 'office', ox: cc ? cc.x : x, oz: cc ? -cc.y - OLD.z : -z - OLD.z });
  ui.roomName = roomName(to);
  cam.yaw = t.ang;
  cam.pitch = N_PITCH_0P62;
  cam.dist = N_DIST_6P4;
  snapCam();
  standInRoom(to);
  if (G.hooks.sfx) G.hooks.sfx(c.kind === 'stair' ? 'stair' : 'door');
  return true;
}
export function enterRoom(id, quiet) {
  const t = G.tom,
    r = ROOMS[id];
  const [x, z] = roomPos(id, r.mat[0], r.mat[1] - N_MAT);
  t.space = id;
  t.x = x;
  t.z = z;
  t.ang = Math.PI;
  t.inCar = false;
  setInside(r);
  ui.roomName = r.name;
  cam.yaw = Math.PI;
  cam.pitch = N_PITCH_0P62;
  cam.dist = N_DIST_6P4;
  snapCam();
  if (!quiet && G.hooks.sfx) G.hooks.sfx('door');
  if (G.hooks.ambience) G.hooks.ambience(id);
  if (id === 'boarding' && (hour() >= TOMS.landladyHearsFromHour || hour() < TOMS.landladyHearsUntilHour)) {
    const S = G.people.sylvia;
    if (S && S.space === 'home') {
      S.wake = 1;
      sub("The stair creaks. Mrs Rennison's door stands an inch open.", '', 'over', N_SUB_ARG_3_4);
    }
  }
}
export function leaveRoom(exit2) {
  const t = G.tom,
    r = ROOMS[t.space];
  if (!r) return;
  if (r.upFrom) {
    // the one-shot: a room up a stair is left down the stair, into the room below
    enterRoom(r.upFrom, true);
    const [sx, sz] = roomPos(r.upFrom, r.stair[0] - N_STAIR_0P9, r.stair[1] - N_STAIR_0P5);
    t.x = sx;
    t.z = sz;
    t.ang = -N_ANG;
    cam.yaw = -N_YAW_1P57;
    snapCam();
    if (G.hooks.sfx) G.hooks.sfx('stair');
    return;
  }
  const s = exit2 ? r.exit2.street : r.street;
  t.space = 'street';
  t.x = s[0];
  t.z = s[1];
  t.ang = s[2];
  setInside(null);
  ui.roomName = null;
  cam.yaw = s[2];
  cam.pitch = N_PITCH_0P3;
  cam.dist = N_DIST_5P4;
  snapCam();
  if (G.hooks.sfx) G.hooks.sfx('door');
  if (G.hooks.ambience) G.hooks.ambience(null);
}
export function buildPrompts() {
  const t = G.tom,
    out = [];
  if (ui.modal || G.paused) return out;
  if (carMove || forcingDoor()) return out; // B4f: on his way in or out of a car nothing else is his to do
  if (t.inCar) {
    if (Math.abs(drivenCar().v) < TOMS.cabLeftBelowMetresPerSecond) out.push({ k: 'F', t: 'Get out', run: () => carKey() }); // B3b: the verb book's get out (key.car_out)
    if (G.story.fare && G.story.fare.st === 'offer')
      out.push({ k: 'Y', t: 'Take the fare', run: fareAccept });
    gameCarPrompts(out);
    return out;
  }
  // CS-08, verb:grab: a man pinned to a wall can be talked to, and that is all a fight offers on this key
  const pinned = pinnedMan();
  if (pinned) out.push(talkPrompt(pinned));
  if (F.st === 'down' || F.st === 'rise') return out; // nothing is offered to a man on the ground
  if (F.on) {
    // B4f (Finish 6): the fight's own controls stand on screen as every other act's do
    out.push(...fightPrompts());
    return out;
  }
  if (F.hold) {
    // his hands are full (CS-13): the key alone lets go, with a direction it chokes
    out.push({ k: 'Q', t: promptText(F.hold.choke ? 'prompt_tpl.held_choking' : 'prompt_tpl.held') });
    return out;
  }
  for (const h of hotspots()) if (!h.takes || canHold()) out.push(h); // CS-31: nothing is taken up with both arms gone
  // people
  const P = target();
  // nobody is offered over a wall he cannot see past
  if (P && hyp(P.x, P.z, t.x, t.z) < TOMS.talksWithinMetres && !overWall(P)) {
    if (!out.some((o) => o.k === 'E')) out.push(talkPrompt(P));
    // B-086: the front-up act is staged in the prototype's rooms (the opponent's place in the fight, the
    // camera, the room's props); a map room draws its people from mapstand (B-083) and has no fight staging,
    // so the Q prompt is not offered there. The talk is the map room's act (6.7).
    // B3b: not in a lab, where the fight is not stepped and the walking lab's Reset is on the front-up's button
    // B4 (CS-13, 1.3.2; B-260): behind a man who has not seen him the same key takes hold of him, and says so
    if (!P.keeper && !roomExists(t.space) && (!G.lab || G.lab.fight)) out.push({ k: 'Q', t: behindMan() ? promptText('prompt_tpl.hold') : 'Front up' });
    // B3b: street manners (a nod, a word, a hard look) are offered in the pick beside a person (game/foot.js)
    if (!G.lab) out.push({ k: 'T', t: 'Street manners', run: () => gameKey('Manners') });
  }
  // the hands-on run's fault: Ron wanted a word, stood beside Tom at the office door, and E only went through the
  // door. Somebody who has something to say to him and stands within reach is offered before a door, whichever way
  // Tom is facing.
  if (!out.some((o) => o.k === 'E')) {
    const W = G.named.find((Q) => !Q.gone && !Q.dead && !Q.down && Q.space === t.space && hyp(Q.x, Q.z, t.x, t.z) < TOMS.talksWithinMetres && beatFor(Q));
    if (W) out.push({ k: 'E', t: 'Talk to ' + tomName(W).replace(/^A /, 'a ').replace(/^The /, 'the ') + ' (a word)', run: () => talkTo(W), person: true });
  }
  // doors (A4: the map's own, from harness/whitelist.json and data/ui-text.json; 1.6.8 Standard)
  if (t.space === 'street') {
    for (const d of DOORS) {
      if (!doorRoomOf(d.id)) continue;
      // B-221 (INV-24): a locked door answers as one: its prompt names it locked and pressing says so, he stays out
      if (hyp(t.x, t.z, d.x, d.y) < TOMS.doorWithinMetres && !out.some((o) => o.k === 'E' && !o.person))
        out.push(doorLocked(d.id) ? { k: 'E', t: lockedPrompt(d.id), run: () => sub(LOCKED_SAID, '', 'over') } : { k: 'E', t: d.text || 'Go in', run: () => enterMapRoom(d.id) });
    }
    if (nearCar(TOMS.cabWithinMetres) && !bootAtBoot() && !bothHands()) out.push({ k: 'E', t: G.car.keys ? "Get in car two, by the driver's door" : 'Car two (locked: the keys are in the office)', run: () => carKey(), car: true });
    // B3 (1.2.10; GV-01): the driving yard's parked cars and the cab's boot come first on the use key (takecar.js, boot.js)
    const yp = [...(bothHands() || boxBusy() ? [] : takeCarPrompts()), ...bootPrompts()].filter((h) => !h.takes || canHold());
    if (yp.length) out.unshift(...yp);
    for (const p of PROPS)
      if (canHold() && (!p.space || p.space === t.space) && !p.broken && hyp(t.x, t.z, p.x, p.z) < p.r + TOMS.reachesAThingWithinMetres && (p.carry ? !t.carry : p.hand && t.weapon !== p.hand)) {
        // CS-31: and a thing he carried and let fall is taken up again
        out.push({
          k: 'G',
          t: p.carry ? 'Pick up the ' + (CARRY_WORDS[p.carry] || p.carry) : 'Pick up a ' + p.hand,
          run: () => {
            takeUp(p); // round 4: so it can break, and a broken one stays broken
            if (p.hand) sub('A ' + p.hand + ', to hand if it comes to that.', '', 'over', N_SUB_ARG_3_3);
          },
        });
        break;
      }
  } else if (roomExists(t.space)) {
    // A4: in one of the map's rooms, the street door is the way out (the door itself, from inside).
    // A5: a person within talking distance is offered instead: in a small room the use key goes to the
    // person he stands at, and the door behind him is not put in the same press.
    // 6.1.1 (B1, Doors and prompts): every inner door and stair of the room's own connections has its prompt.
    const d = doorOfRoom(t.space);
    if (d) {
      const e = doorRoomOf(d.id);
      if (hyp(t.x, t.z, e.x, e.y) < TOMS.doorWithinMetres && !out.some((o) => o.k === 'E' && !o.person))
        out.push({ k: 'E', t: 'Leave ' + roomName(t.space) + ' by the street door', run: () => leaveMapRoom() });
    }
    const rm = ROOM.get(t.space);
    for (const c of (rm && rm.connections) || []) {
      if (c.locked || !roomExists(c.to)) continue;
      if (hyp(t.x, t.z, c.x, c.y) < TOMS.doorWithinMetres)
        out.push(
          roomBuilt(c.to)
            ? {
                k: 'E',
                t: (c.kind === 'stair' ? 'Up the stair to ' : 'Through the door to ') + roomName(c.to),
                run: () => crossRoom(c, t.space),
              }
            : // B-227: a way into a room the town does not draw (the flat above Mickey's) is locked, as B-221's doors are
              {
                k: 'E',
                // B3f (B-229): a stair names where it leads (the room's name to its colon: 'The stair to the flat')
                t: lockedWayPrompt(c.kind === 'stair' ? 'The stair to ' + String(roomName(c.to)).split(':')[0].replace(/^The /, 'the ') : roomName(c.to)),
                run: () => {
                  triedLocked(c.to);
                  sub(LOCKED_SAID, '', 'over');
                },
              },
        );
    }
  } else {
    const r = ROOMS[t.space];
    if (r) {
      const [mx, mz] = roomPos(r.id, r.mat[0], r.mat[1]);
      if (hyp(t.x, t.z, mx, mz) < TOMS.doorMatWithinMetres && !out.some((o) => o.k === 'E' && !o.person))
        out.push({ k: 'E', t: r.upFrom ? 'Down the stair to the office' : 'Leave ' + r.name + ' by the street door', run: () => leaveRoom(false) });
      if (r.exit2) {
        const [ex, ez] = roomPos(r.id, r.exit2.mat[0], r.exit2.mat[1]);
        if (hyp(t.x, t.z, ex, ez) < TOMS.wayOutWithinMetres && !out.some((o) => o.k === 'E' && !o.person))
          out.push({ k: 'E', t: 'Out to ' + r.exit2.label, run: () => leaveRoom(true) });
      }
    }
  }
  if (t.hasCoat) out.push({ k: 'C', t: t.coat ? 'Coat off' : 'Coat on' });
  if (G.story.fare && G.story.fare.st === 'offer') out.push({ k: 'Y', t: 'Take the fare', run: fareAccept });
  // B-188 (B1, replacing B-184 part 1; 6.1.1, VERB-BOOK's binding paragraph, A5): a person and doors on the one use
  // key share one prompt naming them, the person first. The use key takes the one offered first at once (beside a
  // person, talk opens as before B1); the others are reached by the pick (Tab, pad LB), never by a written question.
  const es = out.filter((o) => o.k === 'E');
  if (es.length > 1) {
    const at = out.indexOf(es[0]);
    for (const e of es) out.splice(out.indexOf(e), 1);
    out.splice(at, 0, { k: 'E', t: es.map((e) => e.t).join(' / '), run: es[0].run, person: es[0].person, pick: es });
    out.splice(at + 1, 0, { k: 'Tab', t: 'Pick which' });
  }
  return out;
}
// ---------- the pick (VERB-BOOK: "Tab the pick", "LB the pick: ... tapped, it stays until a choice or B";
// "D-pad up and down step its list, A giving the choice"; data/verbs.json key.pick, key.pick_list, key.pick_close) ----------
// What it holds here: the things that share the use key in reach, the person first. It is drawn as a page element
// marked data-door="panel" (screen() reads it); the use key's own prompt is never turned into a question.
let pickS = null;
// B3b: the second things on offer (the old prototype's T and G, and a fare on foot) are in the pick too, after the
// use key's own: the verb book gives T and G other acts (the watch, the throw), and the pick is how a pad reaches them.
const isSecond = (o) => !!o.run && (o.k === 'T' || o.k === 'G' || (o.k === 'Y' && !G.tom.inCar));
const pickTargets = (list) => {
  const e = list.find((o) => o.k === 'E' && o.pick);
  const seconds = list.filter(isSecond);
  if (!seconds.length) return e ? e.pick : [];
  const firsts = e ? e.pick : list.filter((o) => o.k === 'E' && o.run).slice(0, 1);
  return [...firsts, ...seconds];
};
const pickable = (list) => {
  const t = pickTargets(list);
  return t.length > 1 || (t.length === 1 && list.some(isSecond)) ? t : null;
};
export const pickOpen = () => !!pickS;
// Does the pick fit here (several things on the use key in reach, or a second thing)? The pad's L1 reads it.
export const pickFits = () => !pickS && !G.tom.inCar && !F.on && !!pickable(buildPrompts());
function drawPick() {
  let el = document.getElementById('pick');
  if (!el) {
    el = document.createElement('div');
    el.id = 'pick';
    document.body.appendChild(el);
  }
  if (!pickS) {
    el.removeAttribute('data-door');
    el.style.display = 'none';
    el.innerHTML = '';
    return;
  }
  el.setAttribute('data-door', 'panel');
  el.style.display = '';
  // B3b: the hint names its controls from the one table; the number keys are the keyboard's alone
  const keysIn = CTL.device === 'keys';
  el.innerHTML =
    `<b data-door="title">Pick which</b>` +
    pickS.list.map((e, i) => `<div class="pi${i === pickS.cur ? ' on' : ''}">${keysIn ? `<kbd>${i + 1}</kbd>` : ''}${esc(e.t)}</div>`).join('') +
    `<div class="ph">${fillHTML('{key.menu_move}: move. {key.menu_select}: choose. {key.pick_close}: shut.')}</div>`;
}
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
onDevice(() => {
  if (pickS) drawPick();
});
export function closePick() {
  if (!pickS) return;
  pickS = null;
  drawPick();
}
function openPick() {
  const list = pickable(buildPrompts());
  if (!list) return false;
  pickS = { list, cur: 0 };
  drawPick();
  return true;
}
// a key while the pick is up; true when the pick took it
function pickKey(code) {
  if (!pickS) return false;
  const n = pickS.list.length;
  if (code === 'ArrowDown' || code === 'ArrowUp') {
    pickS.cur = (pickS.cur + (code === 'ArrowDown' ? 1 : n - 1)) % n;
    drawPick();
  } else if (/^Digit[1-9]$/.test(code)) {
    const i = +code.slice(5) - 1;
    if (i < n) givePick(i);
  } else if (code === 'KeyE' || code === 'Enter' || code === 'Space') givePick(pickS.cur);
  else if (code === 'Tab' || code === 'Backspace' || code === 'Escape' || code === 'KeyC') closePick();
  else return false;
  return true;
}
function givePick(i) {
  const e = pickS && pickS.list[i];
  closePick();
  if (!e) return;
  // the thing picked, as it stands now (he may have stepped since the pick was opened)
  const now = pickTargets(buildPrompts()).find((x) => x.t === e.t) || (buildPrompts().find((x) => x.k === 'E' && x.t === e.t && x.run));
  feel.early = null;
  lastP = 0;
  if (now && now.run) now.run();
}
// the prompts are refreshed: the pick follows what is in reach, and shuts when fewer than two things fit
function pickRefresh(list) {
  if (!pickS) return;
  const now = pickable(list);
  if (!now) return closePick();
  const was = pickS.list[pickS.cur] && pickS.list[pickS.cur].t;
  pickS.list = now;
  const i = now.findIndex((e) => e.t === was);
  pickS.cur = i >= 0 ? i : Math.min(pickS.cur, now.length - 1);
  drawPick();
}
const CARRY_WORDS = { bag: 'holdall' }; // what he calls a thing he carries, where it is not its own name
const talkPrompt = (P) => ({
  k: 'E',
  t: (P.anon ? 'Speak to ' : 'Talk to ') + tomName(P).replace(/^A /, 'a ').replace(/^The /, 'the '),
  run: () => talkTo(P),
  person: true,
});
// What the E prompt does beside a person: the written scene that is waiting with them, or else a talk.
export function talkTo(P) {
  if (P.anon) {
    bubble(
      P,
      freshLine(P.def.bark || (P.lad ? BARKS.lads : nightF() > STORY.nightVoicesAboveNight ? BARKS.night : BARKS.day), 'Aye.'),
      N_BUBBLE_ARG_2,
    );
    P.mind.look = STORY.looksAfterBarkingRealSeconds;
    return;
  }
  const pinned = P === pinnedMan(); // CS-08: in a fight only the man pinned to a wall can be talked to
  if ((P.fight && !pinned) || P.down) return;
  P.ang = Math.atan2(G.tom.x - P.x, G.tom.z - P.z);
  unlock();
  const b = beatFor(P);
  // A5: the written story scenes are staged in the prototype's rooms (dialogue boxes, its camera, its props);
  // in a room of the map's town the use key opens the free talk. The tour and the other first-hour scenes wait
  // for the step that stages them in the map's frame (open item in build/HANDOFF.json).
  if (b && !pinned && !roomExists(G.tom.space)) b();
  else startTalk(P);
}
// the test hook's press of an old prompt letter (hook.js press): the prompt of that letter, if one is on offer
export function takePrompt(k) {
  const p = buildPrompts().find((x) => x.k === k && x.run);
  if (k === 'Q' && !p) return doAct('front up'), true;
  if (k === 'C' && !p) return doAct('coat on or off'), true;
  if (!p) return false;
  useKey(k);
  return true;
}
function useKey(k, again) {
  prompts = buildPrompts();
  const p = prompts.find((x) => x.k === k && x.run);
  lastP = 0;
  if (p) {
    feel.early = null;
    p.run();
  } else if (!again) feel.early = { k, t: TOMS.earlyPressCountsRealSeconds }; // round 6 (ER-INPUT-01): a press a moment early still counts
}
// Round 6 (the gate): the cabs, lamp posts and parked cars stop a step only when it takes him deeper in, so a man
// who finds himself inside one (put back from a save made at the wheel, a car that rolled over where he stood) can
// always walk out.
const CAR_HL = RULES.game.feel.cameraAndVehicles.carLengthMetres / 2,
  CAR_HW = RULES.driving.cabHalfWidthMetres;
// PC2-2 (17 Dec): a car is a box on the ground, its own length and width, not three rings along it: the rings left gaps
// at its sides and corners where he walked into the body on his way to the door. Distance from the box's edge (negative
// inside).
function carGap(o, px, pz) {
  const sn = Math.sin(o.ang), cs = Math.cos(o.ang), dx = px - o.x, dz = pz - o.z,
    u = Math.abs(dx * sn + dz * cs) - CAR_HL, v = Math.abs(dx * cs - dz * sn) - CAR_HW;
  return u > 0 && v > 0 ? Math.hypot(u, v) : Math.max(u, v);
}
const STANDS = [drawnThingDepth, boxDepth];
function solidFor(x, z) {
  const t = G.tom;
  // A4: in a room of the map's town, the room's own walls; on its street, the map's buildings and things
  if (t.space !== 'street' && roomExists(t.space)) return blockedInRoom(t.space, x, z, TOMS.bodyRadiusMetres);
  if (t.space === 'street') {
    // B4f (Finish 7): on the Driving yard's ground (the cab's lab and the ring) he may go wherever the cab may, and
    // nowhere he may go is off the ground as it is drawn
    if (mapBlocked(x, z, TOMS.bodyRadiusMetres, !!(G.lab && (G.lab.drive || G.lab.fight))) || overEdge(x, z)) return true;
    // B2f (O11, B-224): the walls drawn round the back yards stop him as they are drawn (qr/world.js, handed over by
    // the drawing); like the cab and the posts, only a step that takes him deeper in, so he can always walk out
    const wd = drawnWallDepth(x, z, TOMS.bodyRadiusMetres);
    if (wd > 0 && wd > drawnWallDepth(t.x, t.z, TOMS.bodyRadiusMetres)) return true;
    // B4f (Finish 3): nor through anything else drawn standing there (render/standing.js: crates, bins, boards, parked
    // cars), nor the yard's box where it stands (boot.js); in the labs and on the story's own streets alike
    for (const depth of STANDS) {
      const dn = depth(x, z, TOMS.bodyRadiusMetres);
      if (dn > 0 && dn > depth(t.x, t.z, TOMS.bodyRadiusMetres)) return true;
    }
    // a step is stopped by a car only when it takes him deeper in, as before
    for (const o of carsHere()) {
      const dn = carGap(o, x, z);
      if (dn < TOMS.bodyRadiusMetres && dn < carGap(o, t.x, t.z)) return true;
    }
  }
  return false;
}
const RUN_LOOKS_MPS = LAB.settings.run_above_mps, // from this pace a hurry to a car's door is drawn as a run
  N_X_THIN = LAB.drive_yard.getin.climb.looks_every_m;
const ROUND = LAB.settings.step_round,
  LADEN_MPS = LAB.drive_yard.boot.box.carry_mps;
// B4f (Finish 3; slice 2): a small thing that stops him (a crate, a bin, a post, a car's corner) is walked round by the
// shorter way. Each hand is tried a short stride at a time, always the least off his heading that is clear, until the way
// ahead is open again; he takes that way's first step, turned to it. Only a thing is walked round: the water, the ground's
// edge, a building or a wall stops him as before, and so does a broad thing, whose way round is longer than he looks.
const thingStops = (x, z) => {
  const r = TOMS.bodyRadiusMetres;
  return thingWithin(x, z, r) || drawnThingDepth(x, z, r) > 0 || boxDepth(x, z, r) > 0 || !clearOfCars(x, z);
};
function wayRound(wx, wz, side, step) {
  const { at_most_m: most, every_m: every, turns_by_rad: by, turns_most_rad: last, clear_ahead_m: ahead } = ROUND,
    t = G.tom;
  let { x, z } = t,
    first = null,
    faces = null; // where the way leads him over its next stretch: what his body turns to
  for (let gone = 0; gone <= most; gone += every) {
    let open = !!first;
    for (let d = every; open && d <= ahead; d += every) open = !solidFor(x + wx * d, z + wz * d);
    if (open) return { gone, first, faces: faces || [x + wx * (ahead - gone) - t.x, z + wz * (ahead - gone) - t.z] };
    if (!faces && gone >= ahead) faces = [x - t.x, z - t.z];
    let went = false;
    for (let a = first ? 0 : by; a <= last && !went; a += by) {
      const sn = Math.sin(a) * side, cs = Math.cos(a), dx = wx * cs + wz * sn, dz = wz * cs - wx * sn;
      if (solidFor(x + dx * every, z + dz * every) || (!first && solidFor(x + dx * step, z + dz * step))) continue;
      first = first || [dx, dz];
      x += dx * every;
      z += dz * every;
      went = true;
    }
    if (!went) return null;
  }
  return null;
}
// He keeps to the hand he chose while there is a way on that side (from one spot the way left may be the shorter and from the
// next, a step on, the way right: he would tremble between the two), and for a moment after the thing lets him go.
function stepRound(wx, wz, step, turn, moved) {
  const t = G.tom;
  let way = !moved && feel.side ? wayRound(wx, wz, feel.side, step) : null;
  if (!moved && !way) {
    const right = wayRound(wx, wz, 1, step), left = wayRound(wx, wz, -1, step);
    way = right && (!left || right.gone <= left.gone) ? right : left;
    feel.side = way ? (way === right ? 1 : -1) : 0;
  }
  if (feel.side) feel.sideS = ROUND.keeps_hand_s;
  if (way) {
    t.x += way.first[0] * step;
    t.z += way.first[1] * step;
    feel.round = true; // the view stays where he was going (stepCamera), so his course holds past the thing
  }
  const to = way ? way.faces : [wx, wz];
  t.ang += clamp(angDiff(t.ang, Math.atan2(to[0], to[1])), -turn, turn);
}
// Could he stand here? (the same test his own steps use; the story player plans its walks by it)
export const standable = (x, z) => !solidFor(x, z);
// A wait always stops for what the town has for him (a man at the door, a message, a constable): the wait key must be
// let go and pressed again to go on waiting.
let waitBroken = false;
// What the save holds of Frank's hands and eyes (L5; 8.11.2): where the camera looks (his keys are read
// against it), the pace his feet have come up to and the way they carry him (he does not stop dead), a press
// made a moment early, and whether his wait was broken. Plain data.
export function handsState() {
  return {
    yaw: cam.yaw,
    pitch: cam.pitch,
    dist: cam.dist,
    idle: cam.idle,
    yawV: cam.yawV || 0,
    feel: { stride: feel.stride, wx: feel.wx, wz: feel.wz, sp: feel.sp, stuck: feel.stuck, early: feel.early ? { k: feel.early.k, t: feel.early.t } : null, ...(feel.side ? { side: feel.side, sideS: feel.sideS } : {}) },
    waitBroken,
  };
}
// Puts them back after a load. A save that holds none (an older one) leaves him at rest, the camera where
// the load set it. Answers whether the camera's turn was put back.
export function restoreHands(v) {
  Object.assign(feel, { stride: 0, wx: 0, wz: 0, sp: 0, stuck: 0, early: null, side: 0, sideS: 0 });
  waitBroken = false;
  if (!v || typeof v !== 'object') return false;
  const f = v.feel;
  if (f && typeof f === 'object') {
    for (const k of ['stride', 'wx', 'wz', 'sp', 'stuck', 'side', 'sideS']) if (Number.isFinite(f[k])) feel[k] = f[k];
    if (f.early && typeof f.early.k === 'string' && Number.isFinite(f.early.t)) feel.early = { k: f.early.k, t: f.early.t };
  }
  waitBroken = !!v.waitBroken;
  if (![v.yaw, v.pitch, v.dist, v.idle].every(Number.isFinite)) return false;
  cam.yaw = v.yaw;
  cam.pitch = v.pitch;
  cam.dist = v.dist;
  cam.idle = v.idle;
  cam.yawV = Number.isFinite(v.yawV) ? v.yawV : 0;
  return true;
}
export function stopWaiting() {
  waitBroken = true;
}
export function stepPlayer(dt) {
  stepCarMove(dt);
  feel.round = false;
  if (feel.side && (feel.sideS -= dt) <= 0) feel.side = 0;
  const t = G.tom;
  // keys are on or off; a stick (touch, pad) is analogue
  const kx = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0),
    ax = touch.x + pad.x;
  let mx = kx + ax,
    my = (keys.KeyW || (keys.ArrowUp && !pickS) ? 1 : 0) - (keys.KeyS || (keys.ArrowDown && !pickS) ? 1 : 0) + touch.y; // B-188: the arrows step the pick while it is up
  if (!keys.KeyZ && !keys.KeyB) waitBroken = false;
  const waiting = !!(keys.KeyZ || keys.KeyB) && !waitBroken && !t.inCar && !F.on && Math.abs(mx) + Math.abs(my + pad.y) < N_WAITING;
  ui.wait = waiting;
  G.fast = waiting ? TOMS.waitingTimeRunsTimes : 1;
  // round 6: the pad's right stick looks about, as the mouse does
  if (pad.cx || pad.cy) {
    cam.recentre = false;
    cam.yaw += pad.cx * PADS.lookRadiansPerSecond * dt;
    cam.pitch = clamp(
      cam.pitch + pad.cy * PADS.pitchRadiansPerSecond * dt * (G.settings.invertY ? -1 : 1),
      PADS.pitchAtLeastRadians,
      PADS.pitchAtMostRadians,
    );
    cam.idle = 0;
  }
  if (t.inCar) {
    // round 6: steering from keys (kx) is eased in the cab; a stick is used as it is. The pad's triggers drive.
    // PC2-2 (his brief of 17 Dec): R2 and L2 are pedals, as in GTA: half a press is about half the throttle or the
    // brake. A key held with them keeps the keys' own ramps. B2f: a get-out press brakes the cab first (carLeaving).
    const padPedals = (pad.gas > 0 || pad.brake > 0) && !keys.KeyW && !keys.KeyS && !keys.ArrowUp && !keys.ArrowDown;
    stepCar(
      dt,
      carLeaving() || {
        kx,
        x: clamp(ax, -1, 1),
        y: clamp(my + pad.gas - pad.brake, -1, 1),
        hb: !!keys.Space || pad.hb,
        analogPedals: padPedals,
      },
    );
    t.run = false;
    feel.stride = 0;
    feel.stuck = 0;
  } else {
    stepCar(dt, { x: 0, y: 0 });
    my += pad.y;
    const l = Math.hypot(mx, my),
      busy = boxBusy() || !!carMove || forcingDoor(), // B4f: his feet are at the box while he lifts it or sets it down, or on their way into a car
      pressing = l > N_L && !busy && !F.hold && F.st !== 'down' && F.st !== 'rise', // B4 (CS-08): his feet stay while he holds a man, or is on the ground
      fighting = F.on && F.rung >= LAD.strikeRung,
      padMag = Math.hypot(pad.x, pad.y),
      shiftRuns = heldAct('key.run by the keys', !!(keys.ShiftLeft || keys.ShiftRight), !!G.settings.holdAsTap), // held, or a press to start and one to stop (Settings: Holds as taps)
      lightTouch = !keys.KeyZ && padMag > 0 && padMag < PADS.lightTouchBelow,
      // PC2-2: the stick alone walks him faster the further it is pushed, from the slow walk at a light touch up to the
      // full walk at the rim, with no step down on the way (a quarter push walks him slowly; it used to leave him standing)
      padOnly = padMag > 0 && !kx && !keys.KeyW && !keys.KeyS && !keys.ArrowUp && !keys.ArrowDown && !touch.x && !touch.y,
      padWalkMps = SLOW_WALK_MPS + (WALK_MPS - SLOW_WALK_MPS) * clamp((padMag - PADS.lightTouchBelow) / (1 - PADS.lightTouchBelow), 0, 1);
    // B4 (key.fight_back_off): held back that long in blows, with no blow of his own, he walks away from it
    if (fighting && !F.hold && F.st === 'idle' && (keys.KeyS || keys.ArrowDown || pad.y < -PADS_BACK)) {
      if ((backHeld += dt) >= BACK_OFF_S) {
        backHeld = 0;
        backDown();
      }
    } else backHeld = 0;
    let sp = 0,
      wx = feel.wx,
      wz = feel.wz;
    const ang0 = t.ang;
    if (pressing && !(F.on && F.rung < LAD.strikeRung && F.rung > 0 && false)) {
      mx /= l;
      my /= l;
      const fx = Math.sin(cam.yaw),
        fz = Math.cos(cam.yaw),
        rx = Math.cos(cam.yaw),
        rz = -Math.sin(cam.yaw); // A4: map frame, his right hand
      wx = fx * my + rx * mx;
      wz = fz * my + rz * mx;
      const run =
        (shiftRuns || touch.run || pad.run) &&
        !fighting &&
        t.hurt < TOMS.cannotRunAboveHurt &&
        !cannotRun(t) && // CS-31: a leg out of use does not run
        !t.carry;
      sp =
        (fighting
          ? TOMS.fightingMetresPerSecond
          : run
            ? (t.carry ? HOLDALL_RUN_MPS : RUN_MPS) * (G.hooks.limp ? G.hooks.limp() : 1)
            : lightTouch
              ? SLOW_WALK_MPS
              : padOnly
                ? padWalkMps
                : WALK_MPS) *
        (1 - t.hurt * TOMS.hurtSlowsByShare) *
        (lightTouch || (padOnly && !run && !fighting) ? 1 : Math.min(1, l)) *
        (F.st === 'block' ? TOMS.blockingSlowsToShare : 1);
      t.run = run;
      // the one-shot: he no longer reverses his way in one frame while his body takes its time to turn
      if (!fighting) {
        const off = Math.abs(angDiff(t.ang, Math.atan2(wx, wz)));
        if (off > FEELT.turnSlowsAboveRadians) sp *= clamp(1 - (off - FEELT.turnSlowsAboveRadians) / (Math.PI - FEELT.turnSlowsAboveRadians), FEELT.turnSlowestShare, 1);
        if (bothHands()) sp = Math.min(sp, LADEN_MPS); // B4f: a box in both his arms
        if (keys.KeyZ || lightTouch) sp = Math.min(sp, SLOW_WALK_MPS); // Z held or a light stick touch: walking slowly (1.1.1, G4)
        t.slow = !!(keys.KeyZ || lightTouch);
      }
      if (!fighting)
        t.ang += clamp(
          angDiff(t.ang, Math.atan2(wx, wz)),
          -TOMS.turnsRadiansPerSecond * dt,
          TOMS.turnsRadiansPerSecond * dt,
        );
      t.puff = clamp(
        (t.puff || 0) + (run ? dt * TOMS.puffGainedPerSecondRunning : -dt * TOMS.puffLostPerSecondWalking),
        0,
        1,
      );
      t.still = 0;
      feel.wx = wx;
      feel.wz = wz;
      feel.sp = sp;
      // round 6 (ER-INPUT-01): movement on keys is eased. He comes up to his pace over a few steps of the clock
      // and does not stop dead. In a fight the feet stay sharp.
      feel.stride = fighting ? 1 : Math.min(1, feel.stride + dt / TOMS.reachesPaceInRealSeconds);
    } else {
      t.run = false;
      t.still += dt;
      t.puff = Math.max(0, (t.puff || 0) - dt * TOMS.puffLostPerSecondStill);
      feel.stride = fighting || F.on ? 0 : Math.max(0, feel.stride - dt / TOMS.stopsInRealSeconds);
    }
    if (busy) feel.stride = 0;
    const go = (pressing ? sp : feel.sp) * feel.stride;
    if (go > 0) {
      const x0 = t.x,
        z0 = t.z,
        nx = t.x + wx * go * dt,
        nz = t.z + wz * go * dt;
      if (!solidFor(nx, t.z)) t.x = nx;
      if (!solidFor(t.x, nz)) t.z = nz;
      // B4f (Finish 3): held up by a thing (a crate, a bin, a lamp post), he walks round it, his body turning gently to the
      // way he goes in place of this step's turn to his heading (or it flicks to and fro where he slides along its edge)
      const moved = hyp(t.x, t.z, x0, z0);
      if (pressing && !fighting && t.space === 'street' && moved < go * dt - N_ABS_1EM3 * dt && thingStops(x0 + wx * go * dt, z0 + wz * go * dt)) {
        t.ang = ang0;
        stepRound(wx, wz, go * dt, TOMS.turnsRadiansPerSecond * ROUND.turning_share * dt, moved >= go * dt * ROUND.below_share);
      }
      // round 6 (ER-CORE-01): never stuck. Pushing a way for a second without moving, while standing inside
      // something solid, puts him on the nearest clear ground.
      if (pressing && hyp(t.x, t.z, x0, z0) < TOMS.stuckIfSlowerThanMetresPerSecond * dt) {
        feel.stuck += dt;
        if (feel.stuck > TOMS.stuckAfterRealSeconds && solidFor(t.x, t.z)) {
          // A4: on the map's town, the nearest ground he can stand on (the same spiral the prototype used)
          let best = null;
          for (let r = N_R_0P1; r <= TOMS.clearGroundSearchMetres && !best; r += TOMS.clearGroundStepMetres)
            for (let k = 0; k < N_K_12 && !best; k++) {
              const a = (k * Math.PI) / N_A_6,
                x = t.x + Math.sin(a) * r,
                z = t.z + Math.cos(a) * r;
              if (!solidFor(x, z)) best = [x, z];
            }
          if (best) {
            t.x = best[0];
            t.z = best[1];
            sub(AT_ONCE.jam.foot, '', 'over');
          }
          feel.stuck = 0;
        }
      } else feel.stuck = 0;
    } else feel.stuck = 0;
    t.v = carMove ? carMove.pace || 0 : pressing ? sp : go;
    if (carMove) t.run = t.v > RUN_LOOKS_MPS;
    // do not stand inside people
    for (const P of G.named.concat(G.crowd)) {
      if (P.gone || P.space !== t.space || P.down || P.inCar) continue;
      const d = hyp(P.x, P.z, t.x, t.z);
      if (d < TOMS.pushedApartWithinMetres && d > N_D) {
        const px = t.x + ((t.x - P.x) / d) * (TOMS.pushedApartWithinMetres - d),
          pz = t.z + ((t.z - P.z) / d) * (TOMS.pushedApartWithinMetres - d);
        // round 6: nobody shoulders him into a lamp post or a parked car
        // the one-shot: nor into the band beside a wall or a door jamb where he could not then take a step (the wall
        // that held him in Mickey's): he is moved only onto ground he can stand on
        if (!solidFor(px, pz)) {
          t.x = px;
          t.z = pz;
        }
      }
    }
    // never stuck: found standing inside something solid (put there by a talk, a load or a shove), he is eased at once
    // onto the nearest ground he can stand on
    if (!carMove && solidFor(t.x, t.z)) {
      let best = null;
      for (let r = N_R_0P1; r <= N_R_1P5 && !best; r += N_R_0P1)
        for (let k = 0; k < N_K_12 && !best; k++) {
          const a = (k * Math.PI) / N_A_6,
            x = t.x + Math.sin(a) * r,
            z = t.z + Math.cos(a) * r;
          if (!solidFor(x, z)) best = [x, z];
        }
      if (best) {
        const d = hyp(best[0], best[1], t.x, t.z),
          step = Math.min(d, N_DT_3 * dt);
        t.x += ((best[0] - t.x) / d) * step;
        t.z += ((best[1] - t.z) / d) * step;
      }
    }
  }
  t.y = t.space === 'street' ? groundAt(t.x, t.z) : roomExists(t.space) ? 0 : groundY(t.x, t.z);
  // round 6 (ER-INPUT-01): a press made a moment before the thing came into reach is taken when it does
  if (feel.early) {
    feel.early.t -= dt;
    if (feel.early.t <= 0 || ui.modal || G.paused) feel.early = null;
    else if (feel.early.k === 'F') carKey(true);
    else useKey(feel.early.k, true);
  }
  lastP -= dt;
  if (showsPrompts !== G.settings.prompts) lastP = 0; // Settings' "Show control prompts", at once
  if (lastP <= 0) {
    showsPrompts = G.settings.prompts;
    lastP = N_LAST_P;
    prompts = buildPrompts(); // in a fight only what it offers there: the talk with a man pinned to a wall (CS-08)
    setPrompts(prompts);
    pickRefresh(prompts);
  }
}
// ---------- camera ----------
const solidCam = (x, z) => {
  for (const b of BLD) if (b.st > 1 && inRect(x, z, b, N_IN_RECT_ARG_3_0P35)) return true;
  for (const w of WALLS) if (inRect(x, z, w, N_IN_RECT_ARG_3_0P3)) return true;
  return false;
};
// Is the camera, where it stands now, inside something solid (a building, a wall, a post, a shelter's side, a vehicle)?
// The picture would show the inside of it. Read by the tests on every sampled frame.
export function cameraInside() {
  const p = camera.position;
  if (G.tom.space !== 'street') return false;
  for (const b of BLD) if (b.st > 1 && inRect(p.x, p.z, b, 0) && p.y < N_Y) return 'building';
  for (const w of WALLS) if (inRect(p.x, p.z, w, 0)) return 'wall';
  if (thinThingAt(p.x, p.z, p.y)) return 'post or shelter';
  if (vehicleAt(p.x, p.z, p.y)) return 'vehicle';
  return false;
}
export function snapCam() {
  cam.snap = true;
  cam.cuts = (cam.cuts || 0) + 1; // PC2-2: a deliberate cut (a door to another room, a reset), counted for the tester
}
const FEELT = RULES.game.feel; // the camera and turn faults measured on 20 Nov, mended (game/tune/feel.js)
const VIEW = { swing: fightNum('fight.view_swing_radians'), within: fightNum('fight.view_within_m'), eases: fightNum('fight.view_eases_per_s'), between: fightNum('fight.view_looks_between_share'), closeIn: fightNum('fight.close_in_m'), closeInEases: fightNum('fight.close_in_eases_per_s') };
export function stepCamera(dt) {
  const t = G.tom,
    room = t.space !== 'street' ? ROOMS[t.space] : null,
    mapRoom = t.space !== 'street' && roomExists(t.space) ? t.space : null;
  cam.idle += dt;
  if (cam.recentre) {
    // PC2 fix 10: the re-centre's swing, a quick ease onto his heading (it follows him if he turns meanwhile)
    const e = angDiff(cam.yaw, t.ang);
    if (Math.abs(e) <= N_RECENTRE_DONE || t.inCar) {
      if (!t.inCar) cam.yaw = t.ang;
      cam.recentre = false;
    } else cam.yaw += Math.sign(e) * Math.min(Math.abs(e) * Math.min(1, dt * N_RECENTRE_PER_SECOND), dt * N_RECENTRE_MOST);
    cam.idle = 0;
  }
  if (t.inCar && (keys.KeyC || keys.KeyB || pad.rear)) {
    cam.yaw = drivenCar().ang + Math.PI; // the one-shot: B held at the wheel looks back through the rear window (A24)
    cam.idle = 0;
  } else if (t.inCar) {
    // the study's sprung arm: it swings to sit behind the car, a little late in a turn, never bolted to it
    if (cam.idle > N_IDLE_1P2) {
      const dc = drivenCar(), // the car he drives (B3: the cab or a parked car he took)
        w = FEELT.cabArmSwingPerSecond * (N_CAB_ARM_SWING_PER_SECOND + N_CLAMP * clamp(Math.abs(dc.v) / FEELT.cabArmSwingFullAtMetresPerSecond, 0, 1)),
        err = angDiff(cam.yaw, dc.ang),
        h = Math.min(dt, N_MIN_ARG_1);
      cam.yawV = (cam.yawV || 0) + (w * w * err - 2 * w * (cam.yawV || 0)) * h;
      cam.yaw += cam.yawV * h;
    } else cam.yawV = 0;
  } else if (!room && cam.idle > N_IDLE_1P6 && t.v > N_V && !F.on && !feel.round)
    // PC2-2 (18 Dec): in the map's rooms too the camera comes round behind him as he walks (it stayed put indoors,
    // so holding left only turned him to the camera's left and the Tight rooms drill's turn could never be done)
    cam.yaw +=
      clamp(angDiff(cam.yaw, t.ang), -N_DT_0P7 * dt, N_DT_0P7 * dt) * (Math.abs(angDiff(cam.yaw, t.ang)) > N_ABS_2P4 ? 0 : 1);
  feel.round = false; // for this step's view alone: nothing of it is left for a save to hold
  if (F.on && F.T && !room && cam.idle > N_IDLE_0P8) {
    const a = Math.atan2(F.T.x - t.x, F.T.z - t.z);
    cam.yaw += clamp(angDiff(cam.yaw, a), -N_DT_1P2 * dt, N_DT_1P2 * dt); // the keys walk him straight at the man
  }
  // B4 (1.3.2; B-260): a man who is to be read stands beside Frank in the picture, never behind his back: the view alone
  // comes round the two of them and looks between them; the yaw the keys walk by is left as it is
  {
    const M = !room && !mapRoom && !t.inCar ? facedMan() : null,
      dx = M ? M.x - t.x : 0,
      dz = M ? M.z - t.z : 0,
      reads = !!M && Math.hypot(dx, dz) < VIEW.within && Math.abs(angDiff(cam.yaw, Math.atan2(dx, dz))) < 1,
      e = cam.snap ? 1 : 1 - Math.exp(-dt * VIEW.eases);
    cam.swing = (cam.swing || 0) + ((reads ? VIEW.swing : 0) - (cam.swing || 0)) * e;
    cam.lookX = (cam.lookX || 0) + ((reads ? dx * VIEW.between : 0) - (cam.lookX || 0)) * e;
    cam.lookZ = (cam.lookZ || 0) + ((reads ? dz * VIEW.between : 0) - (cam.lookZ || 0)) * e;
  }
  if (room) {
    cam.yaw = Math.PI + clamp(angDiff(Math.PI, cam.yaw), -N_CLAMP_ARG_1_0P7, N_CLAMP_ARG_2_0P7);
    cam.pitch = clamp(cam.pitch, N_CLAMP_ARG_1_0P42, N_CLAMP_ARG_2_1P0);
  }
  if (mapRoom) cam.pitch = clamp(cam.pitch, N_CLAMP_ARG_1_0P42, N_CLAMP_ARG_2_1P0);
  // B2f (B-219): on foot in the street the camera looks at him where he is drawn: on the drawn ground under him (the
  // drawing's own rule, render/sync.js streetFootY), where the map's made surface reads 0 off the ways (the Driving
  // yard's bank stands up to 2.9 m over it, and the camera looked at a point inside the land)
  const drawnFoot = !t.inCar && t.space === 'street' ? drawnGroundAt(t.x, t.z, Infinity) : null;
  const tx = t.x,
    tz = t.z,
    ty = (t.inCar ? N_TY_1P35 : N_TY_1P5) + (drawnFoot !== null ? drawnFoot : t.y || 0);
  // the one-shot: the cab's camera sits in its band (5 to 6.5 m back, 1.6 to 2.0 m up) and the fight's in its own (3.5 to 5.0 m)
  const cabPitch = Math.asin(clamp((FEELT.cabCameraUpMetres - FEELT.cabCameraTargetHeightMetres) / FEELT.cabCameraBackMetres, 0, 1));
  const fightCam = F.on && F.rung >= LAD.strikeRung && !room && !mapRoom;
  // B4 (1.3.1): on a contact the camera comes in a little for about 0.8 s, on foot outdoors
  cam.near = (cam.near || 0) + ((F.closeIn > 0 && !t.inCar && !room && !mapRoom ? VIEW.closeIn : 0) - (cam.near || 0)) * (1 - Math.exp(-dt * VIEW.closeInEases));
  const dist = t.inCar ? FEELT.cabCameraBackMetres / Math.cos(cabPitch) : room || mapRoom ? Math.max(cam.dist, N_MAX_ARG_1_5P2) : (fightCam ? Math.min(cam.dist, FEELT.fightCameraMetres) : cam.dist) - cam.near,
    pitch = t.inCar ? cabPitch : cam.pitch;
  // the view at the wheel: 60 to 65 degrees across at rest, widening to 64 to 70 at 30 mph; on foot the street lens
  {
    const across = FEELT.cabViewAcrossAtRestDegrees + (FEELT.cabViewAcrossAt30MphDegrees - FEELT.cabViewAcrossAtRestDegrees) * clamp(Math.abs(drivenCar().v) / FEELT.cabViewWidensUpToMetresPerSecond, 0, 1);
    const want = t.inCar ? (Math.atan(Math.tan((across * Math.PI) / N_TAN_ARG_0) / (camera.aspect || 1)) * N_ATAN) / Math.PI : FEELT.onFootViewUpDownDegrees;
    const now = camera.fov + (want - camera.fov) * (cam.snap ? 1 : clamp(dt * (t.inCar ? FEELT.cabViewEasesPerSecond : FEELT.viewEasesPerSecond), 0, 1));
    if (Math.abs(now - camera.fov) > N_ABS_1EM3 && !window.LEDGER_CAM) {
      camera.fov = now;
      camera.updateProjectionMatrix();
    }
  }
  if (room) {
    // Round 6 (ER-CAM-01): indoors the camera never goes behind a side wall or a partition. Only the part of its
    // arm that is lower than the walls can be hidden by one; if that part crosses a wall, the camera swings back
    // toward straight behind him until it is clear.
    const low = Math.min(
      Math.cos(pitch) * dist,
      (TOMS.roomWallHeightMetres - TOMS.lookTargetHeightMetres) / Math.tan(pitch),
    );
    let a = angDiff(Math.PI, cam.yaw);
    const hidden = () =>
      roomSightBlocked(
        room,
        tx,
        tz,
        tx + Math.sin(a) * low,
        tz + Math.cos(a) * low,
        TOMS.roomCameraKeepsOffWallsMetres,
      );
    while (a !== 0 && hidden())
      a = Math.abs(a) <= TOMS.roomCameraYawStepRadians ? 0 : a - Math.sign(a) * TOMS.roomCameraYawStepRadians;
    cam.yaw = Math.PI + a;
  }
  const fx = Math.sin(cam.yaw + cam.swing),
    fz = Math.cos(cam.yaw + cam.swing),
    cp = Math.cos(pitch),
    spn = Math.sin(pitch);
  let d = dist;
  if (!room && !mapRoom) {
    // A4: on the map's town the arm keeps clear of the buildings' outlines and the tall street things (1.1.2)
    for (let s = N_S_0P6; s <= dist; s += N_S_0P35) {
      if (cameraBlocked(tx - fx * cp * s, tz - fz * cp * s, CAMERA_CLEAR_M)) {
        d = Math.max(N_MAX_ARG_0_0P9, s - N_S_0P45);
        break;
      }
    }
  } else if (mapRoom) {
    // indoors the arm stays inside the room's own walls (ER-CAM-01)
    const out = roomOutline(mapRoom);
    if (out) {
      for (let s = N_S_0P35; s <= dist; s += N_S_0P35) {
        if (polyDist(tx - fx * cp * s, tz - fz * cp * s, out) > -TOMS.roomCameraKeepsOffWallsMetres) {
          d = Math.max(N_MAX_ARG_0_0P9, s - N_S_0P45);
          break;
        }
      }
    }
  }
  // PC2-2: indoors, pulled in close, over his shoulder and looking past him into the room (feel.js roomSqueeze*)
  let ox = 0,
    oz = 0,
    ax = 0,
    az = 0,
    roof = Infinity;
  let shoulder = false;
  if ((mapRoom || !room) && !t.inCar && !F.on) {
    // indoors in a map room, or in the street with his back to a wall, a yard wall or a post
    const tight = clamp((dist - d) / Math.max(1, dist), 0, 1),
      out = mapRoom ? roomOutline(mapRoom) : null,
      rr = mapRoom ? ROOM.get(mapRoom) : null,
      // indoors a shoulder is clear when it is no nearer a wall than the arm's own end already is (at a door the
      // shortest arm ends close to the wall behind him, and then no shoulder was ever clear)
      base = mapRoom && out ? Math.max(-TOMS.roomCameraKeepsOffWallsMetres, polyDist(tx - fx * cp * d, tz - fz * cp * d, out)) + FEELT.shoulderWallSlackMetres : 0,
      clear = (x, z) => (mapRoom ? !!out && polyDist(x, z, out) <= base : !cameraBlocked(x, z, CAMERA_CLEAR_M));
    // the shoulder it went over is kept while it stays clear (no flipping side to side), and the camera eases
    // across to it and back
    let want = 0;
    if (tight > 0)
      for (const sd of cam.side === -1 ? [-1, 1] : [1, -1]) {
        const w = FEELT.roomSqueezeSideMetres * tight;
        if (clear(tx - fx * cp * d + fz * sd * w, tz - fz * cp * d - fx * sd * w)) {
          want = sd * w;
          cam.side = sd;
          break;
        }
      }
    cam.ots = (cam.ots || 0) + (want - (cam.ots || 0)) * (cam.snap ? 1 : 1 - Math.exp(-dt * FEELT.shoulderEasesPerSecond));
    if (Math.abs(cam.ots) > FEELT.shoulderShowsAboveMetres) {
      ox = fz * cam.ots;
      oz = -fx * cam.ots;
      shoulder = true;
    }
    ax = fx * FEELT.roomSqueezeAheadMetres * tight + ox / 2;
    az = fz * FEELT.roomSqueezeAheadMetres * tight + oz / 2;
    if (rr && rr.height_m) roof = (t.y || 0) + rr.height_m - FEELT.roomCeilingClearMetres;
  }
  // the shoulder offset never puts the camera inside a post or a wall (the arm was tested on the centre line)
  if (shoulder && !mapRoom && cameraBlocked(tx - fx * cp * d + ox, tz - fz * cp * d + oz, 0)) {
    ax -= ox / 2;
    az -= oz / 2;
    ox = oz = 0;
    shoulder = false;
  }
  let px = tx - fx * cp * d + ox,
    pz = tz - fz * cp * d + oz,
    // the one-shot: pulled in close by a wall, a post or a shelter, the camera rises and looks down, so his feet stay in frame
    // PC2-2: over his shoulder the camera rises only a little (straight down on his head it showed only his hair)
    squeeze = !room && !mapRoom && !t.inCar ? clamp((dist - d) / Math.max(1, dist), 0, 1) * (shoulder ? FEELT.shoulderKeepsOfRiseShare : 1) : 0,
    // B2f (B-219): and never lower than that same clearance over the drawn ground under the camera itself (a face up
    // to the height he looks from counts as ground there; one higher is a roof or an overhang, for the arm to meet)
    camGround = drawnFoot !== null ? drawnGroundAt(px, pz, ty) : null;
  let py = Math.min(
    roof,
    shoulder ? ty + FEELT.shoulderAboveLookMetres : Infinity,
    Math.max(N_MAX_ARG_0_0P5 + (camGround !== null ? Math.max(0, camGround) : 0), ty + spn * d + (d < 2 ? N_MAX_ARG_1_0P25 : 0)) + squeeze * FEELT.squeezedCameraRisesMetres,
  );
  // PC2-2 (17 Dec): with his back right against a shop front even the shortest arm ends inside it; the camera then
  // makes for the clear place over him (below) and eases there, instead of easing into the wall and being thrown
  // out of it every few steps (the tester: 2.4 m camera jumps outside Laverack's and Regent House)
  // B3f (B-228; its Finish: "the camera with his back to a building at its door not looking down onto the road"):
  // with his back right against a front (the arm at its shortest and no shoulder clear of it by the arm's margin) the
  // camera comes in over a shoulder at the height it looks from, as far behind him as is clear (at the nearest, beside
  // him), and looks past him along his way; it no longer rises over him and looks down onto the road (53 to 74 degrees
  // at Mickey's door). Only when neither shoulder is clear does it make for the clear place over him, as before.
  const backToFront = !room && !mapRoom && !t.inCar && !F.on && !shoulder && d < dist && d <= N_MAX_ARG_0_0P9;
  if (backToFront || (!room && !mapRoom && !t.inCar && cameraBlocked(px, pz, 0))) {
    let wall = null;
    for (const sd of cam.side === -1 ? [-1, 1] : [1, -1]) {
      for (let s = d; s >= 0 && !wall; s -= N_S_0P35) {
        const wx = tx - fx * cp * s + fz * sd * FEELT.roomSqueezeSideMetres,
          wz = tz - fz * cp * s - fx * sd * FEELT.roomSqueezeSideMetres;
        if (!cameraBlocked(wx, wz, 0)) wall = [wx, wz, sd];
      }
      if (wall) break;
    }
    if (wall) {
      [px, pz, cam.side] = wall;
      py = Math.min(py, ty + FEELT.shoulderAboveLookMetres);
      squeeze *= FEELT.shoulderKeepsOfRiseShare;
      ax = fx * FEELT.roomSqueezeAheadMetres;
      az = fz * FEELT.roomSqueezeAheadMetres;
    } else if (cameraBlocked(px, pz, 0)) {
      const ups = [
        [tx - fx * cp * N_TX, tz - fz * cp * N_TZ, ty + N_TY_2P6],
        [tx - fx * N_FX, tz - fz * N_FZ, ty + N_TY_3P4],
      ];
      const clearUp = ups.find(([x, z]) => !cameraBlocked(x, z, 0)) || ups[1];
      [px, pz, py] = clearUp;
    }
  }
  ax += cam.lookX;
  az += cam.lookZ;
  const k = cam.snap ? 1 : 1 - Math.exp(-dt * N_EXP_ARG_0);
  cam.snap = false;
  cam.px += (px - cam.px) * k;
  cam.py += (py - cam.py) * k;
  cam.pz += (pz - cam.pz) * k;
  cam.tx += (tx + ax - cam.tx) * k;
  cam.ty += (ty - squeeze * FEELT.squeezedCameraLooksDownMetres - cam.ty) * k;
  cam.tz += (tz + az - cam.tz) * k;
  cam.shake = Math.max(0, cam.shake - dt * 2);
  // map frame to the drawn world (A4): world x = map x, world y = up, world z = minus map y; the camera rides in
  // the scene, which carries the prototype's town 3,000 m away, so its scene-local z is 3,000 minus the map's y
  const camZ = (z) => -z - OLD.z;
  camera.position.set(
    cam.px + (Math.random() - N_RANDOM) * cam.shake * N_PX,
    cam.py + (Math.random() - N_RANDOM) * cam.shake * N_PY_0P3,
    camZ(cam.pz),
  );
  // the one-shot: the easing never leaves it inside something that has come up behind (a following car, a post passed
  // on a bend): it goes at once to the clear place the arm found
  const insideNow = () => (mapRoom ? false : cameraBlocked(cam.px, cam.pz, 0));
  if (!room && !mapRoom && !t.inCar && insideNow()) {
    // B2f (O10, B-222): on foot, an ease that cut across a building's corner (the swing round him at Mickey's door
    // after a Reset) is first drawn in toward him along its own line, the arm's own sample step at a time, to the
    // first clear place, so it slides along the wall; the cut to the arm's end below moved it 4.2 m in one step
    const ox = cam.px - tx,
      oz = cam.pz - tz,
      len = Math.hypot(ox, oz);
    for (let s = len - N_S_0P35; s >= N_MAX_ARG_0_0P9; s -= N_S_0P35) {
      if (!cameraBlocked(tx + (ox * s) / len, tz + (oz * s) / len, 0)) {
        cam.px = tx + (ox * s) / len;
        cam.pz = tz + (oz * s) / len;
        camera.position.set(cam.px, cam.py, camZ(cam.pz));
        break;
      }
    }
  }
  if (!room && !mapRoom && insideNow()) {
    cam.px = px;
    cam.py = py;
    cam.pz = pz;
    camera.position.set(px, py, camZ(pz));
    if (insideNow()) {
      // still inside (the thing overlaps the cab's own tail): right up over the roof
      cam.px = tx - fx * cp * N_TX;
      cam.pz = tz - fz * cp * N_TZ;
      cam.py = ty + N_TY_2P6;
      camera.position.set(cam.px, cam.py, camZ(cam.pz));
      if (insideNow()) {
        // his back is to a wall: straight over his head, looking down, until he steps away from it
        cam.px = tx - fx * N_FX;
        cam.pz = tz - fz * N_FZ;
        cam.py = ty + N_TY_3P4;
        camera.position.set(cam.px, cam.py, camZ(cam.pz));
      }
    }
  }
  camera.lookAt(cam.tx, cam.ty + N_TY_0P15, camZ(cam.tz));
}
export function titleCamera(t) {
  const z = N_Z_46 - ((t * N_T_0P55) % N_Z_70);
  camera.position.set(-N_SET_ARG_0 + Math.sin(t * N_T_0P07) * N_SIN_1P6, N_SET_ARG_1 + Math.sin(t * N_T_0P05) * N_SIN_0P4, z);
  camera.lookAt(N_LOOK_AT_ARG_0 + Math.sin(t * N_T_0P04) * N_SIN_3, N_LOOK_AT_ARG_1, z - N_Z_24);
}
// ---------- touch ----------
function initTouch(cv) {
  const stick = document.getElementById('stick'),
    nub = stick.firstElementChild,
    tb = document.getElementById('tb');
  let sid = null,
    lid = null,
    lx = 0,
    ly = 0;
  const btns = [
    ['E', 'Use', () => useKey('E')],
    ['T', 'Do', () => useKey('T')],
    ['F', 'Cab', carKey],
    [
      'Q',
      'Front',
      () => {
        const P = target();
        if (P && !roomExists(G.tom.space)) frontUp(P); // B-086: no fronting up in a map room
      },
    ],
    [
      'R',
      'Up',
      () => {
        if (F.on) climb();
      },
    ],
    ['X', 'Off', backDown],
    ['J', 'Hit', () => fightInput('light')],
    ['K', 'Block', () => fightBlock(F.st !== 'block')],
    ['C', 'Coat', coat],
    ['Y', 'Fare', fareAccept],
    ['L', 'Ledger', () => ui.hooks.ledger && ui.hooks.ledger()],
    [
      'Run',
      'Run',
      () => {
        touch.run = !touch.run;
      },
    ],
    [
      'Z',
      'Wait',
      () => {
        keys.KeyZ = !keys.KeyZ;
      },
    ],
    ['G', 'Take', () => useKey('G')],
    ['P', 'Menu', () => ui.hooks.pause && ui.hooks.pause()],
  ];
  tb.innerHTML = btns.map((b, i) => `<button data-i="${i}">${b[1]}</button>`).join('');
  tb.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('button');
    if (b) {
      e.preventDefault();
      if (ui.modal === 'dialog') uiKey('KeyE');
      else btns[+b.dataset.i][2]();
    }
  });
  stick.addEventListener('pointerdown', (e) => {
    sid = e.pointerId;
    stick.setPointerCapture(sid);
  });
  stick.addEventListener('pointermove', (e) => {
    if (e.pointerId !== sid) return;
    const r = stick.getBoundingClientRect(),
      dx = (e.clientX - r.left - N_DX_60) / N_DX_50,
      dy = (e.clientY - r.top - N_DY_60) / N_DY_50,
      l = Math.max(1, Math.hypot(dx, dy));
    touch.x = dx / l;
    touch.y = -dy / l;
    nub.style.transform = `translate(${touch.x * N_X}px,${-touch.y * N_TRANSFORM}px)`;
  });
  const up = (e) => {
    if (e.pointerId === sid) {
      sid = null;
      touch.x = touch.y = 0;
      nub.style.transform = '';
    }
  };
  stick.addEventListener('pointerup', up);
  stick.addEventListener('pointercancel', up);
  cv.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'touch') return;
    if (!G.settings.touch) {
      G.settings.touch = true;
      show('touch', G.story.phase === 'play');
    }
    lid = e.pointerId;
    lx = e.clientX;
    ly = e.clientY;
  });
  cv.addEventListener('pointermove', (e) => {
    if (e.pointerId !== lid || ui.modal) return;
    cam.yaw += (e.clientX - lx) * N_YAW_0P006;
    cam.pitch = clamp(cam.pitch + (e.clientY - ly) * N_PITCH_0P004, -N_CLAMP_ARG_1_0P1, N_CLAMP_ARG_2_1P1);
    lx = e.clientX;
    ly = e.clientY;
    cam.idle = 0;
  });
  cv.addEventListener('pointerup', (e) => {
    if (e.pointerId === lid) lid = null;
  });
}
