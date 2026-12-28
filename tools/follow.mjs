// follow.mjs realdir outdir seeds [clips...] : the code on the paths of the recordings, frames for the measuring programs (outdir/clip.seed.bin)
import fs from 'fs'; import { loadReal } from './shootreal.mjs'; import { follow } from './pair.mjs';
const [, , dir, out, seeds, ...clips] = process.argv, L = JSON.parse(fs.readFileSync(new URL('../ref/LIST.json', import.meta.url))); fs.mkdirSync(out, { recursive: true });
for (const c of L) { if (clips.length && !clips.includes(c.clip)) continue; const r = loadReal(dir, c.clip); for (let s = 1; s <= +seeds; s++) { const { F } = follow(r, { seed: s * 17 + 3, gait: c.what.startsWith('run') ? undefined : 'walk' }); fs.writeFileSync(`${out}/${c.clip}.${s}.bin`, Buffer.concat(F.map(f => Buffer.from(f.buffer)))); } }
