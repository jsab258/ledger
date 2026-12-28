// batch.mjs jobs.json out.bin : many people walk straight on, one after the other; [{v, sec, seed, sheet, how, yaw}] -> frames, all of equal length. For the fitting programs: here nobody starts from src/middle.js
import fs from 'fs'; import { straight } from './walk-out.mjs';
const [, , i, o] = process.argv; fs.writeFileSync(o, Buffer.concat(JSON.parse(fs.readFileSync(i)).map(j => Buffer.from(straight(j.v, j.sec ?? 14, { ...j, sheet: { plain: 1, ...j.sheet } }).buffer))));
