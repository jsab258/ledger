// pagewalks.mjs realdir : the few recordings the page shows beside the code (compare button only), packed small -> page/walks.json
import fs from 'fs'; import { NJ } from '../src/body.js'; import { loadReal } from './shootreal.mjs'; import { someone } from './someone.mjs';
const dir = process.argv[2], L = [['35_01', 'Walks', 0, 99, 31], ['08_04', 'Strolls', 0, 99, 34], ['16_17', 'Turns the corner', 0, 99, 16], ['47_01', 'There and back', 3, 11, 47], ['82_08', 'Stands, sets off', 5, 12.5, 82], ['16_33', 'Stops', 0, 99, 33], ['69_13', 'Turns on the spot', 0, 7, 69], ['16_57', 'Runs, stops', 0, 99, 57]];
const out = L.map(([c, name, a, z, seed]) => {
  const r = loadReal(dir, c), F = r.F.slice(Math.round(a * 60), Math.round(z * 60)), n = F.length, per = 3 + NJ * 3 + NJ * 4, B = new Int16Array(n * per), b = r.body;
  F.forEach((f, i) => { const o = i * per; for (let k = 0; k < 3; k++) B[o + k] = Math.round(f[k] * 1000); for (let j = 0; j < NJ * 3; j++) B[o + 3 + j] = Math.round((f[j] - f[j % 3]) * 10000); for (let j = 0; j < NJ * 4; j++) B[o + 3 + NJ * 3 + j] = Math.round(f[NJ * 3 + j] * 32767); });
  return { clip: c, name, seed, n, sheet: someone(seed), body: { off: Array.from(b.off, x => +x.toFixed(5)), height: b.height, ankle: b.ankle, heelBack: b.heelBack, toeLen: b.toeLen }, data: Buffer.from(B.buffer).toString('base64') };
});
fs.writeFileSync(new URL('../page/walks.json', import.meta.url), '[\n' + out.map(o => JSON.stringify(o)).join(',\n') + '\n]\n'); console.log(out.map(o => `${o.clip} ${o.name} ${(o.n / 60).toFixed(1)} s`).join('\n'), (fs.statSync(new URL('../page/walks.json', import.meta.url)).size / 1e6).toFixed(2), 'MB');
