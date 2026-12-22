// The interface: carbon dockets, a street nameplate, typewritten slips. HUD, dialogue, talk panel, menus.
import { RULES } from './rules.js';
import { G, day, hour, setPaused, PAUSE, drivenCar } from './state.js';
import { money, hhmm, DAYS3, esc, cap, clamp } from './util.js';
import { NAMES } from './kinds.js';
import { townLevel } from './gossip.js';
import { heardCall, knownNames, hearName, learnName, heardNames } from './ledger.js';

import { lightWord } from './light.js';
import { toScreen } from './render/sync.js';
import { groundY } from './map.js';
import { num } from './game/data.js';
import { VOLUMES, SOUND_SWITCHES, READ_SWITCHES, COLOUR_FILTER, MOTION_BLUR, axRow, axChoice, axDefaults } from './ax_options.js';
import { narratePrompts } from './narrate.js';
import { CTL, chip, spoken, fill, fillHTML, onDevice, keyIs } from './controls.js';
import { knownBy } from './body.js';
import UI_TEXT from '../data/ui-text.json' with { type: 'text' };

const $ = (id) => document.getElementById(id);
const UI = JSON.parse(UI_TEXT);
const FIRST_SAVE_NOTICE_S = num('tech.first_save_notice_real_s');
// What stands open on the screen is kept below the systems (game/out.js), so no system imports this file.
import { ui, plug } from './game/out.js';
export { ui };
export const noted = (text) => {
  if (ui.notes.length < 40) ui.notes.push(text);
};
// A6 (A6 Finish; data/ui-text.json permanence.autosave): the first save says once that the game saves itself.
// One line at the top of the page, clear of the subtitles, gone after a few seconds of play; the caller says it once.
export function firstSaveNotice() {
  const row = ((UI.menus && UI.menus.permanence_lines) || []).find((r) => r.id === 'permanence.autosave');
  if (!row || !row.text) return;
  const el = document.createElement('div');
  el.id = 'firstsave';
  el.textContent = row.text;
  document.body.appendChild(el);
  after(FIRST_SAVE_NOTICE_S, () => el.remove());
}
export const tomName = (P) => (!P.anon && knownNames()[P.id] ? P.def.name : cap(P.def.desc) + knownBy(P));
// a prompt's words (data/ui-text.json prompts.templates), by its id
export const promptText = (id) => UI.prompts.templates.find((q) => q.id === id).text;
const DATE = (d) => `${DAYS3[d % 7].toUpperCase()} ${15 + d} OCT 1990`;

export function initUI(camera) {
  ui.camera = camera;
  $('book').addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (b && ui.hooks[b.dataset.act]) ui.hooks[b.dataset.act](b.dataset.arg, b);
  });
  $('tmenu').addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (b && ui.hooks[b.dataset.act]) ui.hooks[b.dataset.act](b.dataset.arg, b);
  });
  $('dialog').addEventListener('click', (e) => {
    if (!e.target.closest('.opt')) advance();
  });
  // AX-04, AX-09: the audio rows' and the read-aloud switches' defaults are the data's (ui-text.json), under
  // whatever the player has stored. A setting stored before the five sliders (one volume and a music level,
  // each nought to one) is carried over as the same share of its slider, once, and the old keys go.
  Object.assign(G.settings, axDefaults());
  try {
    const kept = JSON.parse(localStorage.getItem('ledger.settings') || '{}');
    for (const [old, row] of [
      ['vol', VOLUMES[0]],
      ['music', VOLUMES[VOLUMES.length - 1]],
    ]) {
      if (typeof kept[old] === 'number' && kept[row.key] === undefined) {
        const r = axRow(row.id);
        kept[row.key] = Math.round(r.min + clamp(kept[old], 0, 1) * (r.max - r.min));
      }
      delete kept[old];
    }
    Object.assign(G.settings, kept);
  } catch (e) {
    /* no storage */
  }
  applySubtitleOptions();
}
// AX-02 (B-087): the four subtitle options are drawn by three marks on the page's root, so the stylesheet can
// answer each without a repaint path of its own: size (small, standard, large), box (nobox, half, full) and
// the speaker's name (on, off). setSubtitleOptions is called at the start and whenever a setting changes.
export function applySubtitleOptions() {
  const s = G.settings,
    root = document.documentElement,
    size = String(s.subSize || 'Standard').toLowerCase(),
    box = String(s.subBox || 'Half box').toLowerCase().replace(/\s+/g, '');
  root.dataset.subsize = size === 'small' || size === 'large' ? size : 'standard';
  root.dataset.subbox = box === 'nobox' ? 'nobox' : box === 'fullbox' ? 'full' : 'half';
  root.dataset.subspeaker = s.subSpeaker === 'off' ? 'off' : 'on';
}
export function saveSettings() {
  try {
    localStorage.setItem('ledger.settings', JSON.stringify(G.settings));
  } catch (e) {
    /* no storage */
  }
}
export const show = (id, on) => $(id).classList.toggle('hidden', !on);

// ---------- HUD ----------
export function hud(dt) {
  // bubbles follow heads every frame
  const cam = ui.camera,
    box = $('bubbles');
  let html = '';
  if (!ui.modal || ui.modal === 'dialog') {
    const list = ui.bubs.slice();
    const eyes = !!G.settings.eyes;
    if (eyes)
      for (const P of G.named)
        if (P.mark && !P.gone && P.space === G.tom.space) list.push({ P, text: P.mark, cls: 'mark', t: 1 });
    if (eyes)
      for (const w of G.watch)
        if (w.noticed && !w.P.gone && w.P.space !== 'home')
          list.push({
            P: w.P,
            text: w.who === 'tom' ? '◉' : w.who === 'owner' ? '◐' : '○',
            cls: 'eye',
            t: 1,
            low: 1,
          });
    for (const b of list) {
      const P = b.P;
      if (P && (P.gone || (P.space !== G.tom.space && P.space !== 'home'))) continue;
      if (P && !b.cls && !inEarshot(P)) continue;
      const home = P && P.space === 'home' && P.win,
        x = P ? (home ? P.win.x : P.x) : b.x,
        z = P ? (home ? P.win.z : P.z) : b.z,
        y = P
          ? home
            ? P.win.y + 0.9
            : groundY(x, z) + (P.def.look ? P.def.look.h : 1.75) + (b.low ? 0.18 : 0.42)
          : b.y;
      const s = toScreen(x, y, z, cam);
      if (!s || s[0] < -50 || s[0] > innerWidth + 50) continue;
      html += `<div class="bub ${b.cls || ''}" style="left:${s[0].toFixed(0)}px;top:${s[1].toFixed(0)}px">${esc(b.text)}</div>`;
    }
  }
  box.innerHTML = html;
  for (let i = ui.subs.length - 1; i >= 0; i--) {
    const s = ui.subs[i]; // a subtitle's time runs down with the game's steps: see tickTimers
    // the one-shot (the smoke run's fault): a subtitle never outstays its time by more than a few seconds, whatever holds the game
    // (on the stepped clock only the game's steps end it, in tickTimers: the machine's clock decides nothing there)
    if (s.t <= 0 || (!ui.stepped && performance.now() - s.born > (s.secs + RULES.game.feel.subtitleClearsAfterRealSecondsAtMost) * 1000)) {
      s.el.remove();
      ui.subs.splice(i, 1);
    }
  }
  // the one-shot (the smoke run's fault): prompts never sit over subtitles: they stand clear above the lowest lines
  {
    const subs = $('subs'),
      pr = $('prompt');
    if (subs && pr) {
      const need = ui.subs.length ? subs.offsetHeight + (parseFloat(getComputedStyle(subs).bottom) || 0) + PROMPT_CLEARS_SUBTITLES_PX : 0;
      const want = need > PROMPT_BOTTOM_PX ? need + 'px' : '';
      if (pr.style.bottom !== want) pr.style.bottom = want;
      // B3b: the prompts never sit over an open page, a menu or the talk: they stand hidden while one is up
      const vis = ui.modal ? 'hidden' : '',
        pk = document.getElementById('pick'),
        pvis = vis || (pk && pk.style.display !== 'none' && pk.innerHTML ? 'hidden' : ''); // nor behind the pick's list
      if (pr.style.visibility !== pvis) pr.style.visibility = pvis;
      // the one-time save line stands where a talk lifts its subtitles: it waits hidden while a page or talk is up
      const fs = document.getElementById('firstsave');
      if (fs && fs.style.visibility !== vis) fs.style.visibility = vis;
      // a lab's banner stands over the top of the page: an open page starts below it
      const lb = document.getElementById('labbar'),
        pn = document.getElementById('panel'),
        pad = lb && lb.style.display !== 'none' && lb.offsetHeight ? lb.offsetHeight + 24 + 'px' : '';
      if (pn && pn.style.paddingTop !== pad) pn.style.paddingTop = pad;
    }
  }
  ui.hudT -= dt;
  if (ui.hudT > 0) return;
  ui.hudT = 0.2;
  const t = G.tom,
    h = hour(),
    w = G.weather;
  $('dday').textContent = DATE(day());
  $('dtime').textContent = hhmm(h);
  $('dwx').textContent =
    w.rain > 0.8
      ? 'heavy rain'
      : w.rain > 0.45
        ? 'rain'
        : w.rain > 0.15
          ? 'drizzle'
          : w.mist > 0.6
            ? 'mist'
            : 'overcast';
  $('dclean').textContent = money(G.money.clean);
  $('ddirty').textContent = money(G.money.dirty);
  $('zone').textContent = t.space !== 'street' && ui.roomName ? ui.roomName : t.zone;
  const lv = townLevel(),
    ey = !!G.settings.eyes;
  show('expo', ey);
  {
    const now = performance.now();
    if (ey && ui.eyeAt) G.stats.eyesSecs = (G.stats.eyesSecs || 0) + Math.min(5, (now - ui.eyeAt) / 1000);
    ui.eyeAt = ey ? now : 0;
  }
  $('called').innerHTML = ey
    ? lv
      ? `The street calls you <b>${NAMES[lv]}</b>`
      : 'The street does not know you yet'
    : t.inCar
      ? 'in the cab'
      : t.coat
        ? 'the coat is on'
        : '';
  // The Noted line: never over the subtitles and never while one shows; about four seconds; one in ten seconds
  // at most; when more than one thing is waiting they are said as a count.
  if (ui.notes.length && !ui.modal && !ui.subs.length && G.played >= (ui.noteHold || 0)) {
    const n = ui.notes.length,
      text = ui.notes[0], // the one-shot: each belief is said in its own words, one at a time, never as a count
      el = $('noted'),
      ob = $('obj');
    ui.notes.shift();
    if (ui.notes.length > 5) ui.notes.splice(0, ui.notes.length - 5); // a long queue keeps its newest
    el.textContent = text;
    el.style.bottom = (ob && !ob.classList.contains('hidden') ? ob.offsetHeight : 0) + 34 + 'px';
    el.classList.add('on');
    const shown = (ui.noteN = (ui.noteN || 0) + 1);
    after(NOTED.notedLineShowsRealSeconds, () => {
      if (ui.noteN === shown) el.classList.remove('on');
    });
    ui.noteHold = G.played + NOTED.notedLineAtMostEveryRealSeconds; // seconds of play: the game is stopped while a box is open
    if (ui.hooks.notedShown) ui.hooks.notedShown(1, text);
  }
  if (ui.subs.length && $('noted').classList.contains('on')) $('noted').classList.remove('on'); // a subtitle has come up: the line gives way
  // subtitles ride above the talk box and the written line, so nothing in them is ever covered
  {
    const box = ui.modal === 'talk' ? $('talk') : ui.modal === 'dialog' ? $('dialog') : null,
      lift = box ? box.offsetHeight + 14 + 'px' : '0px';
    if (ui.lift !== lift) document.documentElement.style.setProperty('--lift', (ui.lift = lift));
  }
  const L = t.light || 0;
  $('mlight').style.width = (L * 100).toFixed(0) + '%';
  $('vlight').textContent = lightWord(L).toLowerCase();
  const nr = t.noiseR || 0;
  $('mnoise').style.width = clamp(nr / 30, 0, 1) * 100 + '%';
  $('vnoise').textContent = nr < 1.5 ? 'silent' : 'carries ' + nr.toFixed(0) + ' m';
  $('coatst').textContent = t.inCar ? 'IN THE CAB' : t.coat ? 'COAT ON' : t.hasCoat ? 'coat off' : '';
  const seen = G.watch
    .filter((x) => x.noticed)
    .sort((a, b) => b.c - a.c)
    .slice(0, 5);
  $('eyes').innerHTML = seen.length
    ? seen
        .map(
          (x) =>
            `<div class="e"><span>${esc(tomName(x.P))}</span><span class="k">${x.who === 'tom' ? 'knows you' : x.who === 'owner' ? "thinks it's you" : x.who === 'cab' ? 'sees the cab' : x.who === 'coat' ? 'sees a coat' : 'sees a stranger'}</span></div>`,
        )
        .join('')
    : '<div class="e"><span>nobody you can see</span></div>';
  show('hp', G.settings.healthBar);
  if (G.settings.healthBar) $('hp').firstElementChild.style.width = (1 - t.hurt) * 100 + '%';
  $('obj').innerHTML = G.story.objective
    ? `<b>${DAYS3[day() % 7].toUpperCase()}: TO DO</b>${fillHTML(G.story.objective)}`
    : '';
  show('obj', !!G.story.objective && ui.modal !== 'talk');
  show('waitbar', ui.wait);
  if (ui.wait) $('waitbar').textContent = 'Passing the time. ' + hhmm(h);
}
// B3b (6.6): a prompt's k is the act's channel; the control it names comes from the one table (src/controls.js) for
// the device last used. T, G and Y on foot are the second things on offer: they are reached by the pick.
const PROMPT_ROW = { E: 'key.use', Tab: 'key.pick', T: 'key.pick', G: 'key.pick', Q: 'key.grab', C: 'key.hands', L: 'key.ledger', F: 'key.car_out', Y: 'key.car_fare' };
export const promptRow = (p) => p.row || (G.tom.inCar ? { E: 'key.car_out', Y: 'key.car_fare' }[p.k] : p.k === 'Y' ? 'key.pick' : null) || PROMPT_ROW[p.k] || null;
const PROMPT_BOTTOM_PX = 168, // where the prompts stand by the page's own layout
  PROMPT_CLEARS_SUBTITLES_PX = 10;
export function setPrompts(given) {
  const list = G.settings.prompts ? given : []; // B4f (Finish 6): Settings' "Show control prompts" shows them or hides them all
  const k = CTL.device + '|' + list.map((p) => p.k + (p.row || '') + p.t).join('|');
  if (k === ui.pk) return;
  ui.pk = k;
  // a fight's stand down the side of the picture, clear of the two men
  $('prompt').classList.toggle('side', list.some((p) => /^key\.(fight_|strike)/.test(p.row || '')));
  const shown = list.map((p) => ({ ...p, row: promptRow(p) }));
  // A4: a prompt is a page element marked data-door, so the harness's screen() reads the words a player sees
  $('prompt').innerHTML = shown
    .map((p) => `<div data-door="prompt">${p.row ? chip(p.row) : ''}${esc(p.t)}</div>`)
    .join('');
  narratePrompts(shown.map((p) => ({ k: p.row ? spoken(p.row) : '', t: p.t }))); // AX-09: the prompts read aloud, when asked for
}
// A line heard on the street. cls: 'face' when it is said to him about him, 'over' when overheard.
export function sub(text, who, cls = '', secs) {
  const el = document.createElement('div');
  el.className = 's ' + cls;
  el.innerHTML = (who ? `<b>${esc(who)}</b>` : '') + esc(text);
  $('subs').appendChild(el);
  if (ui.hooks.voice) ui.hooks.voice(who || '', text, !who ? 0 : cls === 'over' ? RULES.game.hour1.voiceFarLoudness : undefined);
  const lasts = secs || clamp(2.2 + text.length * 0.055, 3, 9);
  ui.subs.push({ el, t: lasts, secs: lasts, born: performance.now(), who: who || '', text, cls });
  while (ui.subs.length > 3) {
    ui.subs[0].el.remove();
    ui.subs.shift();
  }
}
const TALK_RULES = RULES.talk;
export function bubble(P, text, secs = 3.5) {
  // no empty bubbles; the same line from a second person within a few seconds stays unsaid
  if (!text || !String(text).replace(/[\s.…“”"']/g, '')) return;
  // counted in the game's own steps (L5), never by the machine's clock: whether a line shows decides when the
  // street next speaks, so the same acts must give the same lines on a slow machine and a fast one (B-025)
  const now = pageT,
    by = P ? P.id : '',
    seen = (ui.saidAt || (ui.saidAt = new Map())).get(text);
  if (seen && seen.by !== by && now - seen.at < TALK_RULES.sameBubbleQuietRealSeconds) return;
  ui.saidAt.set(text, { by, at: now });
  // the one-shot (S38): nothing is drawn over a head. What somebody near says is a subtitle with its voice, like every line.
  if (!P || !inEarshot(P)) return;
  if (ui.subs.some((s) => s.el.textContent.endsWith(text))) return;
  sub(text, tomName(P), 'over', secs);
}
// a bubble shows only for someone Tom could see and hear: in range and not behind a wall
function inEarshot(P) {
  const t = G.tom,
    home = P.space === 'home' && P.win,
    x = home ? P.win.x : P.x,
    z = home ? P.win.z : P.z,
    tx = t.inCar && G.car ? drivenCar().x : t.x,
    tz = t.inCar && G.car ? drivenCar().z : t.z;
  if (Math.hypot(x - tx, z - tz) > TALK_RULES.bubbleHeardWithinMetres) return false;
  return G.tom.space !== 'street' || !G.env || !G.env.los || G.env.los(tx, tz, x, z);
}
export function showWatch(hourFloat, words, secs) {
  const w = $('watch');
  if (!w) return;
  const h = ((hourFloat % 12) / 12) * 360,
    m = ((hourFloat * 60) % 60) * 6;
  w.querySelector('.h').style.transform = `rotate(${h}deg)`;
  w.querySelector('.m').style.transform = `rotate(${m}deg)`;
  $('watchwords').textContent = words;
  w.classList.add('on');
  ui.watchShown = { hourFloat, words };
  ui.watchN = (ui.watchN || 0) + 1;
  const n = ui.watchN;
  after(secs, () => {
    if (ui.watchN === n) {
      w.classList.remove('on');
      ui.watchShown = null;
    }
  });
}
export function news(headline, sb = '') {
  const el = $('news');
  el.innerHTML = `<div class="m">Meridian Evening Mail</div><div class="d">${DATE(day())}, Late Final, 20p</div><div class="hl">${esc(headline)}</div>${sb ? `<div class="sb">${esc(sb)}</div>` : ''}`;
  el.classList.remove('hidden');
  el.style.opacity = 1;
  clearTimeout(ui.newsT);
  ui.newsT = setTimeout(() => {
    el.style.opacity = 0;
    setTimeout(() => el.classList.add('hidden'), 700);
  }, 5200);
  if (ui.hooks.sfx) ui.hooks.sfx('stamp');
}
export function fade(on, text = '') {
  const f = $('fade');
  f.textContent = text;
  f.style.opacity = on ? 1 : 0;
  return new Promise((r) => after(FADE_REAL_SECONDS, r));
}

const NOTED = RULES.ledger;

// ---------- the game's own timers ----------
// Anything the game's flow waits on (a fade, a goodbye before the talk box shuts) is timed by the game's own
// steps and not by the browser's timers. A browser holds its timers back in a tab that is not showing, by as much
// as a minute, which left the game paused. These run the same in a showing tab, a hidden one and a stepped test.
const FADE_REAL_SECONDS = 0.75;
const timers = [];
let pageT = 0; // the page's own seconds, counted in the game's steps (tickTimers)
// The lines up on the page and who last said which line are read by the street before it speaks (scenes.js,
// game/back.js, game/book.js, game/hour1.js), so they are part of the world: the save holds them and a load
// puts them back as they stood, or clears them for a save made before they were held (L5; B-025).
export function wordsState() {
  const quiet = TALK_RULES.sameBubbleQuietRealSeconds;
  return {
    subs: ui.subs.map((q) => ({ who: q.who || '', text: q.text || '', cls: q.cls || '', t: q.t, secs: q.secs })),
    said: [...(ui.saidAt || [])].filter(([, m]) => pageT - m.at < quiet).map(([text, m]) => [text, m.by, pageT - m.at]),
  };
}
export function restoreWords(w) {
  for (const q of ui.subs) q.el.remove();
  ui.subs.length = 0;
  ui.bubs.length = 0;
  ui.saidAt = new Map();
  if (!w) return;
  for (const q of Array.isArray(w.subs) ? w.subs : []) {
    if (!q || typeof q.text !== 'string' || !Number.isFinite(q.t) || !Number.isFinite(q.secs)) continue;
    const el = document.createElement('div');
    el.className = 's ' + String(q.cls || '').replace(/[^a-z ]/g, '');
    el.innerHTML = (q.who ? `<b>${esc(String(q.who))}</b>` : '') + esc(q.text);
    $('subs').appendChild(el);
    ui.subs.push({ el, t: q.t, secs: q.secs, born: performance.now(), who: String(q.who || ''), text: q.text, cls: String(q.cls || '') }); // put back silently: its voice was heard before the save
  }
  for (const m of Array.isArray(w.said) ? w.said : []) if (Array.isArray(m) && typeof m[0] === 'string' && Number.isFinite(m[2])) ui.saidAt.set(m[0], { by: m[1] || '', at: pageT - m[2] });
}
// A load, or a new world made by the door, drops whatever was running on the world it replaces (L5: the same
// save and acts give the same world): the written line on the page is put away unanswered, so the scene
// waiting on it never goes on; the game's own timers are dropped unfired (a fade, a goodbye, a held person's
// release: each was started on the old world); the scene's hold on the pause is let go; the fade is lifted
// and the noted line and the watch are put away, since the timers that would have done so are gone (B-025).
let sceneGen = 0;
export function dropScenes() {
  sceneGen++;
  for (const t of timers) t.done = true; // the browser's own timer standing behind each finds it done
  timers.length = 0;
  if (dlg && dlg.P) dlg.P.talking = false;
  dlg = null;
  $('dopts').innerHTML = '';
  if (ui.modal === 'dialog') {
    show('dialog', false);
    ui.modal = null;
  }
  ui.inScene = false;
  $('fade').style.opacity = 0;
  $('noted').classList.remove('on');
  const w = $('watch');
  if (w) w.classList.remove('on');
  ui.watchShown = null;
}
export function after(realSeconds, fn) {
  const t = { left: realSeconds, fn, done: false };
  timers.push(t);
  // The browser's own timer stands behind it, for a test that waits without stepping the game. Whichever comes
  // first runs it, once.
  if (!ui.stepped) setTimeout(() => fire(t), realSeconds * 1000 + 60); // on the stepped clock only the game's steps fire it
}
function fire(t) {
  if (t.done) return;
  t.done = true;
  const i = timers.indexOf(t);
  if (i >= 0) timers.splice(i, 1);
  t.fn();
}
export function tickTimers(dt) {
  pageT += dt;
  // the one-shot (the consequence checker's finding): a speech bubble's time runs with the game's own steps, as the
  // other timers here do, so it ends in a stepped test and in a hidden tab too, and never hangs over a head for hours
  for (let i = ui.bubs.length - 1; i >= 0; i--) {
    const b = ui.bubs[i];
    b.t -= dt;
    if (b.t <= 0) ui.bubs.splice(i, 1);
  }
  // L5: a subtitle's time runs down and ends with the game's own steps. The story reads whether a line is
  // still up before a person speaks, so the list must be true at every step, not only when a frame next
  // runs the words: the same acts then give the same speech however the steps are batched.
  for (let i = ui.subs.length - 1; i >= 0; i--) {
    const s = ui.subs[i];
    s.t -= dt;
    if (s.t <= 0) {
      s.el.remove();
      ui.subs.splice(i, 1);
    }
  }
  for (const t of timers.slice()) {
    t.left -= dt;
    if (t.left <= 0) fire(t);
  }
}

// ---------- dialogue ----------
let dlg = null;
PAUSE.stillHeld = () => !!ui.modal || !!ui.inScene;
export const dialogNow = () => dlg;
function showLine(who, text, opts, res) {
  const P = G.people[who];
  if (P) {
    P.talking = true;
    heardCall(P);
  }
  $('dwho').textContent = P ? tomName(P) : who || '';
  $('dcall').textContent = '';
  if (P) {
    hearName(P, text);
    if (heardNames()[P.id]) learnName(P.id);
  }
  dlg = { who, P, text, i: 0, opts, res, done: false, t: 0 };
  $('dtxt').textContent = '';
  $('dopts').innerHTML = '';
  $('dmore').style.visibility = 'hidden';
  show('dialog', true);
  ui.modal = 'dialog';
  setPaused(true, 'a written line: ' + (who || 'narration'));
  if (ui.hooks.sfx) ui.hooks.sfx('paper');
}
export function dialogTick(dt) {
  if (!dlg || dlg.done) return;
  dlg.t += dt;
  const n = Math.min(dlg.text.length, Math.floor(dlg.t * 70));
  if (n !== dlg.i) {
    dlg.i = n;
    $('dtxt').textContent = dlg.text.slice(0, n);
    if (ui.hooks.sfx && n % 3 === 0) ui.hooks.sfx('tick');
  }
  if (n >= dlg.text.length) finishLine();
}
function finishLine() {
  dlg.done = true;
  $('dtxt').textContent = dlg.text;
  if (dlg.opts)
    $('dopts').innerHTML = dlg.opts
      .map((o, i) => `<button class="opt" data-i="${i}"><kbd>${i + 1}</kbd>${esc(o)}</button>`)
      .join('');
  else $('dmore').style.visibility = 'visible';
  $('dopts').onclick = (e) => {
    const b = e.target.closest('.opt');
    if (b) pickOpt(+b.dataset.i);
  };
}
export function pickOpt(i) {
  if (!dlg || !dlg.opts || i >= dlg.opts.length) return;
  const d = dlg;
  dlg = null;
  if (d.P) d.P.talking = false;
  d.res(i);
  afterLine();
}
export function advance() {
  if (!dlg) return;
  if (!dlg.done) return finishLine();
  if (dlg.opts) return;
  const d = dlg;
  dlg = null;
  if (d.P) d.P.talking = false;
  d.res();
  afterLine();
}
// A line said outside a written scene has nobody to close its box. Once it is answered, and nothing has followed
// it by the next moment, the box closes and the game goes on.
function afterLine() {
  after(0.05, () => {
    if (dlg || ui.inScene || ui.modal !== 'dialog') return;
    show('dialog', false);
    ui.modal = null;
    setPaused(false, 'a line outside a scene was answered');
  });
}
export const say = (who, text) => new Promise((res) => showLine(who, text, null, res));
export const choose = (who, text, opts) => new Promise((res) => showLine(who, text, opts, res));
// Run a scripted exchange with the world paused.
export async function scene(fn) {
  if (ui.inScene) return fn();
  const gen = sceneGen;
  ui.inScene = true;
  setPaused(true, 'a written scene');
  let r;
  try {
    r = await fn();
  } finally {
    // a scene dropped by a load never ends here; if it comes back all the same (it waited on something other
    // than a line or a timer), the loaded world's page is not its to close
    if (gen === sceneGen) {
      ui.inScene = false;
      ui.sceneEndedAt = G.played; // the use key rests a moment after a scene (player.js)
      if (ui.modal === 'dialog') {
        show('dialog', false);
        ui.modal = null;
      }
      setPaused(!!ui.modal, 'the scene is over');
    }
  }
  return r;
}

// ---------- talk panel ----------
export function openTalk(P, o) {
  $('twho').textContent = tomName(P);
  $('tcall').textContent = '';
  $('tlog').innerHTML = '';
  $('tai').textContent = o.note || '';
  show('talk', true);
  ui.modal = 'talk';
  setPaused(true, 'a talk with ' + P.id);
  P.talking = true;
  ui.talkP = P;
  $('tsend').onclick = () => {
    const v = $('tin').value.trim();
    if (ui.hooks.talkKey && ui.hooks.talkKey('Enter', v)) return;
    if (v) {
      $('tin').value = '';
      o.onSay(v);
    }
  };
  $('tbye').onclick = () => o.onBye();
  $('treport').onclick = () => ui.hooks.report && ui.hooks.report('talk');
  $('tlines').onclick = (e) => {
    const b = e.target.closest('.opt');
    if (b && ui.hooks.talkPick) ui.hooks.talkPick(+b.dataset.i);
  };
  $('tslip').onclick = () => ui.hooks.talkKey && ui.hooks.talkKey('F2');
  ui.talkOpen = false;
  drawTalkHint();
  setTalkLines([], false, 0);
  setTimeout(() => {
    try {
      $('tin').focus();
    } catch (e) {
      /* */
    }
  }, 50);
}
// Tom's suggested lines: his exact words, three at most, the one in hand marked
// B3b: the talk's help line names its controls from the one table, for the device in hand (data/ui-text.json
// talk.labels, the text carrying the acts)
const TALK_L = (UI.talk && UI.talk.labels) || {};
// B3b: the device in hand changes: every control name on screen is drawn again by the next frame (the prompts at
// once, the talk's help line, and each screen that listens: the lab's banner, the pick, the fight, the Ledger)
onDevice((d) => {
  ui.pad = d !== 'keys';
  ui.pk = null;
  if (ui.hooks.redrawPrompts) ui.hooks.redrawPrompts();
  drawTalkHint();
});
export function drawTalkHint() {
  const el = $('thint');
  if (!el) return;
  if (G.settings.touch) {
    el.textContent = '';
    return;
  }
  const t = ui.talkOpen ? (CTL.device === 'keys' ? TALK_L.lines_hint_keys : TALK_L.lines_hint_pad) : CTL.device === 'keys' ? TALK_L.typing_hint : TALK_L.pad_hint + '. ' + TALK_L.leave_hint;
  el.innerHTML = fillHTML(t || '');
}
export function setTalkLines(lines, open, sel) {
  const el = $('tlines');
  el.innerHTML = open
    ? lines
        .map((l, i) => `<button class="opt${i === sel ? ' on' : ''}" data-i="${i}">${esc(l.text)}</button>`)
        .join('')
    : '';
  el.classList.toggle('hidden', !open || !lines.length);
  if (!G.settings.touch) {
    ui.talkOpen = !!open;
    drawTalkHint();
    if (ui.modal === 'talk') {
      if (open) $('tin').blur();
      else $('tin').focus();
    }
  }
}
export function setTalkSlip(html, on) {
  // on: unfolded. Folded, the slip is its heading and nothing more.
  const el = $('tslip');
  el.innerHTML = html;
  el.classList.toggle('hidden', !html);
  el.classList.toggle('folded', !on);
}
export const talkHead = () => {
  if (ui.talkP) $('twho').textContent = tomName(ui.talkP);
};
export function setTalkActs() {
  /* the chips are gone: suggested lines and decision lines replace them */
}
export function talkLine(cls, text) {
  const p = document.createElement('p');
  p.className = cls;
  // 6.1.2 and AX-01: every line said in a talk is a subtitle with its speaker named; the harness reads these
  // marks as the words a player sees. 'sys' is the game's own note, not a spoken line.
  if (cls === 'me' || cls === 'npc') {
    p.setAttribute('data-door', 'subtitle');
    const who = cls === 'me' ? 'Frank' : ui.talkP ? tomName(ui.talkP) : '';
    const line = document.createElement('span');
    line.setAttribute('data-door', 'line');
    line.textContent = text;
    if (who) {
      const sp = document.createElement('span');
      sp.setAttribute('data-door', 'speaker');
      sp.textContent = who;
      p.append(sp, line);
    } else p.appendChild(line);
    if (ui.hooks.voice) ui.hooks.voice(who, text); // a line is heard once its file has come; until then, text alone
  } else p.textContent = text;
  $('tlog').appendChild(p);
  $('tlog').scrollTop = 1e6;
  return p;
}
export function talkBusy(on) {
  $('tsend').disabled = on;
  $('tin').disabled = on;
  if (!on)
    try {
      $('tin').focus();
    } catch (e) {
      /* */
    }
}
export function closeTalk() {
  // the typing box gives the keys back the moment the talk shuts (a hidden box still in focus swallowed the move keys)
  try {
    $('tin').blur();
    if (document.activeElement && document.activeElement !== document.body && document.activeElement.blur) document.activeElement.blur();
  } catch (e) {
    /* nothing in focus */
  }
  show('talk', false);
  if (ui.talkP) ui.talkP.talking = false;
  ui.talkP = null;
  ui.modal = null;
  setPaused(!!ui.inScene, 'the talk is over');
}

// ---------- panels ----------
export function panel(html, name = 'panel') {
  $('book').innerHTML = html;
  $('book').scrollTop = 0;
  show('panel', true);
  // B3b (Also 1): a page opened from the pause menu (Settings, Save game, Load game, Credits, how things stand)
  // goes back to the pause menu when it is backed out of, by Circle as by Esc, as its own Back button does
  ui.fromPause = name === 'pause' ? false : ui.modal === 'pause' ? true : ui.modal ? !!ui.fromPause : false;
  ui.modal = name;
  setPaused(true, 'a panel is open: ' + name);
  if (G.story.phase === 'title') show('title', false);
  // AX-06 (the focused item is always visible): a panel's marked default focus, the pause menu's Resume, stands
  // in hand from the moment it opens, so one press with no arrow first carries on.
  const first = $('book').querySelector('[data-focus]');
  if (first)
    try {
      first.focus();
    } catch (e) {
      /* nothing to focus */
    }
  else padRow();
}
// B4f (Finish 5): on a pad there is no pointer, so Settings has a row in hand, lit, from the moment it opens (and from
// the moment a pad is taken up over the open page); on the keys it opens as before, the first arrow taking the first row
function padRow() {
  const book = $('book');
  if (ui.modal !== 'settings' || CTL.device === 'keys' || book.contains(document.activeElement)) return;
  const row = book.querySelector('[data-set]');
  if (row) row.focus({ preventScroll: true });
}
onDevice(padRow);
export function closePanel() {
  show('panel', false);
  ui.modal = null;
  ui.fromPause = false;
  setPaused(!!ui.inScene, 'the panel is closed');
}
// J16: controls that own Home, End, PageUp and PageDown themselves: text boxes, text areas, sliders, selects and
// anything editable. The panel's page keys must leave them alone (the keys keep their normal meaning there).
export function ownsPageKeys(el) {
  if (!el || el.nodeType !== 1) return false;
  if (el.isContentEditable) return true;
  const tag = el.tagName;
  if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (tag === 'INPUT') {
    const t = (el.type || 'text').toLowerCase();
    return !['checkbox', 'radio', 'button', 'submit', 'reset', 'image'].includes(t);
  }
  return false;
}
// one step of a slider or a list, sent on as the page's own change (bindSettings listens)
export function stepControl(el, dir) {
  if (!el) return false;
  if (el.tagName === 'SELECT') {
    const i = Math.max(0, Math.min(el.options.length - 1, el.selectedIndex + dir));
    if (i === el.selectedIndex) return true;
    el.selectedIndex = i;
  } else if (el.tagName === 'INPUT' && el.type === 'range') {
    const was = el.value;
    if (dir > 0) el.stepUp();
    else el.stepDown();
    if (el.value === was) return true;
  } else if (el.tagName === 'INPUT' && el.type === 'checkbox') {
    if (el.checked === dir > 0) return true;
    el.checked = dir > 0;
  } else return false;
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
  return true;
}
export function key(code) {
  // returns true when the interface used the key
  if (ui.modal === 'ledger') {
    if (ui.hooks.ledgerKey) ui.hooks.ledgerKey(code, 'keyboard');
    return true;
  }
  if (ui.modal === 'dialog') {
    if (code === 'KeyL' && ui.hooks.ledger) ui.hooks.ledger('keyboard');
    else if (code === 'KeyE' || code === 'Space' || code === 'Enter') advance();
    else if (/^Digit[1-9]$/.test(code)) pickOpt(+code.slice(5) - 1);
    return true;
  }
  if (ui.modal === 'talk') {
    if (code === 'Enter') $('tsend').click();
    else if (code === 'Escape') $('tbye').click();
    // B3b (verb book key.talk_leave): Backspace on an empty box steps back out of the talk
    else if (code === 'Backspace' && !$('tin').value) $('tbye').click();
    else if (code === 'KeyL' && document.activeElement !== $('tin') && ui.hooks.ledger)
      ui.hooks.ledger('keyboard');
    else if (ui.hooks.talkKey) ui.hooks.talkKey(code);
    return true;
  }
  if (ui.modal) {
    // the one-shot (the smoke run's fault): every panel, the pause menu first, can be worked by keys alone.
    // Up and down (or W and S, or Tab) move between its buttons; Enter, Space or E presses the one in hand.
    const book = $('book');
    const items = book ? [...book.querySelectorAll('button, [data-act], input, select')].filter((e) => !e.disabled && e.offsetParent !== null) : [];
    if (items.length && ui.modal !== 'file') {
      const at = items.indexOf(document.activeElement);
      const typing = document.activeElement && /^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName) && document.activeElement.type !== 'checkbox';
      if (code === 'ArrowDown' || code === 'Tab' || (code === 'KeyS' && !typing)) {
        items[(at + 1) % items.length].focus();
        return true;
      }
      if (code === 'ArrowUp' || (code === 'KeyW' && !typing)) {
        items[(at - 1 + items.length) % items.length].focus();
        return true;
      }
      // J14 F5: PageDown, PageUp, Home and End work the panel too. The browser scrolled the box on its own and
      // left the focus where it was, so the control in hand went off the page; here the focus and the view move
      // together, the item in hand always scrolled into sight.
      if (code === 'PageDown' || code === 'PageUp' || code === 'Home' || code === 'End') {
        if (ownsPageKeys(document.activeElement)) return false; // the control keeps its own page keys (J16)
        const box = book.getBoundingClientRect();
        // J16b and the advisor's ruling of 14 Dec 2026: all four page keys move the panel only among items that
        // do not own the page keys (a slider, select, text box or text area keeps the next key for itself; the
        // review's PageDown onto the sensitivity slider then changed the setting instead of paging). Home lands
        // on the first such item and End on the last (the same rule PageUp and PageDown follow). A menu whose
        // every item owns the page keys leaves focus where it is.
        const targets = items.filter((el) => !ownsPageKeys(el));
        if (!targets.length) return true;
        const list = targets;
        let n = -1;
        if (code === 'PageDown') n = list.findIndex((el) => el.getBoundingClientRect().bottom > box.bottom + 1);
        else if (code === 'PageUp') {
          for (let i = list.length - 1; i >= 0; i--) if (list[i].getBoundingClientRect().top < box.top - 1) { n = i; break; }
        } else n = code === 'Home' ? 0 : list.length - 1;
        if (n < 0) n = code === 'PageUp' ? 0 : list.length - 1;
        list[n].focus();
        if (list[n].scrollIntoView) list[n].scrollIntoView({ block: 'nearest' });
        return true;
      }
      if ((code === 'Enter' || ((code === 'Space' || code === 'KeyE') && !typing)) && at >= 0) {
        items[at].click();
        return true;
      }
      // B3b (Also 1): by pad alone every setting is changed: the D-pad's left and right step the slider or the list
      // in hand, as the keyboard's own arrows do
      if ((code === 'PadLeft' || code === 'PadRight') && at >= 0 && stepControl(items[at], code === 'PadRight' ? 1 : -1)) return true;
    }
    // the hands-on run's fault: the key that opened the paper map or the standing page puts it away again
    if ((ui.modal === 'map' && (code === 'Comma' || keyIs(code, 'key.map_close'))) || (ui.modal === 'reading' && keyIs(code, 'key.reading'))) {
      closePanel();
      return true;
    }
    if (code === 'Escape') {
      if (ui.modal !== 'end') {
        if ((G.story.phase === 'title' || ui.modal === 'file' || ui.fromPause) && ui.hooks.back) ui.hooks.back();
        else closePanel();
      }
    }
    return true;
  }
  return false;
}
export function titleMenu(items, on) {
  show('title', on);
  if (on)
    $('tmenu').innerHTML = items
      .map(
        (i) =>
          `<button class="btn ${i.alt ? 'alt' : ''}${i.cls ? ' ' + i.cls : ''}" data-act="${i.act}" data-arg="${i.arg || ''}">${esc(i.t)}</button>`,
      )
      .join('');
}
export const loaded = () => show('load', false);
export const loadMsg = (t) => {
  $('loadmsg').textContent = t;
};

export function settingsHTML() {
  const s = G.settings,
    sel = (k, opts) =>
      `<select data-set="${k}">${opts.map((o) => `<option ${s[k] === o ? 'selected' : ''}>${o}</option>`).join('')}</select>`,
    chk = (k) => `<input type="checkbox" data-set="${k}" ${s[k] ? 'checked' : ''}>`,
    rng = (k, a, b) =>
      `<input type="range" data-set="${k}" min="${a}" max="${b}" step="0.05" value="${s[k]}">`;
  const sizes = ['1280 x 720', '1600 x 900', '1920 x 1080', '1000 x 600'];
  return `<h1>Settings</h1><h2>Subtitles</h2><label>Subtitle size ${sel('subSize', ['Small', 'Standard', 'Large'])}</label><label>Subtitle box ${sel('subBox', ['No box', 'Half box', 'Full box'])}</label><label>Show who is speaking ${sel('subSpeaker', ['on', 'off'])}</label><label>Subtitles for street chatter ${chk('chatterSubs')}</label>
  <h2>Picture</h2><label>Window size ${sel('layout', sizes)}</label><label>Graphics quality ${sel('quality', ['low', 'medium', 'high'])}</label><label>Brightness ${rng('bright', 0.7, 1.4)}</label><label>Hold the frame rate by lowering resolution ${chk('autoRes')}</label><label>Bloom on lamps and windows ${chk('bloom')}</label><label>Reduce motion (no camera shake) ${chk('reduceMotion')}</label>${(() => {
    // AX-11: the colour-blind filter, off to begin with (the row's words and values are ui-text.json's)
    const r = axChoice(COLOUR_FILTER.id);
    return `<label title="${esc(r.line)}">${esc(r.label)} ${sel(COLOUR_FILTER.key, r.values)}</label>`;
  })()}${(() => {
    // AX-03: the motion blur switch, off to begin with (5.12.2 Switches; the row's words are ui-text.json's)
    const r = axRow(MOTION_BLUR.id);
    return `<label title="${esc(r.line)}">${esc(r.label)} ${chk(MOTION_BLUR.key)}</label>`;
  })()}
  <h2>Play</h2><label>Mouse sensitivity ${rng('sens', 0.3, 2.5)}</label><label>Invert vertical look ${chk('invertY')}</label><label>Touch controls ${chk('touch')}</label><label>Show control prompts ${chk('prompts')}</label>${(() => {
    // B4f (Finish 1; AX-05): a run or a guard by one press in place of a hold, off to begin with (the row's words are ui-text.json's)
    const r = axRow('ax.hold_as_tap');
    return `<label title="${esc(r.line)}">${esc(r.label)} ${chk('holdAsTap')}</label>`;
  })()}<label>Show first hints ${chk('hints')}</label>
  <h2>Assists</h2><label>Seeing: outline the people he can see who are facing him ${chk('eyes')}</label><label>Slower fights ${chk('slowFights')}</label><label>Driving help ${chk('driveHelp')}</label><label>Longer walks for a witness ${chk('longWalks')}</label><label>Hints again ${chk('hintsAgain')}</label><label>Sound shown in words ${chk('soundShown')}</label>
  <h2>Live talk</h2><label>Let an AI voice what people say when he talks freely ${chk('liveTalk')}</label><p>The game always decides what happens. With this off, people answer in their written lines.</p>
  <h2>Sound</h2>${VOLUMES.map((v) => {
    // AX-04: five sliders, each 0 to 100, each its own bus (the words, ends and defaults are ui-text.json's rows)
    const r = axRow(v.id);
    return `<label title="${esc(r.line)}">${esc(r.label)} <input type="range" data-set="${v.key}" min="${r.min}" max="${r.max}" step="${num('audio.slider_step')}" value="${s[v.key]}"></label>`;
  }).join('')}${SOUND_SWITCHES.map((w) => {
    const r = axRow(w.id);
    return `<label title="${esc(r.line)}">${esc(r.label)} ${chk(w.key)}</label>`;
  }).join('')}
  <h2>Reading aloud</h2>${READ_SWITCHES.map((w) => {
    // AX-09: read menus aloud, and the prompts in play, each off until asked for
    const r = axRow(w.id);
    return `<label title="${esc(r.line)}">${esc(r.label)} ${chk(w.key)}</label>`;
  }).join('')}<div class="row"><button class="btn" data-act="back">Back</button></div>`;
}
export function bindSettings(onChange) {
  $('book')
    .querySelectorAll('[data-set]')
    .forEach((el) => {
      el.onchange = el.oninput = () => {
        const k = el.dataset.set;
        G.settings[k] = el.type === 'checkbox' ? el.checked : el.type === 'range' ? +el.value : el.value;
        saveSettings();
        onChange(k);
      };
    });
}
export { $, DATE };
// FAULTS on screen (TP-08.4; A1 Finish): every fault a system kept is drawn, newest last, while there is any.
let faultsShown = '';
export function showFaults(list) {
  const el = document.getElementById('faults');
  if (!el) return;
  const text = list && list.length ? list.map((f) => String(f).split('\n')[0].slice(0, 300)).join(' | ') : '';
  if (text === faultsShown) return;
  faultsShown = text;
  el.style.display = text ? 'block' : 'none';
  const body = document.getElementById('faultsText');
  if (body) body.textContent = text;
}
// The systems reach the screen only through game/out.js (9.13.1: no layer calls upward).
plug({ sub, say, choose, scene, panel, closePanel, showWatch, noted, tomName, after, fade, bubble });
