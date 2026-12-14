// Telemetry of one scripted run: one row per physics step, the exact columns of the driving-study format.
//
// A row is the state at time t (the start of a physics step) together with the inputs the script applies
// during that step. Row 0 is the reset state. Every number is rounded once, when it is recorded, to the
// decimals below; the results are worked out from those rounded numbers and the CSV file prints the same
// numbers, so anyone who reads the file can reproduce the results exactly.
export const CAR_NAME = 'browser-round3';
// [column, decimals]; phase is text.
export const COLUMNS = [
  ['t', 6], ['x', 5], ['y', 5], ['heading', 6], ['speed', 5], ['yaw_rate', 6], ['lat_g', 5], ['long_g', 5],
  ['roll_deg', 4], ['pitch_deg', 4], ['front_load_share', 5], ['steer', 5], ['throttle', 4], ['brake', 4], ['handbrake', 0],
  ['phase', -1], ['cam_dist', 4], ['cam_height', 4], ['cam_fov', 3], ['cam_lag', 3], ['wfl_x', 5], ['wfl_y', 5], ['wfr_x', 5], ['wfr_y', 5],
];
export const COLUMN_NAMES = COLUMNS.map((c) => c[0]);
const TEN = [1, 10, 100, 1000, 10000, 100000, 1000000];
const NUM = COLUMNS.filter((c) => c[1] >= 0), POW = {}; for (const [n, d] of NUM) POW[n] = TEN[d];

export class Telemetry {
  // name: the file name without extension (D1, D2-30, D2-wet-30 ...). meta: max_steer_deg, wheelbase.
  constructor(name, meta) {
    this.name = name; this.meta = { max_steer_deg: meta.max_steer_deg, wheelbase: meta.wheelbase, car: CAR_NAME };
    this.n = 0; this.cap = 4096; this.phases = []; this.phase = new Uint8Array(this.cap); this.c = {};
    for (const [k] of NUM) this.c[k] = new Float64Array(this.cap);
  }
  grow() {
    const cap = this.cap * 2;
    for (const [k] of NUM) { const a = new Float64Array(cap); a.set(this.c[k]); this.c[k] = a; }
    const p = new Uint8Array(cap); p.set(this.phase); this.phase = p; this.cap = cap;
  }
  // row: an object with every numeric column and a phase name.
  push(row) {
    if (this.n === this.cap) this.grow();
    const i = this.n++;
    for (let j = 0; j < NUM.length; j++) { const k = NUM[j][0], m = POW[k]; this.c[k][i] = Math.round(row[k] * m) / m; }
    let pi = this.phases.indexOf(row.phase); if (pi < 0) { pi = this.phases.length; this.phases.push(row.phase); }
    this.phase[i] = pi;
  }
  phaseAt(i) { return this.phases[this.phase[i]]; }
  // index of the first row in a phase, or -1
  firstOf(name, from = 0) { const pi = this.phases.indexOf(name); if (pi < 0) return -1; for (let i = from; i < this.n; i++) if (this.phase[i] === pi) return i; return -1; }
  get file() { return this.name + '.csv'; }

  toCSV() {
    const out = ['# max_steer_deg=' + this.meta.max_steer_deg, '# wheelbase=' + this.meta.wheelbase, '# car=' + this.meta.car, COLUMN_NAMES.join(',')];
    const c = this.c, row = new Array(COLUMNS.length);
    for (let i = 0; i < this.n; i++) {
      for (let j = 0; j < COLUMNS.length; j++) { const k = COLUMNS[j][0], d = COLUMNS[j][1]; row[j] = d < 0 ? this.phases[this.phase[i]] : c[k][i].toFixed(d); }
      out.push(row.join(','));
    }
    return out.join('\n') + '\n';
  }

  // Read a file written by toCSV (or by another tool in the same format) back into a Telemetry.
  static fromCSV(name, text) {
    const meta = {}, lines = text.split(/\r?\n/); let head = null, T = null;
    for (const ln of lines) {
      if (!ln) continue;
      if (ln[0] === '#') { const m = /^#\s*([\w.]+)\s*=\s*(.*)$/.exec(ln); if (m) meta[m[1]] = isNaN(Number(m[2])) ? m[2] : Number(m[2]); continue; }
      if (!head) { head = ln.split(','); T = new Telemetry(name, meta); if (meta.car) T.meta.car = meta.car; continue; }
      const f = ln.split(','), row = {};
      for (let j = 0; j < head.length; j++) row[head[j]] = head[j] === 'phase' ? f[j] : Number(f[j]);
      T.push(row);
    }
    return T;
  }
}
