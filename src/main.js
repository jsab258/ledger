// Builds: 8.11.2 8.11.1 TP-01 TP-05 TP-06.1 TP-06.2 9.13.3 D35 7.8 6.4 AX-09 (the shell: the fixed step and its stopwatch, TP-01's trace of
// spikes by the part of the step that took the time, TP-06.1's frame log read by the frame loop, FAULTS on screen;
// TP-02.4 for A2: the readers that only show a system's event, kept out of src/game/; for A6: D35's short opening on
// later new games, 7.8's autosave after each deed, consequence and job step, and 6.4's save and load acts).
// LEDGER: a week on Quay Street. Boot, the frame loop, menus.
import { installHook } from './hook.js';
import { makeDoor, installClock, playersSeed } from './door.js';
import { createBank, createJobQueue, createTickLog, worldStepsFor, budgetRows } from './game/step.js';
import { STEP_SECONDS, TICKS_PER_GAME_MINUTE, clock, tickOfMinute, chance, hasClock, restoreClock, seedNow } from './game/time.js';
import { unpackPeople } from './people_save.js';
import { num } from './game/data.js';
import { spineFaults } from './game/spine.js';
import { townStopwatch, townSpentMs, townReady } from './game/town.js';
import { R, esc } from './util.js';
import { showFaults } from './ui.js';
import { gameStep, gameLoaded, gameHook, gameKey } from './game/index.js';
import { passStopwatch, slowestPass, everyStepPassTimed, on, tell } from './game/core.js';
import { soundShown } from './game/feel.js';
import { syncOpen } from './ledger.js';
import { visitStart, visitEnd, notedShown, activeAsk, askTick, measures } from './measures.js';
import { THREE } from './render/core.js';
import { initRenderer, frame, resize, setQuality, setInside, fx, benchmark, gfx, holdScale } from './render/effects.js';
import { lookStep, lookSwitch, lookClock, lookStepDue, lookMeasureFrame, lookCut } from './render/look.js';
import { loadWorldFaces } from './render/faces.js';
import { buildTown } from './render/town.js';
import { buildMapTown, mapTown } from './render/maptown.js';
import { surfacesWithout } from './render/grime.js';
import { carList } from './render/towncars.js';
import { OLD } from './render/core.js';
import { buildRooms, rooms } from './render/rooms.js';
import { G, resetState, day, hour, setPaused, PAUSE, pausedWhile, drivenCar } from './state.js';
import { initEnv, simStep, neverLeftAway, simStopwatch, setWeatherTo } from './clock.js';
import { tomTarget } from './seeing.js';
import { initPeople, placeAll } from './routines.js';
import { standInRoom, unstandRoom } from './game/mapstand.js';
import { townLevel } from './gossip.js';
import { ROOMS } from './map.js';
import { roomExists, roomCentre, roomName, roadAhead, groundAt, SIGNS, PLATES, blocked as walkBlocked } from './game/mapwalk.js';
import { drawnWallDepth, drawnThingDepth } from './qr/world.js';
import { buildActors, syncActors } from './render/sync.js';
import { loadPeople, peopleInfo, buildCharR, poseCharR, poseClip } from './render/rig.js';
import {
  ui,
  initUI,
  hud,
  dialogTick,
  show,
  panel,
  closePanel,
  noted,
  firstSaveNotice,
  titleMenu,
  loaded,
  loadMsg,
  fade,
  settingsHTML,
  bindSettings,
  applySubtitleOptions,
  sub,
  $,
  saveSettings,
  tickTimers,
  dropScenes,
  wordsState,
  restoreWords,
  key as uiKey,
  ownsPageKeys,
} from './ui.js';
import { believedLine, ledgerHTML, drawMap, ledgerInput, ledgerClick, LS, PARTS } from './ledger_screen.js';
import { endHTML, reportText, playtestHTML, measuresHTML } from './end_screen.js';
import { pauseHTML, creditsHTML, introLetter } from './design_notes.js';
import {
  FILES,
  hostDownloads,
  loadFileList,
  filesHTML,
  fileHTML,
  readFile,
  entryOf,
  saveName,
  saveFault,
  sourceZip,
} from './files_panel.js';
import {
  initPlayer,
  stepPlayer,
  stepCamera,
  handsState,
  restoreHands,
  titleCamera,
  cam,
  enterRoom,
  leaveRoom,
  snapCam,
  unlock,
  onKey,
  keys,
  pad,
  pickOpen,
  pickFits,
  closePick,
  resetCarMove,
  doAct,
  actContext,
} from './player.js';
import { ACTS, button, setDevice, padKind, CTL, onDevice, fill, fillHTML, chip, row as ctlRow, heldAct, dropHeldActs, TAP_OR_HOLD_S } from './controls.js';
import {
  initTraffic,
  makeSpareBodies,
  stepTraffic,
  clearTraffic,
  freshTraffic,
  trafficState,
  restoreTraffic,
  spawnBusLeaving,
  exitPoint,
  cabFeel,
  footClear,
  streetThings,
  driveLabStart,
  restoreDriveCab,
  stepChase,
} from './drive.js';
import { initYardTake, stepTakeCar, yardRestore } from './takecar.js'; // B3: 1.2.10, the yard's parked cars
import { initYardBoot, stepBoot } from './boot.js'; // B3: GV-01, the cab's boot
import * as QR from './qr/cab.js';
import { cabCamReset, cabCamStep } from './cabcam.js';
import { step as fightStep, F, block as fightBlock, fightLabStart, fightState, restoreFight } from './fight.js';
import { RULES } from './rules.js';
import { initStory, newWeek, storyStep, endWeek, storyTimers, restoreStoryTimers } from './scenes.js';
import { passTime } from './work.js';
import { initTalk, checkTalk, talkLines, talkState, startTalk, talkSay, dropTalk } from './talk.js';
import { initAudio, audioStep, sfx, voice, MIX, footsteps, resetFootsteps, heard, holdSounds, makeHeldSounds, applySoundOptions, fightSoundRests, fightSoundsOnSteps, fightSoundsStep } from './audio.js';
import { initNarration, narrateLedger, narrateLedgerShut, speak } from './narrate.js';
import { VOLUMES, SOUND_SWITCHES, READ_SWITCHES, axRow, narrationOffer, ON_OFF } from './ax_options.js';
import { initSave, saveNow, findSave, restore, saveWhere, saveToSlot, deleteSlot, listSaves, savedText, SAVES } from './saving.js';
import { savesHTML, confirmHTML, rungWords, SAVE_WORDS, LOAD_TITLE } from './save_screen.js';
import { LAB, labsMenuHTML, walkingLabHTML, drivingYardHTML, fightRingHTML, FIGHT_RING, drillPauseHTML, labBarHTML, newLabRun, newDriveRun, labStep, labCue, stepDriveRun, driveCue } from './labs.js';

// What the screen shows when a system says something happened (TECH-PLAN 2 layer 5; A2, B-058): these readers change
// nothing in the simulation, only what is shown, so they live in the shell, not in src/game/.
// Sounds shown in words (the assist, A6), for the loud things he does himself and the quiet of a street that has noticed.
on('crime.damage', () => soundShown('glass breaking'));
on('crime.bark', () => soundShown('a dog barking'));
on('crime.entered', (e) => e.how === 'force' && soundShown('a door forced'));
// Act II: the first recruit. From now he has people to send: he is told how, once.
on('acts.beat', ({ id }) => {
  if (id !== 'firstRecruit') return;
  tell('He has people now. The digits give an order to whoever is with him or nearest: 1 with me, 2 wait here, 3 watch that, 4 fetch him, 5 take this there, 6 drive, 7 lean on him.', '', 10);
});

let lab = null,
  labEl = null;
let scene,
  camera,
  last = 0,
  time = 0,
  autoT = 0,
  saveInfo = null,
  bloods = [],
  bi = 0,
  prevPanel = null;
const cv = document.getElementById('c');

const FACES_WAIT_MS = 2800; // how long the start waits for the lettering faces, as it always has
async function boot() {
  loadMsg('lettering the fascias');
  // C5 (5.12.9 item 12; 5.12.5 Labels): the world's lettering faces come from the game's own folder and are ready
  // before any sign is drawn; one that will not load is a fault on the page, never a silent fallback. The hand of
  // the letters is the interface's own and is asked for as before.
  let lostFaces = [];
  try {
    lostFaces = await Promise.race([loadWorldFaces(), new Promise((r) => setTimeout(() => r(['the lettering faces (not loaded in time)']), FACES_WAIT_MS))]);
    await Promise.race([document.fonts.load('400 16px "Patrick Hand"'), new Promise((r) => setTimeout(r, FACES_WAIT_MS))]);
  } catch (e) {
    lostFaces = ['the lettering faces'];
  }
  installClock(playersSeed()); // a player's own launch; the door's launch installs its seed instead
  R.f = () => chance('world').next(); // every draw of the game's chance comes from the run's seed
  ({ scene, camera } = initRenderer(cv));
  loadMsg('laying the setts');
  await new Promise((r) => setTimeout(r, 30));
  buildTown(scene);
  // the town's two public clocks (6.1.5): over the Harbour Office door and on Mickey's front. They show the game's one clock.
  addClock('the Harbour Office clock', -28.5, 5.6, 42.08, 0, 0.7);
  addClock("the office clock on Mickey's front", 7.93, 3.5, 34.2, -Math.PI / 2, 0.42);
  buildRooms(scene);
  initEnv(() => cam.yaw);
  resetState();
  G.story.phase = 'title';
  G.t = TITLE_T;
  clock().set(tickOfMinute(G.t));
  G.tom.space = 'away';
  G.tom.carry = null;
  G.weather.next = 1e9;
  loadMsg('waking the street');
  try {
    await Promise.race([
      loadPeople(G.settings.quality === 'low'),
      new Promise((_, rej) => setTimeout(() => rej(new Error('timed out')), 25000)),
    ]);
  } catch (e) {
    console.warn('People models unavailable, using the simple figures:', e && e.message);
  }
  // The systems' hooks are wired before anyone is placed (L5): the first new week of a page then finds the same
  // hooks as every later one (who is out in this weather, game/life.js), so a launch makes the same world
  // whatever the page did before it.
  gameLoaded();
  initPeople();
  buildActors(scene);
  initTraffic(scene);
  G.hooks.trafficState = trafficState; // the save asks the street for its traffic through this (saving.js)
  // the save asks where the camera looks and how Frank's feet are carrying him: his keys are read against
  // the one and his next step follows the other, so both are state (L5; player.js handsState)
  G.hooks.viewState = handsState;
  G.hooks.fightState = fightState; // B4: and for the fight, on or not
  // and the counters kept beside the world: the story's (when the street next speaks) and the shell's own
  // (sceneEnded: when the last written scene ended, by the seconds played; the use key rests a moment after it)
  G.hooks.timersState = () => ({ story: storyTimers(), slow: slowT, auto: autoT, deed: deedDue, unheld: unheldPause, sceneEnded: Number.isFinite(ui.sceneEndedAt) ? ui.sceneEndedAt : null, words: wordsState() });
  initUI(camera);
  initPlayer(cv, camera);
  initStory();
  const bm = new THREE.MeshBasicMaterial({
    color: '#3a0606',
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -6,
    polygonOffsetUnits: -6,
  });
  for (let i = 0; i < 26; i++) {
    const m = new THREE.Mesh(
      new THREE.CircleGeometry(0.16 + Math.random() * 0.22, 9).rotateX(-Math.PI / 2),
      bm,
    );
    m.visible = false;
    m.layers.set(1);
    scene.add(m);
    bloods.push(m);
  }
  Object.assign(G.hooks, {
    sfx,
    heard,
    shake: (v) => {
      cam.shake = Math.max(cam.shake, v);
    },
    blood: (x, z) => {
      const m = bloods[bi++ % bloods.length];
      m.position.set(x + (Math.random() - 0.5) * 0.6, 0.14, z + (Math.random() - 0.5) * 0.6);
      m.visible = true;
    },
    save: () => saveNow(true),
    end: showEnd,
    enterRoom,
    leaveRoom,
    townLevel,
    doorOpen: () => {
      if (rooms.lockDoor) rooms.lockDoor.visible = false;
    },
    ambience: () => {},
    believed,
  });
  $('lbook').addEventListener('click', (e) => {
    const r = ledgerClick(e.target, G.settings.touch ? 'touch' : 'keyboard');
    if (r === 'close') closeLedger();
    else if (r) drawLedger();
  });
  Object.assign(ui.hooks, {
    sfx,
    voice: (who, text, loud) => (loud === 0 ? null : voice(who, text, loud == null ? RULES.game.hour1.voiceLoudness : loud)),
    pause: () => {
      if (lab && lab.drill) return openLabPause();
      prevPanel = null;
      panel(pauseHTML(), 'pause');
    },
    labKey: (code) => {
      if (!(lab && lab.drill)) return false;
      if (code === labResetOf(lab).key) { resetLabDrill(); return true; } // each lab's own Reset (PC2 fix 5)
      // B3 (6.11.3): in the driving yard, Tab (pad LB) opens the yard's list of six drills
      if (lab.drive && code === 'Tab') { panel(drivingYardHTML(), 'labs'); return true; }
      return false;
    },
    labs: () => {
      prevPanel = null;
      panel(labsMenuHTML(), 'labs');
    },
    labwalk: () => panel(walkingLabHTML(), 'labs'),
    labdrive: () => startDriveYard(),
    drivedrills: () => panel(drivingYardHTML(), 'labs'),
    drivestart: (arg) => startDriveDrill(arg),
    yardback: () => closePanel(),
    labwalkback: () => panel(labsMenuHTML(), 'labs'),
    labstart: (arg) => startLabDrill(arg),
    // B4 (6.11.1 LAB-FIGHT): the Fight ring's scenes
    labfight: () => panel(fightRingHTML(), 'labs'),
    fightstart: (arg) => startFightScene(arg),
    fightback: () => panel(labsMenuHTML(), 'labs'),
    labresume: () => closePanel(),
    labquit: () => toTitle(),
    ledger: (device) => {
      if (ui.modal === 'ledger') return closeLedger();
      if (ui.modal === 'pause') closePanel();
      openLedger(typeof device === 'string' && device ? device : 'keyboard');
    },
    ledgerKey,
    measures: openMeasures,
    files: openFiles,
    file: openFile,
    filecopy: copyFile,
    filesave: saveFile,
    fileszip: saveZip,
    notedShown: (n) => notedShown(n),
    back,
    settings: () => {
      panel(settingsHTML(), 'settings');
      bindSettings(onSetting);
    },
    playtest: () => {
      panel(playtestHTML(), 'playtest');
      bindPlaytest();
    },
    credits: () => panel(creditsHTML(), 'credits'),
    // B3b: how things stand, from the pause menu (the pad's road to it; the keys have their own, key.reading)
    reading: () => gameKey(ctlRow('key.reading').codes[0] || 'Period'),
    save: () => {
      const ok = saveNow(true);
      const el = $('saved');
      if (el) el.textContent = ok ? 'Saved to ' + saveWhere() + '.' : 'Could not save here.';
    },
    skip: async (arg, b) => {
      if (!sure(b, arg === 'friday' ? 'jump to Friday' : 'jump to tomorrow morning')) return;
      closePanel();
      await passTime(
        arg === 'friday'
          ? Math.max(G.t + 5, 4 * 1440 + 16 * 60)
          : (hour() < 5 ? day() : day() + 1) * 1440 + 7.5 * 60,
        'Time passes.',
      );
    },
    finish: async (arg, b) => {
      if (!sure(b, 'end the week now')) return;
      closePanel();
      await endWeek(G.story.flags.choice || 'silent');
    },
    bench: () => {
      const el = $('bench');
      if (!el) return;
      el.textContent = 'Measuring...';
      setTimeout(() => {
        const r = benchmark();
        el.textContent = `${r.ms.toFixed(1)} ms a frame (${Math.round(1000 / r.ms)} a second) at ${r.w} by ${r.h} on ${G.settings.quality}: ${r.calls} draw calls, ${Math.round(r.tris / 1000)} thousand triangles. ${r.gpu.replace(/ANGLE \(|\)$/g, '').slice(0, 90)}`;
      }, 60);
    },
    talkcheck: () =>
      checkTalk((st, msg) => {
        const el = $('talkcheck');
        if (el) {
          el.textContent = msg;
          el.style.fontWeight = st === 'on' ? '700' : '400';
        }
      }),
    totitle: () => {
      saveNow(true);
      toTitle();
    },
    // 6.4, AX-07: the save and load screens (the pause menu's Save game and Load game; the title's Load game)
    saves: (arg) => openSaves(arg === 'load' ? 'load' : 'save'),
    savepick: (arg) => savePick(arg),
    savedel: (arg) => saveAsk('delete', 'slot', +arg),
    saveyes: () => saveYes(),
    saveno: () => openSaves(SAVESCREEN.mode),
    new: (arg, b) => {
      // AX-07: a new game never writes into the eight slots; its autosaves take the three rotating places
      if (saveInfo && !sure(b, "start a new game: the slots stay, the autosaves become the new game's")) return;
      startNew();
    },
    cont: continueWeek,
    // any live line can be reported, from the talk screen or the pause menu (3.6.7): the last line heard is kept with
    // who said it and when, and a note says so
    report: (from) => {
      const last = [...document.querySelectorAll('#tlog > *')].map((e) => e.textContent).filter(Boolean).pop() || G.story.lastHeard || '';
      (G.story.reports = G.story.reports || []).push({ t: Math.round(G.t), line: String(last).slice(0, 300), from: from === 'talk' ? 'talk' : 'pause' });
      if (from === 'talk') talkSay('sys', 'Line reported.');
      else {
        const el = $('saved');
        if (el) el.textContent = 'Line reported.';
      }
    },
    reportline: () => ui.hooks.report('pause'),
    quit: () => {
      saveNow(true);
      toTitle();
      try {
        if (window.opener) window.close(); // only a window a script opened can be closed by one
      } catch (e) {
        /* a page cannot always close itself */
      }
      panel('<h1>Saved.</h1><p>The game is saved. This window can be closed.</p><div class="row"><button class="btn" data-act="back">Back</button></div>', 'quit');
    },
    copy: copyReport,
    titlecredits: () => panel(creditsHTML(), 'credits'),
    titlesettings: () => {
      panel(settingsHTML(), 'settings');
      bindSettings(onSetting);
    },
    // AX-09: the offer on the first menu. The question, No in hand; either answer is kept and the offer goes
    // (the switch stays in Settings, under Reading aloud).
    readoffer: () => {
      const o = narrationOffer();
      if (!o) return;
      panel(`<h1>${esc(axRow(READ_SWITCHES[0].id).label)}</h1><p>${esc(o.text)}</p><div class="row"><button class="btn" data-act="readanswer" data-arg="no" data-focus="1">${esc(o.no)}</button><button class="btn alt" data-act="readanswer" data-arg="yes">${esc(o.yes)}</button></div>`, 'readoffer');
    },
    readanswer: (arg) => {
      G.settings.readMenus = arg === 'yes';
      G.settings.readAsked = true;
      saveSettings();
      if (G.settings.readMenus) speak(axRow(READ_SWITCHES[0].id).label + ', ' + ON_OFF[0], 'offer');
      back();
      if (G.story.phase === 'title') showTitle();
    },
  });
  addEventListener('resize', () => resize(false));
  addEventListener('keydown', labNoteTyped);
  // The title works by keys alone (and so through the door's press, whose keys are not a person's own and
  // never set off a button by themselves): the arrows move along the menu, Enter takes the one in focus,
  // or the first when none is.
  addEventListener('keydown', (e) => {
    if (G.story.phase !== 'title' || e.repeat) return;
    // A6 (AX-06, AX-07; 1.1.1 one press is one choice): the press that brought the title up (Enter on "Quit to
    // the title") is not also a press on the title. Before this the same Enter took the title's first item, and
    // a new game began behind the title and, once its ferry had come in, wrote over the saved week.
    if (e === titleKey) return;
    if (ui.modal) {
      // A box behind the title is worked by keys as a box in play is: the arrows move between its buttons,
      // Enter presses the one in hand, Escape shuts it. (The game's own key handler does nothing before play,
      // so before this a title box ignored Escape: one of 20 November's faults.) Typing in a box is left alone.
      if (!['ArrowUp', 'ArrowDown', 'Enter', 'Escape', 'PageDown', 'PageUp', 'Home', 'End'].includes(e.code)) return;
      const inInput = e.target && e.target.tagName === 'INPUT';
      const pageKey = ['PageDown', 'PageUp', 'Home', 'End'].includes(e.code);
      // J16: in a text box, text area, slider, select or editable area the control keeps Home, End, PageUp and
      // PageDown; the panel's page keys must not take them away.
      if (pageKey && (ownsPageKeys(e.target) || ownsPageKeys(document.activeElement))) return;
      if (e.code === 'Enter' || e.code === 'Escape' || pageKey || inInput) e.preventDefault(); // one press is one choice
      uiKey(e.code);
      return;
    }
    const title = document.getElementById('title');
    if (!title || title.classList.contains('hidden')) return; // the title is put away (a week is loading): its buttons take nothing
    const menu = [...document.querySelectorAll('#tmenu button')];
    if (!menu.length) return;
    const at = menu.indexOf(document.activeElement);
    if (e.code === 'ArrowDown' || e.code === 'ArrowUp') {
      e.preventDefault();
      menu[(at + (e.code === 'ArrowDown' ? 1 : -1) + menu.length + (at < 0 && e.code === 'ArrowUp' ? 1 : 0)) % menu.length].focus();
    } else if (e.code === 'Enter' || e.code === 'NumpadEnter') {
      e.preventDefault(); // the key's own press of a focused button is stopped: the menu takes it once, here
      (menu[at] || menu[0]).click();
    }
  });
  initTalk();
  initNarration(); // AX-09
  initSave().then(async () => {
    saveInfo = await findSave();
    if (G.story.phase === 'title') showTitle();
  });
  try {
    saveInfo = await findSave();
  } catch (e) {
    saveInfo = null;
  }
  showTitle();
  loaded();
  // A4a: the town on map.json's plots, in the map's own frame (the prototype's town hangs under the scene, moved by
  // OLD). Built once the title is up, so the page reaches its title no later than before (8.11.1).
  setTimeout(() => buildMapTown(scene, OLD, gfx().renderer), 60);
  last = performance.now();
  requestAnimationFrame(loop);
  const hook = installHook({
    logic,
    mix: MIX,
    clocks: () => CLOCKS.map((c) => ({ name: c.name, xMetres: c.x, zMetres: c.z, showsGameMinute: c.shows })),
    files: { list: loadFileList, read: readFile, zip: sourceZip, open: openFiles, state: FILES },
    benchmark,
    rig: { peopleInfo, buildCharR, poseCharR, poseClip },
    scene,
    camera,
    THREE,
    cam,
    F,
    startNew,
    simStep,
    endWeek,
    passTime,
    reportText,
    saveNow,
    loadWeek,
    snapCam,
    openLedger,
    closeLedger,
    ledgerKey,
    padStep, // round 6: read the pad now (a test that steps the game by hand has no frames to do it)
    cabFeel,
    footClear,
    exitPoint,
    streetThings,
    game: gameHook(),
  });
  // The stage 1 door (9.13.3). LEDGER.step is one fixed logic step; the door's tick and the frame loop both go through it.
  // a data file off the game hour or a person with no src is a fault at start (A3, the data spine)
  for (const f of spineFaults()) gameHook().faults.push(f);
  for (const f of lostFaces) gameHook().faults.push('lettering: ' + f + ' did not load from the game\'s folder, so signs are drawn in a fallback face');
  // a page built without the compiled town (build.mjs --scratch-no-town) says so, so it can never pass as the game
  if (typeof __LEDGER_NO_TOWN__ !== 'undefined' && __LEDGER_NO_TOWN__) gameHook().faults.push('town: this page was built without the real town (a scratch build for plumbing checks); it is not the game');
  hook.stepBy = hook.step;
  hook.step = fixedStep;
  hook.driveLog = (from = 0) => QR.driveLog(from); // B3: the cab's drive log (LEDGER.driveLog, 6.11.3)
  // The budget rows as this page reads them (8.11.1; TP-06.1 the frame's, TP-06.2 the logic step's, the town step's)
  // and the trace of spikes (TP-01): timings only, for the gate and the builder's probes. Nothing of the world.
  hook.budgets = () => budgetRows(TICKLOG.read(), FRAMELOG.read());
  // C5 (5.12.2): the look's read and its one switch (eye adaptation on, or the pin alone). Never game state, never saved.
  // look({ surfaces: true }) adds 5.12.5's list: the map town's pieces with no vertex grime or no macro row
  // look({ motion: true }) adds the motion blur switch's state (5.12.2 Switches): in the chain or not, the count of
  // frames drawn, and what the last drawn frame did (its shutter share, or a cut)
  // C5b: look({ view: 'kinds' }) draws every pixel flat in its surface's key colour from the next frame, the post
  // chain bypassed (look({ view: null }) gives the picture back); look({ cars: true }) adds the list of every car the
  // game made for the town (render/towncars.js), each its own marked object or absent.
  hook.look = (o) => {
    let r = o && o.surfaces ? { ...lookSwitch(o), surfaces: surfacesWithout(mapTown.root, gfx().scene) } : lookSwitch(o);
    if (o && o.cars) r = { ...r, cars: carList() };
    return o && o.motion ? { ...r, motion: fx.motion ? { on: true, drawn: fx.drawn, ...fx.motion } : { on: false, drawn: fx.drawn } } : r;
  };
  // C5b: the weather set whole, for the oracles (test/oracles/C5b/README.md): kind, rain, mist, wet, and with bright
  // true a bright spell until the game minute brightUntil. A switch like C6's wet(): no driver calls it.
  hook.setWeather = (o) => {
    const w = { ...setWeatherTo(o) };
    lookCut(); // the light was set, not played: the eye opens settled on it (look.js, B-152)
    return w;
  };
  hook.spikes = () => ({ atMs: TICKLOG.slow.atMs, ticks: TICKLOG.ticks, slowSteps: TICKLOG.slow.steps, heaviest: { ...TICKLOG.slow.heaviest }, latest: TICKLOG.spikes.map((q) => ({ ...q, parts: { ...q.parts } })), slowest: TICKLOG.slowest.map((q) => ({ ...q, parts: { ...q.parts } })), afterStep: Object.fromEntries(Object.entries(TICKLOG.after).map(([k, v]) => [k, { ...v }])) });
  // a probe's switch (TP-01; B-035): the systems' every-step pass timed one system at a time as well, for the
  // trace alone. Off unless asked; timings only, nothing of the world.
  hook.everyStepPassTimed = (on) => everyStepPassTimed(on);
  const doorBase = makeDoor({
    G,
    build: BUILD_ID,
    freshTitle,
    present,
    sizeTo,
    padSet: doorPadSet,
    ready: () => townReady(),
    setStepped: (on) => {
      stepped = !!on;
      ui.stepped = stepped;
      fightSoundsOnSteps(stepped); // B-250: a fight row holds on the game's clock while the clock is stepped
      lookClock(stepped);
      holdScale(stepped); // B-168: the stepped clock's picture never trades its sharpness for a frame rate it has not got
    },
    saveText: hook.saveText,
    loadWeek,
    bank: (seconds) => BANK.spend(seconds), // the game's own accumulator, for the door's frames call (8.11.2)
    bankReset: () => BANK.reset(),
    tickLog: TICKLOG,
    frameLog: FRAMELOG,
    frames: () => frames,
    roadCue: () => {
      viewNow();
      return roadAhead(G.tom.x, G.tom.z, cam.yaw, screenOfMap);
    },
    placesCue,
    control: () => ({
      // the ferry shot is the one watched thing: while it runs nothing is his to do, and the door says so
      movesFrank: G.story.phase === 'play' && !G.paused && !ui.modal && !ui.inScene && !ui.shot,
      // a line is picked in a talk box, or in a written line's box while its choices are up (the choices of
      // an answered line stay in the page after their box is put away, so the box itself is asked)
      picksLine: ui.modal === 'talk' || (ui.modal === 'dialog' && !!document.querySelector('#dopts .opt')),
      cutScene: !!ui.inScene || !!ui.shot,
      paused: !!G.paused,
    }),
  });
  // B2 door check (B2 Finish; harness/door-contract.schema.json tickArgs and tickAnswer; src/door.js is guarded for the
  // builder through harness/tests, so the contract's two refusals stand here on the installed door): a frames call
  // that also carries steps is refused and runs nothing; a frames call whose untilSteps is already met runs no step,
  // banks nothing and is refused (a frames answer must report at least one frame).
  let doorSteps = 0;
  const doorTick = doorBase.tick;
  hook.door = Object.freeze({
    ...doorBase,
    async launch(a = {}) {
      const r = await doorBase.launch(a);
      if (r && r.ok === true) doorSteps = 0;
      return r;
    },
    // B4 (the door contract's mouse; verb:strike, verb:guard): the game's own three mouse buttons, pressed as the
    // mouse presses them, on the game's canvas (player.js reads them there); every other device goes to the door
    async press(a = {}) {
      if (a.device !== 'mouse') return doorBase.press(a);
      const button = { MouseLeft: 0, MouseMiddle: 1, MouseRight: 2 }[a.control];
      if (button === undefined) return { ok: false, error: 'no such mouse control: ' + a.control };
      if (!['down', 'up', 'tap'].includes(a.action)) return { ok: false, error: 'a mouse press is down, up or tap' };
      const init = { button, buttons: [1, 4, 2][button], bubbles: true, cancelable: true, view: window };
      if (a.action === 'down' || a.action === 'tap') cv.dispatchEvent(new MouseEvent('mousedown', init));
      if (a.action === 'up' || a.action === 'tap') cv.dispatchEvent(new MouseEvent('mouseup', { ...init, buttons: 0 }));
      return { ok: true };
    },
    async tick(a = {}) {
      if (Number.isInteger(a.frames) && a.frames >= 1) {
        if (a.steps !== undefined) return { ok: false, error: 'a frames call may not also carry steps' };
        if (Number.isInteger(a.untilSteps) && doorSteps >= a.untilSteps) return { ok: false, error: 'untilSteps is already met: no frame is shown and nothing is banked' };
        const r = await doorTick(a);
        if (r && r.ok === true && Number.isInteger(r.steps)) doorSteps = r.steps;
        return r;
      }
      const r = await doorTick(a);
      if (r && r.ok === true && Number.isInteger(a.steps)) doorSteps += a.steps;
      return r;
    },
  });
}
// Round 6 (ER-SAVE-02, ER-CORE-03): no choice that cannot be undone is one press from Carry on. The first press
// only asks; the second, on the same button, does it.
function sure(b, what) {
  if (!b || !b.dataset || b.dataset.sure) return true;
  b.dataset.sure = '1';
  b.textContent = 'Sure? Press again to ' + what;
  return false;
}
// Tom comes to believe something new: one short line, low at the left
function believed(E, P, b) {
  if (G.story.phase !== 'play' || G.lab) return; // a lab counts for nothing in the town (6.11.1): nothing is noted of it
  const txt = believedLine(E, P, b);
  if (!txt) return;
  noted(txt);
  G.stats.noted = (G.stats.noted || 0) + 1;
  if (!G.ledger.hintL) {
    G.ledger.hintL = 1;
  }
}
function back() {
  if (ui.modal === 'file') return openFiles();
  if (prevPanel === 'end') {
    prevPanel = null;
    return showEnd();
  }
  if (G.story.phase === 'title') {
    closePanel();
    show('title', true);
    setPaused(false, 'back at the title');
    return;
  }
  if (ui.modal === 'pause') return closePanel();
  if (G.story.phase === 'end') return showEnd();
  panel(pauseHTML(), 'pause');
}
function onSetting(k) {
  if (k === 'layout') {
    // the window is asked to take the chosen size (a desktop window does; a browser tab keeps its own and the page fits it)
    const m = /(\d+) x (\d+)/.exec(G.settings.layout || '');
    if (m)
      try {
        window.resizeTo(+m[1], +m[2]);
      } catch (e) {
        /* a tab may refuse */
      }
  }
  if (k === 'bright') document.getElementById('c').style.filter = 'brightness(' + (G.settings.bright || 1) + ')';
  if (k === 'quality') setQuality(G.settings.quality);
  if (k === 'touch') show('touch', G.settings.touch && G.story.phase === 'play');
  if (k === 'prompts' && ui.hooks.redrawPrompts) ui.hooks.redrawPrompts();
  // AX-02 (B-087): the subtitle options are marks on the page's root; the stylesheet answers them.
  if (k === 'subSize' || k === 'subBox' || k === 'subSpeaker' || k === 'chatterSubs') applySubtitleOptions();
  // AX-04: a volume or a sound switch is set on its own bus at once (src/audio.js)
  if (VOLUMES.some((v) => v.key === k) || SOUND_SWITCHES.some((w) => w.key === k)) applySoundOptions();
  // AX-09: once the switch has been set by hand the first menu's offer has its answer
  if (k === READ_SWITCHES[0].key) G.settings.readAsked = true;
}
// ---------- the Ledger screen ----------
// Opens anywhere with L and closes with L or Esc. It pauses the game, or the talk or written line under it,
// and gives that back when it closes. It opens on the part last used.
let ledgerUnder = null;
function drawLedger() {
  const el = $('lbook');
  el.innerHTML = ledgerHTML();
  const cv = document.getElementById('lmap');
  if (cv) drawMap(cv);
  const cur = el.querySelector('.le.cur'),
    main = document.getElementById('lmain');
  if (cur && main) {
    const top = cur.offsetTop - main.offsetTop;
    if (top < main.scrollTop || top + cur.offsetHeight > main.scrollTop + main.clientHeight)
      main.scrollTop = Math.max(0, top - main.clientHeight / 3);
  }
  const page = el.querySelector('.lpg.on');
  if (page && page.scrollIntoView) page.scrollIntoView({ block: 'nearest' });
  narrateLedger(el); // AX-09: the part, the page and the line in hand, said as they change
}
function openLedger(device = 'keyboard', part) {
  if (G.story.phase !== 'play' || ui.modal === 'ledger') return false;
  if (ui.modal && ui.modal !== 'talk' && ui.modal !== 'dialog') return false; // another panel is up
  if (PAUSE.busy > 0) return false; // mid-fade: time is passing
  ledgerUnder = ui.modal;
  G.ledgerNew = 0;
  G.stats.ledgerOpens = (G.stats.ledgerOpens || 0) + 1;
  if (PARTS.includes(part)) LS.part = part;
  else if (PARTS.includes(G.settings.ledgerPart)) LS.part = G.settings.ledgerPart;
  LS.cur = 0;
  LS.said = '';
  LS.jump = false;
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  unlock();
  ui.modal = 'ledger';
  setPaused(true, 'the Ledger is open');
  visitStart(device, ledgerUnder || 'play', LS.part);
  show('ledgerp', true);
  drawLedger();
  sfx('paper');
  return true;
}
function closeLedger() {
  if (ui.modal !== 'ledger') return;
  narrateLedgerShut();
  show('ledgerp', false);
  visitEnd();
  if (G.settings.ledgerPart !== LS.part) {
    G.settings.ledgerPart = LS.part;
    saveSettings();
  }
  ui.modal = ledgerUnder;
  ledgerUnder = null;
  setPaused(!!ui.modal || !!ui.inScene, 'the Ledger is closed');
  if (ui.modal === 'talk' && !G.settings.touch && !talkState().open) $('tin').focus();
  showAsk();
}
// B3b: the open Ledger names its controls again when the device in hand changes
onDevice(() => {
  if (ui.modal === 'ledger') drawLedger();
});
function ledgerKey(code, device) {
  if (ui.modal !== 'ledger') return;
  const r = ledgerInput(code, device);
  if (r === 'close') closeLedger();
  else if (r) drawLedger();
}
// The playtest ask slip on the play screen.
function showAsk() {
  const a = activeAsk(),
    el = $('ask');
  show('ask', !!a && G.story.phase === 'play');
  if (!a) return;
  el.classList.toggle('low', !!G.settings.eyes);
  el.innerHTML = `<b>PLAYTEST ASK</b>${a.question}<br>Open the Ledger (${chip('key.ledger')}) and mark the entry.`;
}
// Round 6 (the gate, ER-INPUT-03), B3b (6.6): a pad reaches the same acts as the keys. The sticks and triggers are
// analogue and go to player.js; every button reaches its act through the one control table (src/controls.js, built
// from the verb book): the button a row gives, in the context he is in, does that row's act (doAct, the road the
// keys take too), so a pad can never do what a key cannot and every button the screen names does what it says.
// Boxes and menus: the D-pad moves, Cross takes, Circle backs out, the D-pad's left and right change the setting in
// hand, Options pauses and carries on.
const padWas = { block: false, wait: false, rear: false, back: false, slip: false, sq: null, r2: false, l2: false, horn: false, lx: 0, ly: 0 };
const BTN = (id) => button(id);
// is a pad's button down now (the first pad in hand, as padStep reads it)
const padHeld = (i) => [...(navigator.getGamepads ? navigator.getGamepads() : []), doorPad].some((g) => g && g.connected && g.buttons[i] && g.buttons[i].pressed);
// a D-pad press held this long is the held act, not the tapped one (KCD2's held D-pad torch; the verb book's "(held)")
const PAD_HOLD_S = TAP_OR_HOLD_S; // data/verbs.json controls.holds
// The acts a press reaches by context, from the table: [button, act]
const padActs = (c) => ACTS.filter((a) => a.context === c || a.context === 'all').map((a) => [BTN(a.row), a.act]).filter(([b]) => Number.isInteger(b));
const PAD_ACTS = { foot: padActs('foot'), car: padActs('car') };
// the pad keeps the menu keys the keyboard has (heading 2: every menu and box by keys alone, and the pad for keys)
const MENU_CODE = (press) =>
  press[BTN('key.menu_select')] ? 'Enter' : press[BTN('key.menu_back')] || press[BTN('key.pause')] ? 'Escape' : press[12] ? 'ArrowUp' : press[13] ? 'ArrowDown' : press[14] ? 'PadLeft' : press[15] ? 'PadRight' : null;
// The door's stubbed pad (9.13.3's experience pass): a press through the door is read here exactly as a real
// pad's is, through the one input layer, and at once, so it lands at a known step and not when a frame comes.
// Nothing until the door first presses a pad. Standard layout: 16 buttons, two sticks.
const DOOR_PAD_ID = 'DualSense Wireless Controller (STANDARD GAMEPAD Vendor: 054c Product: 0ce6)';
let doorPad = null;
function doorPadSet(o) {
  // B3b: the door's stubbed pad is a DualSense on the standard layout (the Finish's "stubbed DualSense"), unless
  // the door names another id
  if (!doorPad) doorPad = { index: 'door', id: DOOR_PAD_ID, connected: true, mapping: 'standard', buttons: Array.from({ length: 16 }, () => ({ pressed: false, value: 0 })), axes: [0, 0, 0, 0] };
  if (typeof o.id === 'string' && o.id) doorPad.id = o.id;
  if (Number.isInteger(o.button) && doorPad.buttons[o.button]) {
    doorPad.buttons[o.button].pressed = !!o.down;
    doorPad.buttons[o.button].value = o.down ? (Number.isFinite(o.value) ? o.value : 1) : 0; // a part-pressed trigger reads its travel
  } else if (o.axis === 0 || o.axis === 2) {
    const unit = (v) => Math.max(-1, Math.min(1, Number(v) || 0));
    doorPad.axes[o.axis] = unit(o.x);
    doorPad.axes[o.axis + 1] = -unit(o.y); // the door's y is up; a pad's own axis reads down
  }
  padStep();
}
// 6.11.2 opening: the walking lab's pad button check. Each button held on a connected pad lights its PlayStation
// glyph on the page; the most recent press stays named in the status line so a quick tap still shows it was seen.
let padCheckRoot = null,
  padCheckLast = '';
function padCheckSync(pads) {
  const root = document.querySelector('[data-door="padcheck"]');
  if (!root) {
    padCheckRoot = null;
    return;
  }
  if (root !== padCheckRoot) {
    padCheckRoot = root;
    padCheckLast = '';
  }
  const live = (pads || []).filter((g) => g && g.connected);
  const lit = [];
  for (const el of root.querySelectorAll('[data-pad-button]')) {
    const i = Number(el.dataset.padButton);
    const on = live.some((g) => {
      const b = g.buttons && g.buttons[i];
      return !!(b && (b.pressed || (b.value || 0) > 0.5));
    });
    const label = el.dataset.glyph + (el.dataset.name && el.dataset.name !== el.dataset.glyph ? ' (' + el.dataset.name + ')' : '');
    if (on && !el.classList.contains('lit')) padCheckLast = label;
    if (el.classList.contains('lit') !== on) {
      el.classList.toggle('lit', on);
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    if (on) lit.push(label);
  }
  const status = root.querySelector('[data-pad-status]');
  if (status) {
    const text = lit.length
      ? 'Lit now: ' + lit.join(' ')
      : padCheckLast
        ? 'Last pressed: ' + padCheckLast + '. Press any button.'
        : 'Press a button on the pad.';
    if (status.textContent !== text) status.textContent = text;
  }
}
function padStep() {
  const pads = [...(navigator.getGamepads ? navigator.getGamepads() : []), doorPad];
  let seen = false;
  for (const gp of pads) {
    if (!gp || !gp.connected) continue;
    const held = (i) => !!(Number.isInteger(i) && gp.buttons[i] && gp.buttons[i].pressed),
      value = (i) => (gp.buttons[i] ? gp.buttons[i].value || (gp.buttons[i].pressed ? 1 : 0) : 0),
      hit = (i) => {
        const down = held(i),
          k = gp.index + ':' + i,
          edge = down && !padWas[k];
        padWas[k] = down;
        return edge;
      };
    const press = {};
    for (let i = 0; i < 16; i++) press[i] = hit(i);
    if (!seen) {
      // the sticks and triggers of the first pad, with a dead zone so a resting stick is still
      seen = true;
      const dz = (v, z) => (Math.abs(v || 0) < z ? 0 : (Math.sign(v) * (Math.abs(v) - z)) / (1 - z)),
        Z = RULES.pad;
      pad.x = dz(gp.axes[0], Z.stickDeadZone);
      pad.y = -dz(gp.axes[1], Z.stickDeadZone);
      pad.cx = dz(gp.axes[2], Z.stickDeadZone);
      pad.cy = dz(gp.axes[3], Z.stickDeadZone);
      pad.gas = dz(value(7), Z.triggerDeadZone);
      // the press of the heavy's trigger, kept in every context, so one held from the wheel is no blow when he gets out
      const r2 = value(BTN('key.fight_heavy')) > 0.5;
      padWas.r2Hit = r2 && !padWas.r2;
      padWas.r2 = r2;
      pad.brake = dz(value(6), Z.triggerDeadZone);
      pad.hb = G.tom.inCar && held(BTN('key.car_handbrake')); // verb:getin/drive: Circle is the handbrake
      pad.rear = G.tom.inCar && held(BTN('key.car_rear')); // R3 held looks back through the rear window
      const any = pad.x || pad.y || pad.cx || pad.cy || pad.gas || pad.brake || gp.buttons.some((b) => b && b.pressed);
      // B3b (6.6): the pad's own id says whose names to draw: a DualSense, a DualShock, Sony or 054c the
      // PlayStation's; another pad the verb book's
      // the pad takes the names back only when it changes (a press, a release, a stick moved): a stick or button
      // merely held while a key is pressed leaves the keys' names on screen
      const sig = any ? gp.buttons.map((b) => (b && b.pressed ? 1 : 0)).join('') + [pad.x, pad.y, pad.cx, pad.cy, pad.gas, pad.brake].map((v) => Math.round(v * 4)).join(',') : '';
      if (any && sig !== padWas.sig) setDevice(padKind(gp.id), gp.id || '');
      padWas.sig = sig;
      // held things: R1 guards in a fight, D-pad down passes the time on foot
      const fightOn = F.on; // B4f (Finish 6): the guard is his while he fronts up as it is in blows
      const asTap = !!G.settings.holdAsTap; // Settings: Holds as taps (AX-05), off to begin with
      const guard = heldAct('key.fight_guard', held(BTN('key.fight_guard')), asTap, fightOn);
      // B4f (Finish 1, his word of 21 Dec: "sprint on the pad lasts only while L3 is held"): L3 held runs, as Shift held
      // does, and let go he is back to his walk; the click that toggles is only the setting's
      pad.run = heldAct('key.run', held(BTN('key.run')), asTap, G.story.phase === 'play' && !G.tom.inCar);
      if (padWas.block !== guard) fightBlock((padWas.block = guard));
      // B3b: the verb book puts two acts on each of two D-pad buttons, tapped and held: D-pad down tapped stands
      // about (key.sit), held waits (key.wait); D-pad left tapped looks at the watch (key.watch), held is the torch
      // (key.torch). A press counts only if it began with him free on foot.
      const footFree = G.story.phase === 'play' && !ui.modal && !ui.shot && !F.on && !G.tom.inCar && !pickOpen();
      const tapHold = (b, k) => {
        const down = held(b),
          now = clock().tick;
        if (down && padWas[k] == null) padWas[k] = footFree ? now : -1;
        const began = padWas[k],
          s = began != null && began >= 0 ? (now - began) * STEP_SECONDS : 0;
        let tap = false,
          long = false;
        if (!down && began != null) {
          tap = began >= 0 && s < PAD_HOLD_S && !padWas[k + 'Long'] && footFree;
          padWas[k] = null;
          padWas[k + 'Long'] = false;
        } else if (down && began >= 0 && s >= PAD_HOLD_S && !padWas[k + 'Long']) long = padWas[k + 'Long'] = true;
        return { down: down && began != null && began >= 0, s, tap, long };
      };
      const dd = tapHold(BTN('key.sit'), 'dd'),
        dl = tapHold(BTN('key.watch'), 'dl');
      if (dd.tap) doAct('stand about');
      if (dl.tap) doAct('the watch');
      if (dl.long && footFree) doAct('torch');
      const waits = footFree && dd.down && dd.s >= PAD_HOLD_S;
      if (padWas.wait !== waits) keys.KeyZ = padWas.wait = waits;
      if (G.story.phase === 'play' && !ui.modal && !ui.shot && F.on) {
        // the left stick pulled away from the man he faces walks away (key.fight_back_off); R1 held and a quick
        // push of the stick slips a blow (key.fight_slip)
        const back = pad.y < -0.7,
          push = Math.hypot(pad.x, pad.y) > 0.7;
        if (back && !padWas.back && !guard) doAct('walk away');
        if (guard && push && !padWas.slip) doAct('slip');
        padWas.back = back;
        padWas.slip = guard && push;
      } else padWas.back = padWas.slip = false;
    }
    if (G.story.phase !== 'play') {
      // Before play the pad works the title and its boxes as the keys do: the D-pad moves along the menu, Cross
      // takes it, Circle or Options shuts a box, the D-pad's left and right change a setting.
      const code = MENU_CODE(press);
      // 6.11.2 opening: on the walking lab's pad check Circle and Options light their own glyphs rather than close
      // the page, so every button can be checked there; the Back button there and the Escape key still leave.
      const checkOn = !!document.querySelector('[data-door="padcheck"]');
      if (code && G.story.phase === 'title' && !(checkOn && code === 'Escape')) {
        if (code === 'PadLeft' || code === 'PadRight') {
          if (ui.modal) uiKey(code);
        } else {
          const init = { code, key: code, bubbles: true, cancelable: true };
          ui.padSent = true; // the pad's own press, sent on as a key: it does not turn the names to the keys
          window.dispatchEvent(new KeyboardEvent('keydown', init));
          window.dispatchEvent(new KeyboardEvent('keyup', init));
          ui.padSent = false;
        }
      }
      continue;
    }
    if (ui.shot) {
      // the opening shot: Cross or Options skips it, as Enter and Escape do
      if (press[BTN('key.menu_select')] || press[BTN('key.pause')]) {
        const init = { code: 'Enter', key: 'Enter', bubbles: true, cancelable: true };
        ui.padSent = true;
        window.dispatchEvent(new KeyboardEvent('keydown', init));
        window.dispatchEvent(new KeyboardEvent('keyup', init));
        ui.padSent = false;
      }
      continue;
    }
    if (ui.modal === 'ledger') {
      // the verb book's Ledger: D-pad up or Circle closes, L1 and R1 turn the pages, the left stick (and the D-pad's
      // other arms) move along the lines, Cross marks, Square strikes out
      const [p1, p2] = [BTN('key.ledger_part'), 5];
      const sx = Math.abs(pad.x) > 0.6 ? Math.sign(pad.x) : 0,
        sy = Math.abs(pad.y) > 0.6 ? Math.sign(pad.y) : 0;
      const stickUp = sy > 0 && padWas.ly <= 0,
        stickDown = sy < 0 && padWas.ly >= 0,
        stickL = sx < 0 && padWas.lx >= 0,
        stickR = sx > 0 && padWas.lx <= 0;
      padWas.lx = sx;
      padWas.ly = sy;
      if (press[BTN('key.ledger_close')] || press[BTN('key.menu_back')]) ledgerKey('KeyL', 'pad');
      else if (press[p1]) ledgerKey('KeyQ', 'pad');
      else if (press[p2]) ledgerKey('KeyE', 'pad');
      else if (stickUp) ledgerKey('ArrowUp', 'pad');
      else if (press[13] || stickDown) ledgerKey('ArrowDown', 'pad');
      else if (press[14] || stickL) ledgerKey('ArrowLeft', 'pad');
      else if (press[15] || stickR) ledgerKey('ArrowRight', 'pad');
      else if (press[BTN('key.menu_select')]) ledgerKey('Enter', 'pad');
      else if (press[BTN('key.ledger_find')]) ledgerKey('Backspace', 'pad');
      continue;
    }
    padWas.lx = padWas.ly = 0;
    if (ui.modal === 'dialog') {
      // a written line: Cross reads on; with choices up, the D-pad moves along them and Cross takes the one in hand
      const opts = [...document.querySelectorAll('#dopts .opt')];
      let cur = opts.findIndex((o) => o.classList.contains('on'));
      if (opts.length && (press[12] || press[13] || cur < 0)) {
        cur = cur < 0 ? 0 : (cur + (press[13] ? 1 : opts.length - 1)) % opts.length;
        opts.forEach((o, i) => o.classList.toggle('on', i === cur));
      } else if (press[BTN('key.menu_select')]) onKey(opts.length ? 'Digit' + (cur + 1) : 'KeyE');
      continue;
    }
    if (ui.modal === 'talk') {
      // the verb book's talk: the D-pad chooses, Cross says it, Circle leaves, Triangle the keyboard (his own words),
      // L1 and R1 turn to the Ledger's slip beside the talk
      if (press[BTN('key.talk_say')]) onKey('Enter');
      else if (press[BTN('key.talk_leave')]) onKey('Escape');
      else if (press[BTN('key.talk_type')]) onKey('Tab');
      else if (press[BTN('key.talk_turn')] || press[5]) onKey('F2');
      else if (press[12]) onKey('ArrowUp');
      else if (press[13]) onKey('ArrowDown');
      continue;
    }
    if (ui.modal) {
      // a panel in play: D-pad moves along its buttons, Cross presses the one in hand, Circle or Options shuts it,
      // the D-pad's left and right change the setting in hand
      // the paper map: Create, which opened it, puts it away (verb book key.map_close)
      const code = ui.modal === 'map' && press[BTN('key.map')] ? 'KeyM' : MENU_CODE(press);
      if (code) onKey(code);
      continue;
    }
    {
      // 6.11.1 Reset: one press on the pad; the lab's own binding (walking lab Triangle; driving yard R1)
      const rst = lab && lab.drill ? labResetOf(lab) : null;
      const RST_BTN = { PadA: 0, PadB: 1, PadX: 2, PadY: 3, PadLB: 4, PadRB: 5, PadLT: 6, PadRT: 7, PadBack: 8, PadStart: 9, PadLS: 10, PadRS: 11, PadUp: 12, PadDown: 13, PadLeft: 14, PadRight: 15 };
      const ri = rst ? RST_BTN[rst.pad] : undefined;
      if (rst && Number.isInteger(ri) && press[ri]) {
        onKey(rst.key);
        continue;
      }
    }
    // B-188, the pick (VERB-BOOK: "LB the pick ... tapped, it stays until a choice or B"; "D-pad up and down step
    // its list, A giving the choice"): while it is up the pad works it as the keys do
    if (pickOpen()) {
      const code = press[12] ? 'ArrowUp' : press[13] ? 'ArrowDown' : press[BTN('key.menu_select')] ? 'Enter' : press[BTN('key.pick_close')] ? 'Backspace' : press[BTN('key.pick')] ? 'Tab' : press[BTN('key.pause')] ? 'Escape' : null;
      if (code) onKey(code);
      continue;
    }
    if (press[BTN('key.pick')] && (pickFits() || G.tom.inCar)) {
      onKey('Tab'); // the pick, or the pick while driving (the driving yard's drill list)
      continue;
    }
    if (press[BTN('key.pause')]) {
      onKey('Escape');
      continue;
    }
    if (press[BTN('key.ledger')]) {
      onKey('KeyL');
      continue;
    }
    const c = actContext();
    if (c === 'car' && press[BTN('key.car_horn')]) onKey('KeyH'); // the horn (game/cars.js)
    // the strike's button: a tap strikes, held a heavy, on foot as in a fight (verb book key.strike, key.strike_heavy;
    // CS-01: there is no fight mode to be in first); in a front-up it steps it on; there is no finish in stage 1 (RT2-11, light)
    const sq = BTN('key.strike'),
      strikes = () => {
        if (press[sq]) padWas.sq = G.played; // begun here, not under a menu the same button closed
        if (!held(sq) && padWas.sq != null) {
          const heldS = G.played - padWas.sq;
          padWas.sq = null;
          doAct(heldS * 1000 > RULES.ladder.heavyWhenHeldRealMilliseconds ? 'heavy blow' : 'strike');
        }
        if (padWas.r2Hit) doAct('kick or heavy'); // RT, with the stick back the kick (verb:strike)
      };
    if (c === 'foot') strikes();
    if (c === 'fronting' || c === 'fight') {
      if (c === 'fronting') {
        if (press[sq]) doAct('step it up');
        if (press[BTN('key.grab')]) doAct('grab him');
        if (padWas.r2Hit) doAct('heavy blow'); // B4f: he strikes first
        padWas.sq = null;
      } else {
        strikes();
        const l2 = value(BTN('key.weapon_draw')) > 0.5;
        if (l2 && !padWas.l2) doAct('weapon out');
        padWas.l2 = l2;
        if (press[BTN('key.grab')]) doAct('grab what is to hand');
      }
      if (press[BTN('key.use')]) doAct('use'); // CS-08: talk to the man pinned to a wall
      if (press[BTN('key.recentre')]) doAct('re-centre the camera');
      continue;
    }
    for (const [b, act] of PAD_ACTS[c] || []) if (press[b] && !['pick', 'pause', 'the Ledger', 'run', 'walk slowly', 'wait', 'stand about', 'the watch', 'torch', 'how things stand', 'handbrake', 'horn', 'look behind', 'the pick while driving'].includes(act)) doAct(act);
  }
  padCheckSync(pads);
  if (!seen && (pad.x || pad.y || pad.cx || pad.cy || pad.gas || pad.brake || pad.hb || pad.rear)) {
    // the pad has gone: nothing is held
    pad.x = pad.y = pad.cx = pad.cy = pad.gas = pad.brake = 0;
    pad.hb = pad.rear = pad.run = false;
  }
}
// ---------- the measures screen ----------
function openMeasures() {
  prevPanel = ui.modal === 'end' ? 'end' : null;
  panel(measuresHTML(), 'measures');
  const out = document.getElementById('mjson'),
    exp = document.getElementById('mexport'),
    cp = document.getElementById('mcopy'),
    say = (t) => {
      const m = document.getElementById('mmsg');
      if (m) m.textContent = t;
    },
    showText = () => {
      out.value = JSON.stringify(measures(), null, 2);
      out.classList.remove('hidden');
      return out.value;
    };
  // A page here may not start a download itself: the host's save door is asked for, and the text can always be copied.
  hostDownloads().then((door) => {
    if (door || ui.modal !== 'measures' || !exp.isConnected) return;
    exp.classList.add('hidden');
    showText();
    say('This view cannot save a file. The JSON is below: copy it.');
  });
  exp.onclick = async () => {
    const text = showText(),
      door = await hostDownloads();
    if (!door) return say('This view cannot save a file. The JSON is below: copy it.');
    try {
      await door.save({ filename: 'ledger-measures.json', data: text });
      say('Saved as ledger-measures.json.');
    } catch (e) {
      say(saveFault(e) + ' The JSON is below.');
    }
  };
  cp.onclick = () => {
    const text = showText();
    out.select();
    copyText(text).then((ok) => say(ok ? 'Copied.' : 'Select the text below and copy it.'));
  };
}
// Copy from a click. True when the browser took it.
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    return false;
  }
}

// ---------- the files published beside the page ----------
const fileSay = (t) => {
  const m = document.getElementById('fmsg');
  if (m) m.textContent = t;
};
async function openFiles() {
  if (ui.modal !== 'files' && ui.modal !== 'file') prevPanel = ui.modal === 'end' ? 'end' : null;
  panel(filesHTML(), 'files');
  await loadFileList();
  if (ui.modal !== 'files') return;
  panel(filesHTML(), 'files');
  const door = await hostDownloads(),
    zip = document.getElementById('fzip');
  if (door && zip && ui.modal === 'files') zip.classList.remove('hidden');
}
async function openFile(path) {
  fileSay('Reading ' + path + '...');
  try {
    const text = await readFile(path);
    if (ui.modal !== 'files' && ui.modal !== 'file') return;
    panel(fileHTML(path, text), 'file');
    const door = await hostDownloads(),
      save = document.getElementById('fsave');
    if (door && save) save.classList.remove('hidden');
  } catch (e) {
    fileSay('Could not read it here: ' + (e.message || e));
  }
}
function copyFile() {
  copyText(FILES.text).then((ok) => {
    if (!ok) {
      const pre = document.getElementById('ftext');
      if (pre) getSelection().selectAllChildren(pre);
    }
    fileSay(ok ? 'Copied.' : 'The text is selected: copy it with your own keys.');
  });
}
async function saveFile() {
  const door = await hostDownloads(),
    f = entryOf(FILES.shown);
  if (!door || !f) return fileSay('Saving is not available in this view. Copy the text instead.');
  try {
    const name = saveName(f.as);
    await door.save({ filename: name, data: FILES.text });
    fileSay('Saved as ' + name + '.');
  } catch (e) {
    fileSay(saveFault(e));
  }
}
async function saveZip() {
  const door = await hostDownloads();
  if (!door) return fileSay('Saving is not available in this view. Read or copy the files one at a time.');
  try {
    const zip = await sourceZip((i, n) => fileSay(`Gathering the files: ${i} of ${n}`));
    fileSay('Ready. Confirm the save.');
    await door.save({ filename: 'ledger-source.zip', data: zip });
    fileSay('Saved as ledger-source.zip.');
  } catch (e) {
    fileSay(e && e.code ? saveFault(e) : 'Could not gather the files: ' + ((e && e.message) || e));
  }
}
function bindPlaytest() {
  document.querySelectorAll('[data-pt]').forEach((el) => {
    el.oninput = () => {
      G.story.playtest = G.story.playtest || [];
      G.story.playtest[+el.dataset.pt] = el.value;
    };
    el.onchange = () => saveNow(false);
  });
}
async function copyReport() {
  const txt = reportText(),
    ta = $('report'),
    msg = $('copied');
  if (ta) {
    ta.classList.remove('hidden');
    ta.value = txt;
    ta.style.minHeight = '160px';
    ta.focus();
    ta.select();
  }
  try {
    await navigator.clipboard.writeText(txt);
    if (msg) msg.textContent = 'Copied. Paste it back into the chat.';
  } catch (e) {
    if (msg) msg.textContent = 'Select all in the box above and copy it by hand.';
  }
}

// ---------- labs (6.11.1, 6.11.2; the walking lab's five drills) ----------
const LAB_VISIBLE = true; // his builds show the Labs entry; the friends' build and release hide it (6.11.1 Test S, at B9)
const LAB_FEEL = (drill) => (drill.feel_rows || []).map((id) => LAB.feel_rows.find((r) => r.id === id)).filter(Boolean);
function labBar() {
  if (!labEl) {
    labEl = document.getElementById('labbar');
    if (!labEl) {
      labEl = document.createElement('div');
      labEl.id = 'labbar';
      labEl.setAttribute('data-door', 'panel');
      labEl.style.cssText = 'position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:40;background:rgba(18,14,10,.86);color:#f2ead6;font:16px/1.35 sans-serif;padding:6px 14px;border:1px solid #b9a57a;border-radius:3px;max-width:90vw;text-align:center;display:none';
      document.body.appendChild(labEl);
    }
  }
  return labEl;
}
onDevice(() => labDraw()); // B3b: the banner's cue in the pad's own words, at the change
// each lab's own Reset (PC2 fix 5): the driving yard's, the Fight ring's (B-249: Y is the grab there) or the walking lab's
const labResetOf = (l) => (l.drive ? LAB.drive_yard.reset : l.fight ? LAB.fight_ring.reset : LAB.reset);
function labDraw() {
  const el = labBar();
  if (!lab || !lab.drill) { el.style.display = 'none'; return; }
  const cue = lab.drive ? driveCue(lab) : labCue(lab, G.tom, G.weather.wet);
  const html = labBarHTML(lab.drill, cue, lab.done, labResetOf(lab));
  if (el.dataset.html === html && el.style.display !== 'none') return;
  el.dataset.html = html;
  el.innerHTML = html;
  el.style.display = 'block';
}
// PC2 fix 9: a start on the street that overlaps something solid (the map's buildings and street things, at his body's
// radius) moves to the nearest clear place, searched in rings a quarter metre apart out to three metres
function clearStart(t) {
  const r = RULES.tom.bodyRadiusMetres;
  // B2f (B-224): and the yards' drawn walls
  // B4f (Finish 3): and whatever else is drawn standing there (the Camera re-centre's start stood in a crate)
  const solid = (x, z) => walkBlocked(x, z, r) || drawnWallDepth(x, z, r) > 0 || drawnThingDepth(x, z, r) > 0;
  if (!solid(t.x, t.z)) return;
  for (let d = 0.25; d <= 3; d += 0.25)
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2, x = t.x + Math.sin(a) * d, z = t.z + Math.cos(a) * d;
      if (!solid(x, z)) {
        t.x = x;
        t.z = z;
        return;
      }
    }
}
function placeLabStart(drill, was = null) {
  // B2f (O10, B-222): was, for a Reset, is where he stood before it (read before newWeek renews him), so a Reset that
  // hardly moves him need not cut the camera
  G.story.phase = 'play';
  G.t = drill.start.hour * 60;
  clock().set(tickOfMinute(G.t));
  Object.assign(G.weather, { kind: drill.start.kind || 'dry', rain: 0, mist: 0, wet: drill.start.wet || 0, next: 1e9, bright: false, brightUntil: null, brightFrom: null });
  const prevSpace = G.tom.space;
  if (prevSpace !== 'street' && roomExists(prevSpace)) unstandRoom(prevSpace);
  placeAll();
  const t = G.tom;
  const sp = drill.start.space && roomExists(drill.start.space) ? drill.start.space : 'street';
  t.x = drill.start.x; t.z = drill.start.y;
  if (sp === 'street') clearStart(t); // PC2 fix 9: a drill never starts him inside a post, a wall or a building
  t.ang = drill.start.ang; t.space = sp; t.inCar = false; t.v = 0; t.run = false; t.slow = false;
  t.carry = null; t.hurt = 0; t.body = null; t.weapon = null; t.hasCoat = false; t.coat = false; t.puff = 0; t.still = 0; t.zone = '';
  G.played = 0;
  resetFootsteps(); // B-187: the same start gives the same footsteps (the step clock begins afresh)
  closePick(); // B-188: a drill's start and its Reset begin with the pick shut
  restoreHands(null);
  cam.pitch = drill.start.pitch != null ? drill.start.pitch : 0.24; cam.dist = drill.start.dist != null ? drill.start.dist : 5.4; cam.idle = 0; cam.yawV = 0;
  // B2f (O10, B-222; 6.11.2): a Reset that leaves him in the space he stood in (the street, or the same built room)
  // within the camera's own arm of where he stood does not cut the camera round him (a cut moved it 5.6 to 7.0 m in
  // one step while he hardly moved): it swings onto the start's heading by the re-centre's own ease (PC2 fix 10)
  // while it eases in to the start's arm. A fresh start, a Reset into another space or from the wheel, or one
  // carrying him further than the arm, cuts as before.
  const swing = !!was && was.space === sp && !was.inCar && Math.hypot(t.x - was.x, t.z - was.z) <= cam.dist;
  if (swing) cam.recentre = true;
  else {
    cam.recentre = false;
    cam.yaw = drill.start.ang;
    snapCam();
  }
  if (sp === 'street') { t.y = groundAt(drill.start.x, drill.start.y); setInside(null); ui.roomName = null; }
  else {
    t.y = 0;
    const c = roomCentre(sp);
    setInside({ k: c ? c.k : 'office', ox: c ? c.x : t.x, oz: c ? -c.y - OLD.z : -t.z - OLD.z });
    ui.roomName = roomName(sp);
    standInRoom(sp);
  }
  for (const k in keys) keys[k] = false;
  pad.x = pad.y = pad.cx = pad.cy = pad.gas = pad.brake = 0; pad.run = false; dropHeldActs();
  resetCarMove();
  QR.stopCabSound();
  setPaused(false, 'a lab drill');
  ui.shot = false; ui.inScene = false; ui.sceneEndedAt = null;
  if (rooms.lockDoor) rooms.lockDoor.visible = false;
  show('hud', true); show('touch', G.settings.touch); show('title', false);
  lab = newLabRun(drill);
  G.lab = lab;
  labDraw();
}
function startLabDrill(id) {
  const drill = LAB.drills.find((d) => d.id === id);
  if (!drill) return;
  initAudio();
  titleMenu([], false);
  if (ui.modal) closePanel();
  clearTraffic();
  newWeek();
  gameLoaded();
  placeLabStart(drill);
}
function resetLabDrill() {
  if (!lab || !lab.drill) return false;
  const drill = lab.drill;
  const was = { x: G.tom.x, z: G.tom.z, space: G.tom.space, inCar: G.tom.inCar }; // B2f (B-222): before newWeek renews him
  if (lab.fight) {
    startFightScene(lab.fight.id); // B4: the Fight ring's Reset is its scene's own start, the man with it
    return true;
  }
  newWeek();
  gameLoaded();
  clearTraffic();
  // B2 (B-197): the Driving yard's Reset is its own start, the cab back at the yard's start with Frank at the wheel
  if (lab.drive) placeDriveStart(drill);
  else placeLabStart(drill, was);
  return true;
}
// B4 (6.11.1 LAB-FIGHT; 1.3.1 1.3.2 1.3.4 CS-13): a Fight ring scene. Frank stands at the scene's start on the yard's
// open hardstanding and the ring's man (a man of the town, data/labs.json fight_ring.man) stands where the scene puts
// him, as the walking lab puts Frank at a drill's start (B-239). The fight is the town's own (src/fight.js), stepped
// as in the street; its record (F.tele) starts afresh at the scene's start.
function startFightScene(id) {
  const scene = (FIGHT_RING.scenes || []).find((d) => d.id === id);
  if (!scene) return;
  initAudio();
  titleMenu([], false);
  if (ui.modal) closePanel();
  clearTraffic();
  newWeek();
  gameLoaded();
  const drill = { ...scene, start: { ...FIGHT_RING.start, ...(scene.start || {}) }, goals: [] };
  placeLabStart(drill);
  const t = G.tom,
    m = scene.man,
    P = G.people[FIGHT_RING.man.id];
  if (P && m) {
    // he stands m.ahead_m along Frank's facing, turned to face Frank (calm) or along it (his back to Frank)
    P.x = t.x + Math.sin(t.ang) * m.ahead_m;
    P.z = t.z + Math.cos(t.ang) * m.ahead_m;
    P.ang = m.faces === 'away' ? t.ang : t.ang + Math.PI;
    P.space = 'street';
    P.gone = false;
    P.awake = true;
    P.down = false;
    P.dead = false;
    P.hurt = 0;
    P.body = null; // nor any harm in any part of him (src/body.js)
    P.weapon = m.weapon || null; // CS-08: what the scene puts in his hand, or nothing
    P.moving = false;
    P.route = null;
    P.goalKey = '';
    P.override = null;
    P.state = 'idle';
    P.react = null;
    P.reactT = 0;
    P.hold = true; // the ring is outside the town's routines: he stays on his spot until the fight moves him
    P.ring = true;
  }
  lab.fight = scene;
  fightLabStart();
}
// B2 (6.11.1; 1.2.1 1.2.2 4.6.1 INV-26 verb:drive): the Driving yard opens on the cab, Frank at the wheel, on open
// level ground in the map's frame. The cab is the game's one cab (G.car); its physics is the study's Vehicle.
// B3 (6.11.3): a drill's own start; Fare stop starts Frank on foot at the cab's door (start.on_foot).
function placeDriveStart(drill) {
  const st = drill.start;
  G.story.phase = 'play';
  G.t = st.hour * 60;
  clock().set(tickOfMinute(G.t));
  Object.assign(G.weather, { kind: st.kind || 'dry', rain: 0, mist: 0, wet: st.wet || 0, next: 1e9, bright: false, brightUntil: null, brightFrom: null });
  const prevSpace = G.tom.space;
  if (prevSpace !== 'street' && roomExists(prevSpace)) unstandRoom(prevSpace);
  placeAll();
  const t = G.tom,
    c = G.car,
    foot = st.on_foot || null;
  c.x = st.x;
  c.z = st.y;
  c.ang = st.ang;
  c.v = 0;
  c.lights = false;
  c.keys = true;
  c.dmg = 0;
  if ('qr' in c) delete c.qr;
  t.y = 0;
  t.space = 'street';
  if (foot) {
    t.x = foot.x;
    t.z = foot.y;
    t.ang = foot.ang != null ? foot.ang : st.ang;
    t.inCar = false;
  } else {
    t.x = c.x;
    t.z = c.z;
    t.ang = c.ang;
    t.inCar = true;
  }
  t.v = 0;
  t.run = false;
  t.slow = false;
  t.carry = null;
  t.hurt = 0;
  t.body = null;
  t.weapon = null;
  t.hasCoat = false;
  t.coat = false;
  t.puff = 0;
  t.still = 0;
  t.zone = 'the yard'; // PC2-2: a knock in the yard is told as on the yard (empty, the notice read "something on .")
  G.played = 0;
  resetFootsteps();
  closePick();
  resetCarMove();
  restoreHands(null);
  setInside(null);
  ui.roomName = null;
  cam.yaw = foot ? t.ang : c.ang;
  cam.pitch = 0.24;
  cam.dist = 5.4;
  snapCam();
  for (const k in keys) keys[k] = false;
  pad.x = pad.y = pad.cx = pad.cy = pad.gas = pad.brake = 0;
  pad.run = false;
  pad.hb = false;
  dropHeldActs();
  lab = newDriveRun(drill);
  lab.drive = true;
  G.lab = lab;
  initYardTake(); // 1.2.10: the yard's parked cars, fresh at every start and Reset
  initYardBoot(); // GV-01: the boot shut and empty, the box on the ground
  driveLabStart(c);
  cabCamReset(QR.CAB.veh, camera, cam);
  yardCam = t.inCar ? c : null; // the chase camera is on the cab he sits in (on foot at Fare stop: his own camera)
  setPaused(false, 'a lab drill');
  ui.shot = false;
  ui.inScene = false;
  ui.sceneEndedAt = null;
  if (rooms.lockDoor) rooms.lockDoor.visible = false;
  show('hud', true);
  show('touch', G.settings.touch);
  show('title', false);
  labDraw();
}
function startDriveDrill(id) {
  const drill = (LAB.drive_drills || []).find((d) => d.id === id);
  if (!drill) return;
  initAudio();
  titleMenu([], false);
  if (ui.modal) closePanel();
  clearTraffic();
  newWeek();
  gameLoaded();
  placeDriveStart(drill);
}
// B2's Driving yard entry (frozen cab.mjs): opens on the cab at the yard's start; Tab opens the six drills list
function startDriveYard() {
  const drill = LAB.drive_yard;
  if (!drill) return;
  initAudio();
  titleMenu([], false);
  if (ui.modal) closePanel();
  clearTraffic();
  newWeek();
  gameLoaded();
  placeDriveStart(drill);
}
function openLabPause() {
  if (!lab || !lab.drill) return;
  const drill = lab.drill;
  let noteText = '';
  try {
    const raw = localStorage.getItem(LAB.notes_key_prefix + drill.id);
    if (raw) { const r = JSON.parse(raw); if (r && typeof r.text === 'string') noteText = r.text; }
  } catch (e) { /* no storage */ }
  panel(drillPauseHTML(drill, noteText), 'labpause');
}
function labNoteTyped(e) {
  if (ui.modal !== 'labpause' || !lab || !lab.drill) return;
  const box = document.querySelector('[data-door="notes"]');
  if (!box || document.activeElement !== box) return;
  let ch = null;
  if (/^Key[A-Z]$/.test(e.code)) ch = e.code.slice(3).toLowerCase();
  else if (e.code === 'Space') ch = ' ';
  else if (e.code === 'Backspace') ch = 'back';
  if (ch === null) return;
  if (ch === 'back') box.value = box.value.slice(0, -1);
  else box.value += ch;
  const rec = {
    drill: lab.drill.id, build: BUILD_ID, date: new Date().toISOString(),
    feelRows: LAB_FEEL(lab.drill).map((r) => ({ key: r.id, label: r.label, value: r.value, unit: r.unit, source: r.source })),
    text: box.value,
  };
  try { localStorage.setItem(LAB.notes_key_prefix + lab.drill.id, JSON.stringify(rec)); } catch (err) { /* no storage */ }
  e.preventDefault();
}
function showTitle() {
  const items = [];
  if (saveInfo)
    items.push({
      t: saveInfo.ended
        ? 'See how the week ended'
        : `Continue: ${['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][Math.floor(saveInfo.t / 1440) % 7] || 'the week'}`,
      act: 'cont',
    });
  items.push(
    // B3b: the title is New game or Continue, Load, Labs, Settings, Credits, Quit; the old prototype's How the town
    // watches, Subtitles (Settings holds them), Design notes and Source and files are gone from it
    { t: 'New game', act: 'new', alt: !!saveInfo },
    ...(saveInfo ? [{ t: LOAD_GAME, act: 'saves', arg: 'load', alt: 1 }] : []),
    ...(LAB_VISIBLE ? [{ t: 'Labs', act: 'labs', alt: 1 }] : []),
    { t: 'Settings', act: 'titlesettings', alt: 1 },
    { t: 'Credits', act: 'titlecredits', alt: 1 },
    { t: 'Quit', act: 'quit', alt: 1 },
  );
  // AX-09: read menus aloud is offered on the first menu, until it is answered here or set in Settings. It
  // stands last, so the title's first item (Continue, or New game) is the one a first Enter takes, as before.
  const offer = narrationOffer();
  // It is drawn in the title's lower corner, out of the column, so the menu is no taller for it.
  if (offer && !G.settings.readAsked) items.push({ t: offer.text, act: 'readoffer', alt: 1, cls: 'offer' });
  titleMenu(items, true);
  // with the switch on the first item is in hand as the title comes up, so it is said without a key first
  if (G.settings.readMenus && !ui.modal) {
    const first = document.querySelector('#tmenu button');
    if (first) first.focus();
  }
}
// ---------- 6.4, AX-07: the save and load screens ----------
// Save game (from the pause menu): the eight slots; an empty one is saved into at once, a filled one asks first.
// Load game (from the pause menu and the title): the three autosaves and the filled slots; in play it asks first,
// since what was done since the last save is lost. Delete asks first. Back goes one level up (the pause menu or
// the title). All by keys alone: the arrows move, Enter takes the one in hand, and No is in hand at a question.
const LOAD_GAME = LOAD_TITLE; // data/ui-text.json: the title's Load game and the pause menu's are the same words
const SAVESCREEN = { mode: 'save', ask: null };
// the place on a save's line (data/ui-text.json save_slots.place_source): the room he is in, else the nearest
// street name plate of the map (game/mapwalk.js PLATES)
function placeNow() {
  const t = G.tom;
  if (t.space !== 'street' && ui.roomName) return ui.roomName;
  let best = '',
    bd = Infinity;
  for (const q of PLATES) {
    const d = Math.hypot(q.x - t.x, q.y - t.z);
    if (d < bd) {
      bd = d;
      best = q.text;
    }
  }
  return best || t.zone || '';
}
SAVES.facts = () => ({
  place: placeNow(),
  rung: rungWords(G.x && G.x.rise && G.x.rise.rung ? G.x.rise.rung : 1, 'Frank'),
});
function openSaves(mode, note) {
  SAVESCREEN.mode = mode;
  SAVESCREEN.ask = null;
  panel(savesHTML(mode, listSaves(), note), 'saves');
}
function savePick(arg) {
  const [kind, num] = String(arg).split(':'),
    n = +num,
    list = listSaves(),
    row = (kind === 'auto' ? list.autos : list.slots).find((r) => r.n === n);
  if (SAVESCREEN.mode === 'save') {
    if (kind !== 'slot') return;
    if (row && row.meta) return saveAsk('replace', 'slot', n);
    return saveInto(n);
  }
  if (!row || !row.meta || row.meta.bad) return;
  if (G.story.phase === 'title') return loadSaved(savedText(kind, n));
  saveAsk('load', kind, n);
}
function saveAsk(what, kind, n) {
  SAVESCREEN.ask = { what, kind, n };
  panel(confirmHTML(what, kind === 'auto' ? SAVE_WORDS.auto(n) : SAVE_WORDS.slot(n)), 'saves');
}
function saveYes() {
  const a = SAVESCREEN.ask;
  SAVESCREEN.ask = null;
  if (!a) return openSaves(SAVESCREEN.mode);
  if (a.what === 'replace') return saveInto(a.n);
  if (a.what === 'delete') {
    deleteSlot(a.n);
    return openSaves(SAVESCREEN.mode);
  }
  return loadSaved(savedText(a.kind, a.n));
}
function saveInto(n) {
  const ok = saveToSlot(n, pictureNow());
  openSaves('save', ok ? SAVE_WORDS.saved : 'Could not save here.');
}
// A slot's picture: the view as it stands, drawn now and read small (data/ui-text.json save_slots.picture).
const PIC_W = num('tech.save_picture_width_px'),
  PIC_Q = num('tech.save_picture_quality');
let picCv = null;
function pictureNow() {
  if (window.LEDGER_NORENDER) return null;
  try {
    const src = gfx().renderer.domElement;
    if (!src || !src.width) return null;
    frame(0, pictureTime(), drawCostS > 0 ? drawCostS : undefined);
    if (!picCv) picCv = document.createElement('canvas');
    picCv.width = PIC_W;
    picCv.height = Math.max(1, Math.round((PIC_W * src.height) / src.width));
    picCv.getContext('2d').drawImage(src, 0, 0, picCv.width, picCv.height);
    return picCv.toDataURL('image/jpeg', PIC_Q);
  } catch (e) {
    return null;
  }
}
// One saved week put back from the save and load screen, as Continue puts the newest back.
async function loadSaved(text) {
  if (!text) return openSaves(SAVESCREEN.mode, SAVE_WORDS.corrupt);
  initAudio();
  titleMenu([], false);
  closePanel();
  let ok = false;
  await pausedWhile('loading a saved week', async () => {
    await fade(true);
    ok = loadWeek(text, undefined, true);
  });
  await fade(false);
  if (!ok) return G.story.phase === 'title' ? showTitle() : undefined;
  if (G.story.ended) showEnd();
}
let titleKey = null; // the key press during which the title last came up (see the title's key handler)
function toTitle() {
  unlock();
  if (G.tom.space !== 'street' && roomExists(G.tom.space)) unstandRoom(G.tom.space);
  QR.stopCabSound();
  resetCarMove();
  lab = null;
  G.lab = null;
  if (labEl) labEl.style.display = 'none';
  closePanel();
  titleKey = ui.keyNow || null;
  G.story.phase = 'title';
  show('hud', false);
  show('touch', false);
  setInside(null);
  ui.roomName = null;
  clearTraffic();
  G.tom.space = 'away';
  G.tom.inCar = false;
  G.t = TITLE_T;
  G.weather.next = 1e9;
  setPaused(false, 'the title screen');
  placeAll();
  findSave().then((s) => {
    saveInfo = s;
    showTitle();
  });
  showTitle();
}
function waitClick(ms) {
  return new Promise((res) => {
    let done = false;
    const fin = () => {
      if (done) return;
      done = true;
      removeEventListener('pointerdown', fin);
      removeEventListener('keydown', fin);
      res();
    };
    setTimeout(() => {
      addEventListener('pointerdown', fin);
      addEventListener('keydown', fin);
    }, 600);
    setTimeout(fin, ms);
  });
}
async function startNew() {
  initAudio();
  titleMenu([], false);
  closePanel();
  setPaused(true, 'starting a new game');
  freshTraffic();
  newWeek();
  gameLoaded();
  if (rooms.lockDoor) rooms.lockDoor.visible = true;
  bloods.forEach((b) => {
    b.visible = false;
  });
  const t = G.tom;
  // the one-shot (DESIGN 15, built to the recommended answer of QUESTIONS 4): he arrives by ferry, at the landing,
  // and walks up the quay to Quay Street. Control comes as soon as the letter is read.
  // A4: the landing is the map's own (data/map.json ferry_landing), in the map's frame (x east, z north); north is ang 0.
  t.x = RULES.game.hour1.arrivesAtMapXMetres;
  t.z = RULES.game.hour1.arrivesAtMapYMetres;
  t.ang = RULES.game.hour1.arrivesAtMapFacingRadians;
  t.y = 0;
  t.space = 'street';
  setInside(null);
  ui.roomName = null;
  cam.yaw = RULES.game.hour1.arrivesAtMapFacingRadians; // A4: the map's frame, north is 0
  cam.pitch = 0.24;
  cam.dist = 5.4;
  snapCam();
  // 0:00 the ferry comes in under a grey sky: one shot, 20 s, skippable (Escape); then control, at the foot of the gangway
  show('hud', false);
  await ferryShot();
  show('hud', true);
  show('touch', G.settings.touch);
  snapCam();
  setPaused(false, 'the new game has started');
  saveNow(false);
  autoT = 0;
  deedSeen = deedMark();
  deedDue = false;
  firstSaveNotice(); // A6: the first save says once that the game saves itself
}
const CLOCKS = [];
function addClock(name, x, y, z, ry, r) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 128;
  const tex = new THREE.CanvasTexture(cv),
    m = new THREE.Mesh(new THREE.CircleGeometry(r, 28), new THREE.MeshBasicMaterial({ map: tex }));
  m.position.set(x, y, z);
  m.rotation.y = ry;
  scene.add(m);
  CLOCKS.push({ name, x, z, cv, tex, shows: -1 });
}
function clocksStep() {
  const now = Math.floor(G.t);
  for (const c of CLOCKS) {
    if (c.shows === now) continue;
    c.shows = now;
    const g = c.cv.getContext('2d'),
      hand = (deg, len, w) => {
        const a = (deg * Math.PI) / 180;
        g.lineWidth = w;
        g.beginPath();
        g.moveTo(64, 64);
        g.lineTo(64 + Math.sin(a) * len, 64 - Math.cos(a) * len);
        g.stroke();
      };
    g.fillStyle = '#efe9d6';
    g.fillRect(0, 0, 128, 128);
    g.strokeStyle = '#1a1612';
    g.lineWidth = 6;
    g.beginPath();
    g.arc(64, 64, 58, 0, Math.PI * 2);
    g.stroke();
    for (let i = 0; i < 12; i++) hand(i * 30, 0, 0) || g.fillRect(64 + Math.sin((i * Math.PI) / 6) * 50 - 2, 64 - Math.cos((i * Math.PI) / 6) * 50 - 2, 4, 4);
    hand((((now / 60) % 12) / 12) * 360, 30, 7);
    hand((now % 60) * 6, 46, 4);
    c.tex.needsUpdate = true;
  }
}
// The one watched thing in the game: the port coming nearer from the ferry's rail. It ends by itself, or at once on Escape.
const SHOT = { on: false, t: 0, len: 0, done: null };
// D35 (his decision; BLUEPRINT-12): a short opening on later new games. The first New game in this browser
// watches the ferry come in for its whole length (game/tune/hour1.js ferryShotRealSeconds); any New game after it,
// or one begun while a saved week exists, sees the same shot run in tech.short_opening_real_s. Escape still ends
// either at once. The count of new games begun is the shell's own note in the browser's storage, beside the
// settings: it is no part of a week or of its save.
const STARTED_KEY = 'ledger.started';
function laterNewGame() {
  let n = 0;
  try {
    n = +localStorage.getItem(STARTED_KEY) || 0;
    localStorage.setItem(STARTED_KEY, String(n + 1));
  } catch (e) {
    /* storage unavailable: every opening is the first */
  }
  return n > 0 || !!saveInfo;
}
function ferryShot() {
  return new Promise((res) => {
    SHOT.on = true;
    ui.shot = true;
    SHOT.t = 0;
    SHOT.len = laterNewGame() ? num('tech.short_opening_real_s') : RULES.game.hour1.ferryShotRealSeconds;
    const skip = (e) => {
      if (e.code !== 'Escape' && e.code !== 'Enter' && e.code !== 'Space') return;
      e.stopImmediatePropagation();
      e.preventDefault();
      fin();
    };
    const fin = () => {
      if (!SHOT.on) return;
      SHOT.on = false;
      ui.shot = false;
      removeEventListener('keydown', skip, true);
      window.LEDGER_CAM = null;
      res();
    };
    SHOT.done = fin;
    SHOT.skip = skip;
    addEventListener('keydown', skip, true);
    if (G.hooks.sfx) G.hooks.sfx('ferryhorn', 0.7);
  });
}
// A load or the door's fresh world made while the shot runs ends it unanswered: the new game that was
// waiting on it never goes on, on a world that is no longer its own (B-025).
function dropShot() {
  if (!SHOT.on) return;
  SHOT.on = false;
  ui.shot = false;
  if (SHOT.skip) removeEventListener('keydown', SHOT.skip, true);
  window.LEDGER_CAM = null;
}
function ferryShotStep(dt) {
  if (!SHOT.on) return;
  SHOT.t += dt;
  const T = RULES.game.hour1,
    k = Math.min(1, SHOT.t / SHOT.len),
    e = k * k * (3 - 2 * k);
  // from out on the water in to the landing, the gangway ahead
  // A4: the shot comes in over the map's harbour toward the landing (map frame; the camera's scene-local z is
  // 3,000 minus the map's y, as core.js OLD keeps the prototype's town 3,000 m off)
  const mz = (y) => -y - OLD.z;
  window.LEDGER_CAM = [
    T.arrivesAtMapXMetres + 14 * (1 - e),
    7 - 3.5 * e,
    mz(-38 - 24 * e),
    T.arrivesAtMapXMetres,
    2.2,
    mz(-16),
    62,
  ];
  if (SHOT.t >= SHOT.len) SHOT.done();
}
// Put a saved week back: the state, then the people rebuilt around their restored memories (each mind gets its
// index again), then the room and the camera. Continue and the test hook both come through here.
// ownSeed: a player's own Continue takes the saved run's seed, so the chance still to come is the chance
// the saved week would have had. The door's restore keeps the seed its launch gave (B-009).
function loadWeek(json, phase, ownSeed = false) {
  const got = restore(json);
  if (!got) return false;
  // B2: a save made in the Driving yard carries the cab whole (the study's state and G.car's); put both back
  const inDriveLab = !!(lab && lab.drill && lab.drive);
  // B3 (1.2.10): and the yard's parked cars as the save left them, with the one he sat in, before the study's car
  // state goes back to the car he was driving
  if (inDriveLab) yardRestore(G.car && G.car.yard);
  if (G.car && 'yard' in G.car) delete G.car.yard;
  if (inDriveLab) restoreDriveCab(drivenCar(), G.car && G.car.qr);
  if (inDriveLab && G.car && 'qr' in G.car) delete G.car.qr;
  // whatever was running on the world this load replaces is dropped: a talk in hand, a written scene and its
  // line, the game's own timers, any box left open (before this the scene's box stayed up after a load and
  // its code went on, on the loaded world); then the lines on the page go back as the save held them (B-025)
  if (ui.modal === 'ledger') closeLedger(); // the Ledger first: it may lie over a talk or a written line
  dropShot();
  dropTalk();
  dropScenes();
  if (ui.modal) closePanel();
  setPaused(false, 'a saved week was loaded');
  restoreWords(got.timers && got.timers.words);
  restoreTraffic(got.traffic); // the cars and buses back on their routes, the timers where they stood
  initPeople();
  unpackPeople(got.people, [...G.named, ...G.crowd]); // everyone back where the save left them, mid-walk and all
  restoreFight(got.fight); // B4: and the fight they were in, or none, with these people and never the old ones
  gameLoaded();
  // the clock and every stream of chance go back last: whatever the load drew while making people is undone
  if (hasClock()) {
    const c = got.clock || { tick: tickOfMinute(G.t), draws: {} };
    if (ownSeed && Number.isInteger(c.seed) && c.seed >>> 0 !== seedNow()) installClock(c.seed);
    restoreClock(c);
  }
  // The counters kept beside the world (the story's, the shell's own, the use key's rest) and the view go back
  // whatever the phase. Before this a hand-over save made at the title came back without them: restored while
  // something ran, a save taken later at the title held other counters, and another camera, than its twin's
  // (the counters found in attempt 1, slice 4; the view by the same probe once the counters were mended).
  const countersBack = () => {
    deedSeen = deedMark(); // 7.8: the loaded week's deeds are in its save already
    deedDue = false;
    // the use key's rest after a scene is counted from the seconds played, which a load sets back: a mark left
    // from before the load would stop the same key at the same moment after it (found by the walking probe)
    ui.sceneEndedAt = got.timers && Number.isFinite(got.timers.sceneEnded) ? got.timers.sceneEnded : null;
    if (got.timers) {
      // the counters kept beside the world go back too, so the street speaks at the same moments after a load
      restoreStoryTimers(got.timers.story);
      if (Number.isFinite(got.timers.slow)) slowT = got.timers.slow;
      if (Number.isFinite(got.timers.auto)) autoT = got.timers.auto;
      deedDue = !!got.timers.deed; // 7.8: a deed whose save was still due when the week was saved (absent before A6: none)
      if (Number.isFinite(got.timers.unheld)) unheldPause = got.timers.unheld;
    }
  };
  if (phase === 'title') {
    // a hand-over save made at the title (the door's): the same world, still at the title
    G.story.phase = 'title';
    restoreHands(got.view); // where the camera looked and how his feet carried him are in the save too
    countersBack();
    showTitle();
    return true;
  }
  G.story.phase = 'play';
  const t = G.tom,
    r = ROOMS[t.space];
  if (r) {
    setInside(r);
    ui.roomName = r.name;
    cam.yaw = Math.PI;
    cam.pitch = 0.62;
    cam.dist = 6.4;
  } else if (roomExists(t.space)) {
    // A4: a room of the map's town; its light and its name are the room's own
    const c = roomCentre(t.space);
    setInside({ k: c ? c.k : 'office', ox: c ? c.x : t.x, oz: c ? -c.y - OLD.z : -t.z - OLD.z });
    ui.roomName = roomName(t.space);
    cam.yaw = Math.PI;
    cam.pitch = 0.62;
    cam.dist = 6.4;
  } else {
    t.space = 'street';
    setInside(null);
    ui.roomName = null;
    const c = inDriveLab ? drivenCar() : G.car;
    if (inDriveLab) {
      // B2: in the Driving yard he stays at the wheel, the car where the save left it (B3: the cab or the one he took)
      t.inCar = true;
      t.x = c.x;
      t.z = c.z;
      t.ang = c.ang;
      t.v = Math.abs(c.v);
      t.y = 0;
    } else if (Math.hypot(t.x - c.x, t.z - c.z) < RULES.tom.cabBodyRadiusMetres) {
      // Round 6 (ER-SAVE-02, ER-CORE-01): a week saved at the wheel comes back with Tom on his feet (a save holds no
      // fare and no traffic). He is put at the cab's door, not inside its body where no step would get him out.
      const [ex, ez] = exitPoint();
      t.x = ex;
      t.z = ez;
    }
  }
  // the camera looks where it looked at the save and his feet carry him as they did, so the same keys walk
  // Frank the same way after a load
  restoreHands(got.view);
  countersBack();
  if (inDriveLab) {
    cabCamReset(QR.CAB.veh, camera, cam);
    yardCam = drivenCar();
  }
  snapCam();
  if (rooms.lockDoor) rooms.lockDoor.visible = !G.story.ended;
  show('hud', true);
  show('touch', G.settings.touch);
  return true;
}
async function continueWeek() {
  if (!saveInfo) return;
  initAudio();
  titleMenu([], false);
  setPaused(true, 'loading a saved week');
  await fade(true);
  if (!loadWeek(saveInfo.json, undefined, true)) {
    await fade(false);
    return showTitle();
  }
  setPaused(false, 'the saved week is loaded');
  await fade(false);
  if (G.story.ended) showEnd();
}
function showEnd() {
  unlock();
  G.story.phase = 'end';
  panel(endHTML(), 'end');
  bindPlaytest();
  fade(false);
}

// ---------- the fixed step (8.11.2; TECH-PLAN 5) ----------
// Logic runs only in whole steps of 1/60 s. A frame banks its elapsed time and spends it in whole steps, at
// most five a frame. The shell times each step for the tick log; no outcome reads that time.
const TITLE_T = num('title.shows_game_minute'); // the title's evening, as the prototype set it (data/tune.json)
const stopwatch = () => performance.now();
const BANK = createBank();
const JOBS = createJobQueue(stopwatch);
// The parts of a logic step, for the trace of spikes (TP-01). The shell laps its stopwatch after each part and
// hands the laps to the tick log, which keeps them only for a slow step. The laps are read for the log alone.
const STEP_PARTS = ['the job queue', 'the page (shot, clocks, timers, boxes)', 'the once-a-second work', "Frank's own step", 'people and the clock', 'the story', 'the systems (the town in them)', 'fights', 'traffic', 'the autosave', 'the camera', 'what people see', 'gossip and fading memories'];
const [P_JOBS, P_PAGE, P_SECOND, P_FRANK, P_PEOPLE, P_STORY, P_SYSTEMS, P_FIGHT, P_TRAFFIC, P_SAVE, P_CAMERA, P_SEE, P_TALK] = STEP_PARTS.map((_, i) => i);
// the world step's own laps (clock.js simStep): the clock, the weather and people's steps and paths; what they see; the gossip and the fading
const SIM_LAP = { people: P_PEOPLE, see: P_SEE, talk: P_TALK };
const LAPS = new Float64Array(STEP_PARTS.length);
let lapAt = 0,
  worldStepsRun = 0,
  worstWorldMs = 0;
function lap(part) {
  const now = stopwatch();
  LAPS[part] += now - lapAt;
  lapAt = now;
  return now;
}
const TICKLOG = createTickLog(num('tech.tick_log_keep_ticks'), STEP_PARTS);
const FRAMELOG = createTickLog(num('tech.tick_log_keep_ticks'));
Object.defineProperty(G, 'perfLog', { value: TICKLOG, enumerable: false }); // never saved: the save writes its own list of keys
townStopwatch(stopwatch);
passStopwatch(stopwatch);
simStopwatch((which) => lap(SIM_LAP[which]));
let stepped = false,
  frames = 0;
let yardCam = null; // B3: the car the Driving yard's chase camera was last set behind (null while he is on foot)
let LOGIC_STEPS = 0; // logic steps since launch (B3: the drive log's step and the door's counter read the same number)
let stepsSinceDraw = 0; // logic steps since the last drawn frame: with none, the picture drawn is still the true one
function fixedStep() {
  stepsSinceDraw++;
  LOGIC_STEPS += 1;
  QR.setLogicStep(LOGIC_STEPS);
  const t0 = stopwatch();
  LAPS.fill(0);
  lapAt = t0;
  worldStepsRun = 0;
  worstWorldMs = 0;
  holdSounds(); // a sound the step asks for is made by the page when the step has ended (audio.js)
  try {
    JOBS.due(clock().tick);
    lap(P_JOBS);
    logic(STEP_SECONDS);
    fightSoundsStep(STEP_SECONDS); // B-250: fight rows end when their length has passed on the game's clock
    JOBS.work();
    lap(P_JOBS);
    const town = JOBS.close() + townSpentMs();
    TICKLOG.note(stopwatch() - t0, town, LAPS, worldStepsRun, worstWorldMs, G.t, slowestPass());
  } finally {
    // the page's work after the step, timed apart and kept in the trace: the frame pays for it, the logic step does not
    const s0 = stopwatch(),
      made = makeHeldSounds(stepped);
    if (made) TICKLOG.noteAfter('sounds', stopwatch() - s0, made, G.t);
    const b0 = stopwatch(),
      bodies = makeSpareBodies(); // the next car's body, made ready outside the step (drive.js)
    if (bodies) TICKLOG.noteAfter('car bodies', stopwatch() - b0, bodies, G.t);
    // C5 (5.12.2): eye adaptation moves with the step clock. When the camera's space has just changed, its measure
    // is of the place left; on the stepped clock, where frames rest, the picture is drawn now so the new place is
    // measured at once (on the real clock the frame after this step does it).
    const k0 = stopwatch();
    const lookWants = lookStep();
    // B-186: in a lab drill the eye measures at the ordinary stepped rate (look.stepped_measure_s, drawn when the
    // steps are presented); the room-flip burst of measure pictures inside the step is not drawn there. The drill's
    // own light and place are fixed by its start, and each such picture held the page's thread long enough to starve
    // the harness's 20 ms mix() sampler during the drill's door sound.
    if (lookWants && stepped && !window.LEDGER_NORENDER && G.story.phase === 'play' && !(lab && lab.drill)) {
      lookMeasureFrame(() => {
        syncActors(0, camera);
        frame(0, pictureTime(), drawCostS > 0 ? drawCostS : undefined);
      });
      stepsSinceDraw = 0;
      lastDrawEnd = performance.now();
      TICKLOG.noteAfter('look', stopwatch() - k0, 1, G.t);
    }
  }
}
// C5b (B-152): on the stepped clock the eye measures by the step count alone. When the steps are presented and the
// look's own gap has passed, the picture is drawn once for the measure, outside the logic step's time. A cut found
// there (the view or the light was set) leaves that picture exposed for the place left, so it is drawn once more.
// C5b (B-164): the picture's own time (the rain's fall, the water's run, the gulls' rounds, a lamp's flicker). On
// the real clock it adds each drawn frame's length. On the stepped clock, in play, it is the game clock's own
// count of real seconds (his clock: 120 real seconds a game hour), so the same steps draw the same picture on any
// machine and at any frame rate. The title, where no game time passes, keeps the frame's.
const pictureTime = () => (stepped && G.story.phase !== 'title' ? G.t * TICKS_PER_GAME_MINUTE * STEP_SECONDS : time);
function lookAfterSteps() {
  if (!stepped || window.LEDGER_NORENDER || G.story.phase !== 'play' || !lookStepDue()) return;
  const draw = () => {
    syncActors(0, camera);
    frame(0, pictureTime(), drawCostS > 0 ? drawCostS : undefined);
  };
  if (lookMeasureFrame(draw)) draw();
  stepsSinceDraw = 0;
  lastDrawEnd = performance.now();
}
// What the page shows after the steps: the words, and FAULTS when there are any.
const BUILD_ID = typeof __LEDGER_BUILD__ === 'string' ? __LEDGER_BUILD__ : '0000000';
let faultList = null;
function present() {
  if (!faultList) faultList = gameHook().faults;
  showFaults(faultList);
  // On the stepped clock the frame loop no longer runs the words every frame: after the door's steps the
  // words on the page (prompts, bubbles, the clock, subtitles' ends) are brought up to date here, so a read
  // of the screen straight after a tick sees this tick's words.
  if (stepped && G.story.phase !== 'title') hud(0);
  lookAfterSteps();
}
// The launch's width and height: the window is asked to take that size (a desktop window does; a tab keeps
// its own) and the picture is fitted to whatever window there is.
// A4: a map point (x east, y north, up) to where it stands on the page, 0 to 1 each way, or null when it is behind
// the camera or outside the frame. The door's places and road cues are what a player sees, never a world position.
const screenOfMap = (mx, up, my) => {
  const v = new THREE.Vector3(mx, up, -my).project(camera);
  if (v.z > 1) return null;
  const x = (v.x + 1) / 2,
    y = (1 - v.y) / 2;
  if (!(x >= 0 && x <= 1 && y >= 0 && y <= 1)) return null;
  return { x: +x.toFixed(3), y: +y.toFixed(3) };
};
// A6 (L5, R18; 9.13.3's experience pass): a cue is of this step's view. The camera's place and turn are set every
// logic step (player.js stepCamera), but its matrix was brought up to date only when a frame was drawn, and on the
// stepped clock frames are drawn by the machine's clock: a cue read between two frames saw the last step's turn,
// one read just after a frame saw this step's. The S01 walk then steered a step differently now and then (8,950
// steps to Mickey's door, or 8,960 on a busy machine: test/builder/a6_continue_probe.mjs), so the same seed and the
// same keys did not always give the same walk. The cue now brings the matrix up to date itself.
const viewNow = () => camera.updateMatrixWorld();
function placesCue() {
  viewNow();
  const t = G.tom,
    out = [];
  const put = (text, kind, x, y, up) => {
    const d = Math.hypot(x - t.x, y - t.z);
    if (d > 80) return;
    const at = screenOfMap(x, groundAt(x, y) + up, y);
    if (!at) return;
    out.push({ text, kind, at, band: d < 15 ? 'near' : d < 40 ? 'middle' : 'far', lit: false });
  };
  for (const q of SIGNS) put(q.text, 'sign', q.x, q.y, 3.4); // the fascia's height in the kit (kit.parade.ground_m)
  for (const q of PLATES) put(q.text, 'name_plate', q.x, q.y, 2.5);
  return out.slice(0, 200);
}
function sizeTo(w, h) {
  G.settings.layout = w + ' x ' + h;
  onSetting('layout');
  resize(false);
}
// The world as the page first shows it: the title, the street going about its evening behind it.
function freshTitle() {
  LOGIC_STEPS = 0;
  QR.setLogicStep(0);
  QR.clearDriveLog();
  QR.stopCabSound();
  resetCarMove();
  lab = null;
  G.lab = null;
  if (labEl) labEl.style.display = 'none';
  // whatever ran on the page before this world is dropped, as a load drops it, and no line said before it is
  // remembered: the launch's world starts the same whatever the title did while it waited (B-025)
  if (ui.modal === 'ledger') closeLedger();
  dropShot();
  dropTalk();
  dropScenes();
  if (ui.modal) closePanel();
  restoreWords(null);
  freshTraffic(); // no car moving and the timers at their first values, whatever the title ran before
  newWeek();
  gameLoaded();
  G.story.phase = 'title';
  G.t = TITLE_T;
  G.tom.space = 'away';
  G.tom.carry = null;
  G.tom.inCar = false;
  G.weather.next = 1e9;
  setPaused(false, 'the title screen');
  placeAll();
  BANK.reset();
  showTitle();
}

let slowT = 0,
  unheldPause = 0;
// 7.8: what shows that a deed, a consequence or a job step has happened since the last look: the count of deeds
// made (events.js), the Ledger's lines, the job in hand and its step, and the money moved (game/econ.js flows).
const DEED_SAVE_GAP_S = num('tech.deed_save_gap_real_s');
let deedSeen = '',
  deedDue = false;
function deedMark() {
  const j = G.story.job,
    x = G.x || {},
    b = G.ledger && G.ledger.book,
    e = x.econ;
  return [G.nextE, b && b.entries ? b.entries.length : 0, j ? j.n + ':' + j.st : '', e && e.flows ? (e.old || 0) + e.flows.length : 0].join('|');
}
const UNHELD_PAUSE_FAULT_S = num('tech.unheld_pause_fault_real_s');
// A6 (L5, R18; 8.11.3; AX-07 quitting saves): while the pause menu or one of its paper pages stands over the
// game, nothing the save holds moves. The world was already stopped; the page's own timers (a subtitle's and a
// bubble's time left, the goodbyes) and the camera's idle count ran on under the menu, so a week saved from the
// pause menu was not the week as it stood at the pause: Continue then gave another next ten minutes than play
// unbroken would have (found by test/builder/a6_continue_probe.mjs: the saved view's idle count was the pause's
// length further on). A written line's box, a talk and the Ledger are not paper pages: their timers run as before.
const NOT_PAPER = new Set(['dialog', 'talk', 'ledger']);
const heldUnderPaper = () => G.story.phase === 'play' && G.paused && !!ui.modal && !NOT_PAPER.has(ui.modal) && !ui.inScene;
function logic(dt) {
  const ph = G.story.phase;
  const held = heldUnderPaper();
  ferryShotStep(dt);
  clocksStep();
  if (!held) tickTimers(dt); // fades and goodbyes: timed by the game's steps, so they end in a hidden tab and in a stepped test
  lap(P_PAGE);

  if (ph === 'title') {
    simStep(dt);
    lap(P_PEOPLE);
    stepTraffic(dt);
    lap(P_TRAFFIC);
    return;
  }
  // A lab drill (6.11.1, 6.11.2): outside the story and the town's clock; the game's own step, prompts, camera and sounds run.
  if (lab && lab.drill) {
    if (!G.paused) {
      if (lab.drive && lab.pendingWet != null) {
        G.weather.wet = lab.pendingWet;
        lab.pendingWet = null;
      }
      G.played += dt;
      stepPlayer(dt);
      tomTarget();
      footsteps(dt);
      if (lab.drive) {
        stepDriveRun(lab, { tom: G.tom, car: drivenCar(), hb: !!keys.Space || !!pad.hb, hit: (G.tom.inCar && (QR.CAB.hits.length > 0 || QR.CAB.held)) || !!(G.x && G.x.cars && G.x.cars.wrecked) }, dt); // the car he drives (1.2.10: a parked car he took, else the cab)
        stepChase(dt);
        stepTakeCar(!!keys.KeyE || padHeld(BTN('key.use')), dt); // 1.2.10: the parked car's held force, on E or on the pad's Cross
        stepBoot(dt); // GV-01: the boot's timed opening and shutting; B4f: the box in his hands
      } else labStep(lab, G.tom, cam, dt, G.weather.wet);
      if (lab.fight) {
        fightStep(dt); // B4: the Fight ring steps the town's own fight
        if (stepped) syncActors(F.stop > 0 ? 0 : dt, camera); // B-264; held on the blow with the hit-stop (1.3.1)
      }
      labDraw();
    } else dialogTick(dt);
    lap(P_PAGE);
    if (!held) {
      // B2's chase camera at the wheel, on the car he drives (B3: re-set behind a car when he is seated in it, the
      // cab or a parked car he took); on foot in the yard, his own camera follows him, as in the walking lab
      if (lab.drive && G.tom.inCar && QR.CAB.live) {
        if (yardCam !== drivenCar()) {
          cabCamReset(QR.CAB.veh, camera, cam, true); // PC2-2: getting in glides the view behind the car
          yardCam = drivenCar();
        }
        cabCamStep(dt, QR.CAB.veh, camera, cam);
      } else {
        if (lab.drive && yardCam) {
          // PC2-2 (17 Dec): getting out, his own camera starts from where the chase camera stood, looking at the car,
          // and eases round behind him from there (it took up its old place from before he got in: a 1.8 m jump)
          const dc = yardCam;
          cam.px = camera.position.x;
          cam.py = camera.position.y;
          cam.pz = -camera.position.z - OLD.z;
          cam.tx = dc.x;
          cam.tz = dc.z;
        }
        if (lab.drive) yardCam = null;
        stepCamera(dt);
      }
    }
    lap(P_CAMERA);
    return;
  }
  dialogTick(dt);
  // A pause that nothing is holding (no box open, no scene running, no time passing) is a fault: it is logged
  // and the game goes on. See LEDGER.pauses(). Counted in the game's own steps (L5), never by the machine's
  // clock, so the same acts end the same pause at the same step.
  if (G.paused && ph === 'play' && !ui.modal && !ui.inScene && PAUSE.busy === 0) {
    unheldPause += dt;
    if (unheldPause > UNHELD_PAUSE_FAULT_S) {
      unheldPause = 0;
      PAUSE.faults++;
      setPaused(false, 'FAULT: a pause nothing was holding (' + G.pauseWhy + ')');
    }
  } else unheldPause = 0;
  if (!G.paused && ph === 'play') {
    neverLeftAway(); // the one-shot: he is never left 'away' once play goes on (clock.js)
    G.played += dt;
    slowT += dt;
    if (slowT > 1) {
      // once a second: the Open part is brought up to date, and the next playtest ask is put when its moment comes
      slowT = 0;
      syncOpen();
      if (askTick(!ui.modal && !F.on && !G.tom.inCar && !G.story.fare)) showAsk();
      lap(P_SECOND);
    } else lap(P_PAGE);
    // while the ferry comes in nothing is his to do: the move keys, the stick and the wait key are not read
    // (before this a key held through the shot walked him off unseen, or ran the clock on)
    if (!ui.shot) stepPlayer(dt);
    footsteps(dt);
    lap(P_FRANK);
    // Speed-up (the wait key) runs more whole fixed steps, never bigger ones (8.11.2; TECH-PLAN 5): each is
    // the step the world takes at walking pace, the street's traffic with it, so an hour waited through is
    // the same hour. The count is capped by a data row (game/step.js), never by a stopwatch.
    const n = worldStepsFor(G.fast);
    for (let i = 0; i < n; i++) {
      const w0 = lapAt;
      if (i) {
        stepTraffic(dt); // the traffic keeps the world's step: one of its own after each world step
        lap(P_TRAFFIC);
      }
      simStep(dt);
      lap(P_PEOPLE);
      storyStep(dt);
      lap(P_STORY);
      gameStep(dt); // the whole game's systems (game/core.js)
      const w1 = lap(P_SYSTEMS);
      worldStepsRun++;
      if (w1 - w0 > worstWorldMs) worstWorldMs = w1 - w0; // the slowest world step of this logic step, for the trace
      if (G.paused) break;
    }
    fightStep(dt);
    if (stepped && F.on) syncActors(F.stop > 0 ? 0 : dt, camera); // B-264
    lap(P_FIGHT);
    stepTraffic(dt);
    lap(P_TRAFFIC);
    autoT += dt;
    // 7.8: an autosave after every deed, consequence and job step, beside the timer (8.11.3). A deed marks the
    // save due; it is made once DEED_SAVE_GAP_S of play have passed since the last autosave (a run of deeds is
    // one save, and a crash loses at most the last deed: AX-07), and never in a fight.
    const mark = deedMark();
    if (mark !== deedSeen) {
      deedSeen = mark;
      deedDue = true;
    }
    if ((autoT > 75 || (deedDue && autoT >= DEED_SAVE_GAP_S)) && !F.on) {
      autoT = 0;
      deedDue = false;
      saveNow(false);
      lap(P_SAVE);
    }
  } else lap(P_PAGE);
  // The camera's turn and place, once a logic step at the fixed step (8.11.2, L5): Frank's keys are read
  // against where it looks, so the same keys give the same walk at any frame rate. Paused or not, as the
  // frame loop did before. Under the pause menu and its pages it stands (see heldUnderPaper).
  if (!held) stepCamera(dt);
  lap(P_CAMERA);
}
let lastBank = 0,
  lastFrame = 0,
  lastDrawEnd = 0;
const STEPPED_DRAW_GAP_MS = num('tech.stepped_clock_draw_gap_ms');
const STEPPED_IDLE_DRAW_MS = num('tech.stepped_clock_idle_draw_ms');
let lastDrew = false,
  drawCostS = 0; // what the last drawn frame cost, frame to frame (the stepped clock holds the frame's cost by it)
function loop(now) {
  if (!lastBank) lastBank = lastFrame = now;
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
  last = now;
  const ph = G.story.phase;
  time = stepped && ph !== 'title' ? pictureTime() : time + dt;
  FRAMELOG.note(Math.max(0, now - lastFrame), 0);
  // B4f: a frame that comes longer after one that rested than the stepped clock ever leaves between pictures is asked for
  // by whoever runs the frames (a film at true speed): it is drawn, a fight's sound or no, so a fight can be filmed
  const leapt = !lastDrew && now - lastFrame > STEPPED_IDLE_DRAW_MS;
  if (lastDrew) {
    // the frame before this one was drawn: this is what it truly cost, and only now has it truly ended (the
    // card's work runs on after the draw call returns), so the rest is counted from here
    drawCostS = Math.max(0, now - lastFrame) / 1000;
    lastDrawEnd = now;
  }
  lastDrew = false;
  lastFrame = now;
  frames++;
  if (!window.LEDGER_MANUAL && !stepped) {
    // the frame's real time is banked and spent in whole steps; each goes through LEDGER.step, as the door's do
    const owed = BANK.spend((now - lastBank) / 1000);
    for (let i = 0; i < owed; i++) window.LEDGER.step();
  }
  lastBank = now;
  present();
  // On the stepped clock nothing moves in real time, so the picture is drawn at most a few times a second and
  // a gap is always left after a drawn frame: a slow renderer never keeps the door waiting behind every frame.
  // When no step has run since the last drawn frame the same picture is drawn again only after a longer rest.
  // B4 slice 2 (B-247): and for a short while after a fight sound is made, so the harness's sampler hears it while it sounds;
  // B-250: from its asking, and while a fight row holds on the stepped clock (capped from the last drawn picture)
  const restFrame = stepped && (now - lastDrawEnd < (stepsSinceDraw ? STEPPED_DRAW_GAP_MS : STEPPED_IDLE_DRAW_MS) || (!leapt && fightSoundRests(performance.now(), lastDrawEnd)));
  if (window.LEDGER_NORENDER || restFrame) {
    // the picture is off or resting for this frame: the words on screen still run
    if (ph !== 'title') hud(dt);
    padStep();
    return;
  }
  // The camera in play is stepped with the logic (logic()): Frank walks by where it looks, so its turn is
  // game state and never follows the frame rate (8.11.2). The frame only draws it. The title's camera is a
  // picture's alone.
  if (ph === 'title') titleCamera(time);
  if (window.LEDGER_CAM) {
    const k = window.LEDGER_CAM;
    camera.position.set(k[0], k[1], k[2]);
    camera.lookAt(k[3], k[4], k[5]);
    if (k[6]) {
      camera.fov = k[6];
      camera.updateProjectionMatrix();
    }
  }
  {
    const want =
      ph === 'play' && !G.tom.inCar ? Math.min(1, Math.max(0, G.tom.light == null ? 1 : G.tom.light)) : 0.8;
    fx.light += (want - fx.light) * Math.min(1, dt * 2.2);
  } // the corners lift in light and close in in shadow
  fx.hurt = ph === 'play' ? Math.max(0, G.tom.hurt - 0.25) * (0.75 + Math.sin(time * 5) * 0.25) : 0;
  // B4 (B-264): on the stepped clock a fight's figures have moved with its steps already (logic() above), so the picture
  // shows the wind-up, the reel and the fall as far on as the fight itself is, however seldom a picture is drawn
  syncActors(F.stop > 0 || (stepped && ph === 'play' && (F.on || (lab && lab.fight))) ? 0 : dt, camera);
  if (ph !== 'title') hud(dt);
  padStep();
  audioStep(dt);
  // On the stepped clock most frames rest, so the time since the last frame says nothing of what a drawn frame
  // costs: the picture's own resolution rule is given the last drawn frame's true cost instead.
  frame(dt, time, stepped && drawCostS > 0 ? drawCostS : undefined);
  stepsSinceDraw = 0;
  lastDrew = true;
  lastDrawEnd = performance.now();
}
boot().catch((e) => {
  loadMsg('Could not start: ' + (e && e.message ? e.message : e));
  console.error(e);
});
