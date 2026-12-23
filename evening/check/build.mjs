// Puts the rules, the data, the stand-in and the page into one file: evening/play.html, opened by a double click.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { HOME, loadData, ruleFiles } from './load.mjs';
import { bundle } from './bundle.mjs';
const code = '(() => {\n\'use strict\';\nconst DATA = ' + JSON.stringify(loadData()) + ';\nconst PLACES = ' + JSON.stringify(JSON.parse(readFileSync(join(HOME, 'play/stage.json'), 'utf8'))) + ';\n' + bundle(ruleFiles().map((f) => 'rules/' + f).concat('play/standin.js', 'play/tell.js', 'play/page.js')) + '\n})();';
const names = {}, twice = [];
for (const m of code.matchAll(/^(?:const|let|function) ([\w$]+)/gm)) names[m[1]] ? twice.push(m[1]) : (names[m[1]] = true);
if (twice.length) throw new Error('two files use the same name: ' + twice.join(', '));
new (await import('node:vm')).default.Script(code); // fails here, not in the page, when two files share a name
const html = readFileSync(join(HOME, 'play/page.html'), 'utf8').replace('/*HERE*/', () => code.replace(/<\/script/g, '<\\/script'));
writeFileSync(join(HOME, 'play.html'), html);
console.log('play.html: ' + Math.round(html.length / 1024) + ' KB');
