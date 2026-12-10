// Builds: AX-04 AX-09 AX-11 AX-03 (the audio options, the read-menus-aloud switches, the colour-blind filter and the
// motion blur switch as settings rows). Each row's words,
// its default and a slider's ends are data/ui-text.json's accessibility.options (ax.vol_*, ax.mono,
// ax.voices_clear, ax.loud_softening, ax.read_menus, ax.read_prompts); no number is written here. The sound
// itself is src/audio.js, the speech src/narrate.js, the page src/ui.js settingsHTML.
import UI_TEXT from '../data/ui-text.json' with { type: 'text' };
import { clamp } from './util.js';

const UI = JSON.parse(UI_TEXT);
const BY_ID = new Map(UI.accessibility.options.map((o) => [o.id, o]));
// a settings key, its data row and, for a volume, the one bus it sets
export const VOLUMES = [
  { key: 'volMaster', id: 'ax.vol_master', bus: 'master' },
  { key: 'volVoices', id: 'ax.vol_voices', bus: 'voices' },
  { key: 'volEffects', id: 'ax.vol_effects', bus: 'effects' },
  { key: 'volStreet', id: 'ax.vol_street', bus: 'street' },
  { key: 'volMusic', id: 'ax.vol_music', bus: 'music' },
];
export const SOUND_SWITCHES = [
  { key: 'mono', id: 'ax.mono' },
  { key: 'voicesClear', id: 'ax.voices_clear' },
  { key: 'loudSoftening', id: 'ax.loud_softening' },
];
// AX-11: the colour-blind filter, a choice of the row's own values (off first). The filter itself is src/render/look.js.
export const COLOUR_FILTER = { key: 'colourFilter', id: 'ax.colour_filter' };
// AX-03: the motion blur switch, off to begin with (5.12.2; the blur itself is src/render/motion.js)
export const MOTION_BLUR = { key: 'motionBlur', id: 'ax.motion_blur' };
export function axChoice(id) {
  const o = BY_ID.get(id);
  if (!o) throw new Error('data/ui-text.json holds no option called ' + id);
  return { id, label: o.label, line: o.line, values: o.values.slice(), def: o.default };
}
export const READ_SWITCHES = [
  { key: 'readMenus', id: 'ax.read_menus' },
  { key: 'readPrompts', id: 'ax.read_prompts' },
];
const ends = (o) => {
  const m = /(\d+)\s+to\s+(\d+)/.exec((o.values || [])[0] || '');
  return m ? [+m[1], +m[2]] : null;
};
// one row as the page needs it: its label, its one plain line (AX-08), a slider's ends and the default
export function axRow(id) {
  const o = BY_ID.get(id);
  if (!o) throw new Error('data/ui-text.json holds no option called ' + id);
  const e = ends(o);
  return { id, label: o.label, line: o.line, min: e ? e[0] : null, max: e ? e[1] : null, def: e ? +o.default : o.default === 'on' };
}
// the defaults of every row here, by settings key (a slider's number, a switch's on or off)
export function axDefaults() {
  const d = {};
  for (const r of [...VOLUMES, ...SOUND_SWITCHES, ...READ_SWITCHES]) d[r.key] = axRow(r.id).def;
  d[COLOUR_FILTER.key] = axChoice(COLOUR_FILTER.id).def;
  d[MOTION_BLUR.key] = axRow(MOTION_BLUR.id).def;
  return d;
}
// a volume as a share of its slider's length, nought at the bottom and one at the top
export function volumeShare(settings, row) {
  const r = axRow(row.id),
    v = settings[row.key];
  return clamp(((typeof v === 'number' && isFinite(v) ? v : r.def) - r.min) / (r.max - r.min), 0, 1);
}
// the two words of a switch, as the rows give them (on, off)
export const ON_OFF = BY_ID.get('ax.read_menus').values;
// the first-menu offer of AX-09 (menus.title.first_run_offers, menu.first.narration): its question and two answers
export function narrationOffer() {
  const o = (UI.menus.title.first_run_offers || []).find((r) => r.id === 'menu.first.narration');
  return o ? { text: o.text, no: o.options[0], yes: o.options[1] } : null;
}
