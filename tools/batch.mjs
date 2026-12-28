// batch.mjs jobs.json out.bin : many people walk straight on, one after the other; [{v, sec, seed, sheet, how, yaw}] -> frames, all of equal length
import fs from 'fs'; import { straight } from './walk-out.mjs';
const [, , i, o] = process.argv; fs.writeFileSync(o, Buffer.concat(JSON.parse(fs.readFileSync(i)).map(j => Buffer.from(straight(j.v, j.sec ?? 14, j).buffer))));
