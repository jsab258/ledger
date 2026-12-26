// Makes after.html: every module here, the typefaces and the six example evenings in one file that opens by a double
// click. A page opened from a folder may not load modules, so they are laid one after the other, each in its own room.
// The game does not need this: it takes index.js as it stands. node make.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const here = (f) => new URL('./' + f, import.meta.url), text = (f) => readFileSync(here(f), 'utf8');
const ORDER = ['words.js', 'record.js', 'facts.js', 'tell.js', 'sides.js', 'fonts.js', 'style.js', 'leaf.js', 'end.js', 'table.js', 'pad.js', 'name.js', 'store.js', 'index.js'];
const room = (f) => 'M_' + f.replace(/\W/g, '_');
const pairs = (s) => s.split(',').map((x) => x.trim()).filter(Boolean).map((x) => x.split(/\s+as\s+/));
export function bundle() {
  const had = {};
  return ORDER.map((f) => {
    const out = [];
    let t = text(f);
    if (f === 'fonts.js') t = t.replace(/new URL\('\.\/(fonts\/[^']+)', import\.meta\.url\)\.href/g, (_, p) => "'data:font/woff;base64," + readFileSync(here(p)).toString('base64') + "'");
    t = t.replace(/^import \{([^}]*)\} from '\.\/([^']+)';$/gm, (_, l, m) => 'const { ' + pairs(l).map(([a, b]) => (b ? a + ': ' + b : a)).join(', ') + ' } = ' + room(m) + ';')
      .replace(/^import \* as (\w+) from '\.\/([^']+)';$/gm, (_, n, m) => 'const ' + n + ' = ' + room(m) + ';')
      .replace(/^export \{([^}]*)\} from '\.\/([^']+)';$/gm, (_, l, m) => { for (const [a, b] of pairs(l)) out.push((b || a) + ': ' + room(m) + '.' + a); return ''; })
      .replace(/^export \{([^}]*)\};$/gm, (_, l) => { for (const [a, b] of pairs(l)) out.push((b || a) + ': ' + a); return ''; })
      .replace(/^export (async function|function|const) (\w+)/gm, (_, k, n) => { out.push(n); return k + ' ' + n; });
    // whatever one asks another for must be there
    had[f] = out.map((x) => x.split(':')[0]);
    for (const [, l, m] of text(f).matchAll(/^(?:import|export) \{([^}]*)\} from '\.\/([^']+)';$/gm)) for (const [a] of pairs(l)) if (!had[m] || !had[m].includes(a)) throw new Error(f + ' asks ' + m + ' for ' + a + ', which is not there');
    if (/^(import|export) /m.test(t)) throw new Error('not understood in ' + f + ': ' + t.match(/^(import|export) .*/m)[0]);
    return '// ---- ' + f + '\nconst ' + room(f) + ' = (() => {\n' + t + '\nreturn { ' + out.join(', ') + ' };\n})();';
  }).join('\n');
}
const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Evenings on Quay Street</title>
<style>html, body { margin: 0; height: 100%; background: #231c16; } #page { position: fixed; inset: 0; }</style>
</head>
<body>
<div id="page"></div>
<script type="application/json" id="six">__SIX__</script>
<script>
__ALL__
// Six evenings by people who never lived. In the game the page stands over the picture, and "a new evening" starts one.
const { showTable, showEnd, store } = M_index_js, root = document.getElementById('page'), six = JSON.parse(document.getElementById('six').textContent);
const ask = new URLSearchParams(location.search), one = six.find((e) => e.name.toLowerCase() === (ask.get('evening') || '').toLowerCase());
window.after = { M: M_index_js, six };
(function open(first) {
  const h = first && one ? showEnd(root, one, six, { keep: false }) : showTable(root, six);
  window.after.now = h;
  h.next.then((r) => {
    if (r.what === 'new') window.after.asked = r.name;
    open(false);
  });
})(true);
void store;
</script>
</body>
</html>
`;
if (process.argv[1] && process.argv[1].endsWith('make.mjs')) {
  const six = JSON.stringify(JSON.parse(text('example/evenings.json'))).replace(/</g, '\\u003c');
  const html = page.replace('__SIX__', () => six).replace('__ALL__', () => bundle().replace(/<\/script/g, '<\\/script'));
  writeFileSync(here('after.html'), html);
  console.log('after.html', Math.round(html.length / 1024), 'KB');
}
