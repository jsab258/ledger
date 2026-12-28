// someone.mjs - a person drawn by chance out of crowd.json (person.py): someone(seed) -> sheet for the walker
import fs from 'fs'; let C = null;
export function someone(seed) { if (!C) C = JSON.parse(fs.readFileSync(new URL('./crowd.json', import.meta.url))); let t = (seed + 0x6D2B79F5) >>> 0; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return C[1 + ((t ^ (t >>> 14)) >>> 0) % (C.length - 1)]; }
