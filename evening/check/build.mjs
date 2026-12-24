// Puts the rules, the data, the stand-in and the page into one file: evening/play.html, opened by a double click.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { deflateRawSync } from 'node:zlib';
import { HOME, loadData, ruleFiles } from './load.mjs';
import { bundle } from './bundle.mjs';
const code = '\'use strict\';\nconst PLACES = ' + JSON.stringify(JSON.parse(readFileSync(join(HOME, 'play/stage.json'), 'utf8'))) + ';\n' + bundle(ruleFiles().map((f) => 'rules/' + f).concat('play/standin.js', 'play/tell.js', 'play/page.js'));
const names = {}, twice = [];
for (const m of code.matchAll(/^(?:const|let|function) ([\w$]+)/gm)) names[m[1]] ? twice.push(m[1]) : (names[m[1]] = true);
if (twice.length) throw new Error('two files use the same name: ' + twice.join(', '));
new (await import('node:vm')).default.Script(code); // fails here, not in the page, when two files share a name
// rules, words and page are packed small, and the page unpacks them when it opens: as they stand they would be over two
// megabytes. To read them, read the files they come from.
const packed = deflateRawSync(Buffer.from(JSON.stringify({ code, data: loadData() })), { level: 9 }).toString('base64');
const html = readFileSync(join(HOME, 'play/page.html'), 'utf8').replace('/*HERE*/', () => `const PACKED = '${packed}';
new Response(new Blob([Uint8Array.from(atob(PACKED), (c) => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).json().then(({ code, data }) => new Function('DATA', code)(data));`);
writeFileSync(join(HOME, 'play.html'), html);
console.log('play.html: ' + Math.round(html.length / 1024) + ' KB');
// Three evenings to read, for whoever would sooner not play: one who tries to be decent, one who lies, one who hits.
const { execFileSync } = await import('node:child_process'), { mkdirSync } = await import('node:fs');
mkdirSync(join(HOME, 'samples'), { recursive: true });
for (const [kind, seed, name] of [['helper', 41, 'decent'], ['liar', 31, 'lies'], ['brutal', 5, 'hits']]) writeFileSync(join(HOME, 'samples', name + '.txt'), execFileSync(process.execPath, [join(HOME, 'check/read.mjs'), kind, String(seed)], { encoding: 'utf8' }).trimStart());
// And the witness laid out: the same window, the same dice, and what each of his answers to who saw it changes.
const { tell } = await import('./witness.mjs'), page = ['THE SAME WINDOW, AND EVERY ANSWER TO WHO SAW IT', '', 'A van stands so that only one of them has the view. Under each answer: what is said at the door, what is said and', 'done afterwards that would not have been, what does not happen now, and what the Ledger has of it.'];
for (const [who, name] of [['ada', 'ADA VANE SAW'], ['peart', 'HERBERT PEART SAW'], ['jason', 'THE LAD AT THE PHONE BOX SAW']]) page.push('', '', '='.repeat(name.length), name, '='.repeat(name.length) + tell(who).text);
writeFileSync(join(HOME, 'samples/witness.txt'), page.join('\n') + '\n');
console.log('samples: decent, lies, hits, witness');
