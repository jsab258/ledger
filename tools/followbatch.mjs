// followbatch.mjs jobs.json realdir out.bin : one person after the other on the same recorded paths; jobs: {clips, cut (pictures), list: [{sheet, how}]} -> frames of all, clip after clip. For followfit.py
import fs from 'fs'; import { loadReal } from './shootreal.mjs'; import { follow } from './pair.mjs';
const [, , j, dir, out] = process.argv, J = JSON.parse(fs.readFileSync(j)), L = JSON.parse(fs.readFileSync(new URL('../ref/LIST.json', import.meta.url))), fd = fs.openSync(out, 'w');
const R = J.clips.map(c => { const r = loadReal(dir, c); return { c, r: J.cut && r.F.length > J.cut ? { ...r, F: r.F.slice(0, J.cut) } : r, q: L.find(x => x.clip === c) }; }), n = [];
for (const p of J.list) for (const { c, r, q } of R) { const { F } = follow(r, { seed: 5, how: p.how, sheet: p.sheet, gait: q.what.startsWith('run') ? undefined : 'walk' }); if (n.length < R.length) n.push(F.length); for (const f of F) fs.writeSync(fd, Buffer.from(f.buffer, f.byteOffset, f.byteLength)); }
fs.closeSync(fd); fs.writeFileSync(out + '.json', JSON.stringify(n));
