// Checks a file of rows (a JSON list) in words.  node tools/rows.mjs myrows.json
import fs from 'node:fs'; import { check } from '../machine/rows.js';
const file = process.argv[2]; if (!file) { console.log('node tools/rows.mjs myrows.json'); process.exit(1); }
let rows; try { rows = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { console.log('This is no JSON list: ' + e.message); process.exit(1); }
if (!Array.isArray(rows)) rows = [rows]; let bad = 0; rows.forEach((r, i) => { try { check(r); console.log(`row ${i + 1}: can be made  (${r.act}${r.whom ? ', two people' : ''})`); } catch (e) { bad++; console.log(`row ${i + 1}: ${e.message}`); } }); console.log(bad ? `${bad} of ${rows.length} rows cannot be made as they stand.` : `All ${rows.length} rows can be made.`); process.exit(bad ? 2 : 0);
