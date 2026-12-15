// Keeps the latest telemetry of every run, and builds the files that leave the page: results JSON, telemetry
// CSV, settings JSON, and the combined "settings and results" export.
import { metricsFrom, resultsFile } from './analysis.js';
import { PARAM_DEFS, defaultParams } from './params.js';
import { CAR_NAME } from './telemetry.js';
import { digestOf } from './zip.js';

// Canonical order of the runs: D1, D2-30 .. D2-wet-70, D3, D4-30 .. D4-50, D5 .. D8.
const rank = (n) => { const m = /^D(\d)(?:-(wet-)?(\d+))?$/.exec(n); return m ? Number(m[1]) * 1000 + (m[2] ? 500 : 0) + Number(m[3] || 0) : 99999; };
export const SETTINGS_FORMAT = 'quay-run-settings-2';

export class Results {
  constructor() { this.runs = {}; this.stale = false; this.when = null; this.aids = 1; }   // aids: the driver aids the kept runs were driven with
  get names() { return Object.keys(this.runs).sort((a, b) => rank(a) - rank(b)); }
  get any() { return this.names.length > 0; }
  clear() { this.runs = {}; this.stale = false; this.when = null; }
  // Take in a finished session: the drives it ran replace their earlier runs (a new D4 may stop at another speed).
  take(session, ids, aids = 1) {
    if (this.stale || this.aids !== aids) this.clear();           // old runs were measured with other settings or other aids
    this.aids = aids;
    for (const id of ids) for (const n of Object.keys(this.runs)) if (n === id || n.startsWith(id + '-')) delete this.runs[n];
    for (const n of session.order) this.runs[n] = session.runs[n];
    this.when = new Date().toISOString();
  }
  metrics() { return metricsFrom(this.runs); }
  // names of the runs that belong to the given drives (all when ids is null)
  runsOf(ids) { return this.names.filter((n) => !ids || ids.some((id) => n === id || n.startsWith(id + '-'))); }
  csvFiles(ids, prefix = '') { return this.runsOf(ids).map((n) => ({ name: prefix + n + '.csv', text: this.runs[n].toCSV() })); }
  digest(ids) { return digestOf(this.csvFiles(ids)); }
  resultsJSON(set) { return resultsFile(this.metrics(), set); }
}

// ---- settings files
export function settingsJSON(params, name, set, aids = 1) {
  const defs = defaultParams(), values = {}, changed = {};
  for (const d of PARAM_DEFS) { values[d.k] = params[d.k]; if (params[d.k] !== defs[d.k]) changed[d.k] = { default: defs[d.k], value: params[d.k] }; }
  const info = {}; for (const d of PARAM_DEFS) info[d.k] = { group: d.g, label: d.l, unit: d.u, nearest_in_unreal: d.ue };
  return {
    format: SETTINGS_FORMAT, car: CAR_NAME, name: name || 'default', date: new Date().toISOString(), target_set: set,
    gearbox: 'automatic', driver_aids: aids ? 'mild' : 'none',
    note: 'Settings of the browser car. They do not carry over to another physics engine: what carries over is the behaviour the scripted drives measure.',
    changed_from_defaults: changed, values, info,
  };
}
// Read settings back from a settings file, from an "export settings and results" file, or from a bare
// { key: value } object. Returns { values, taken, skipped, name, target_set }.
export function readSettings(text) {
  let j; try { j = JSON.parse(text); } catch (e) { throw new Error('That file is not valid JSON.'); }
  if (!j || typeof j !== 'object') throw new Error('That file holds no settings.');
  const src = j.settings && j.settings.values ? j.settings : j, vals = src.values && typeof src.values === 'object' ? src.values : src;
  const values = {}, skipped = []; let taken = 0;
  for (const d of PARAM_DEFS) {
    if (!(d.k in vals)) continue;
    const v = Number(vals[d.k]); if (!isFinite(v)) { skipped.push(d.k); continue; }
    values[d.k] = Math.min(d.max, Math.max(d.min, v)); taken++;
  }
  if (!taken) throw new Error('No known settings in that file.');
  return { values, taken, skipped, name: typeof src.name === 'string' ? src.name : null, target_set: typeof src.target_set === 'string' ? src.target_set : null, aids: src.driver_aids === 'mild' ? 1 : src.driver_aids === 'none' ? 0 : null };
}
// One JSON holding the full settings and the latest results together, with the date and a short name.
export function settingsAndResults(params, name, set, results, aids = 1) {
  return {
    format: 'quay-run-settings-and-results-2', name: name || 'default', date: new Date().toISOString(), car: CAR_NAME,
    settings: settingsJSON(params, name, set, aids),
    results: results.resultsJSON(set),
    results_measured: results.when,
    results_match_settings: results.any && !results.stale,
    telemetry_digest: results.any ? results.digest(null) : null,
    runs: results.names,
  };
}
