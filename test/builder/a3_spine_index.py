#!/usr/bin/env python3
"""Builds: TP-03.1 TP-03.2 TP-03.3 TP-03.4 TP-03.5 9.13.2 (A3: the game loads every data home).
Writes src/game/spine_files.js, the static list of every JSON file in data/ that the game reads (each home of A3's
Builds line; data/tools/ and schemas.json are the validator's, not the game's), each bundled as its text (esbuild's
text import) so the page pays a string, not 4 MB of object literals, before its title; src/game/spine.js parses a
file on first use. tune.json and fares.json are left out: data.js and tune/fares.js import them as JSON already.
Run it again whenever a data file is added or removed.
  python3 test/builder/a3_spine_index.py"""
import glob, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..'))
DATA = os.path.join(REPO, 'data')
OUT = os.path.join(REPO, 'src', 'game', 'spine_files.js')


def main():
    rels = sorted(os.path.relpath(p, DATA).replace(os.sep, '/') for p in glob.glob(os.path.join(DATA, '**', '*.json'), recursive=True))
    rels = [r for r in rels if not r.startswith('tools/') and r not in ('schemas.json', 'tune.json', 'fares.json')]
    out = ['// Builds: TP-03.1 TP-03.2 TP-03.3 TP-03.4 TP-03.5 9.13.2 (A3, the data spine: every data home the game reads).',
           '// Made by test/builder/a3_spine_index.py from data/ (%d files); run that again when a data file is added or removed,' % len(rels),
           '// never edit by hand. Each file comes as its text; src/game/spine.js, its one reader, parses it on first use.']
    for i, r in enumerate(rels):
        out.append("import f%d from '../../data/%s' with { type: 'text' };" % (i, r))
    out.append('export const TEXTS = {')
    for i, r in enumerate(rels):
        out.append("  '%s': f%d," % (r, i))
    out.append('};')
    with open(OUT, 'w', encoding='utf-8') as fh:
        fh.write('\n'.join(out) + '\n')
    print('%d data files listed in %s' % (len(rels), os.path.relpath(OUT, REPO)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
