#!/usr/bin/env python3
"""A3-O1: the data spine is there, valid and loaded.
Source: A3 Finish "every loaded record valid by schema, with its src"; A3 Builds (the data homes); TP-03.1 to TP-03.5,
9.13.2; BUILD-METHOD 4.12 (the data validator); TECH-PLAN 3. Three parts, all must hold:
 a. every home in A3's Builds line is present in the game's data/ (a folder holds every file the blueprint's folder
    holds, by name; lines/own-*.json every own-lines file the blueprint holds);
 b. harness/data_validator.py --data data reads 0 failures (schema, src on every record, the 120 s clock);
 c. the game's own bundle (src/main.js, esbuild's metafile) reads each home: a file home itself, a folder or glob home
    at least one of its files. tools/, map-topdown.svg and schemas.json are exempt from c (tools and pictures are
    not records; schemas.json is read by the validator)."""
import json, os, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from a3lib import HOMES, GAME_DATA, BLUE, REPO, HERE, home_files, emit

NOT_LOADED = {'tools/', 'map-topdown.svg', 'schemas.json'}
missing = []
for h in HOMES:
    blue = [os.path.relpath(f, BLUE) for f in home_files(BLUE, h) if '/wave2/' not in f]
    game = {os.path.relpath(f, GAME_DATA) for f in home_files(GAME_DATA, h)}
    if not game:
        missing.append(h)
    elif h.endswith('/') or '*' in h:
        lack = [b for b in blue if b not in game]
        if lack:
            missing.append('%s (%d of %d files absent, e.g. %s)' % (h, len(lack), len(blue), lack[0]))

v = subprocess.run([sys.executable, os.path.join(REPO, 'harness', 'data_validator.py'), '--data', GAME_DATA, '--json'],
                   capture_output=True, text=True)
out = v.stdout
try:
    vj = json.loads(out[:out.rindex('}') + 1])
except Exception:
    vj = {'fails': ['validator gave no record: ' + (out + v.stderr)[-300:]], 'files': 0}
vfails = len(vj.get('fails', [])) if v.returncode else 0
if v.returncode and not vfails:
    vfails = 1

b = subprocess.run(['node', os.path.join(HERE, 'bundle-inputs.mjs')], capture_output=True, text=True)
try:
    inputs = set(json.loads(b.stdout.strip().splitlines()[-1])['inputs'])
except Exception:
    inputs = set()
rel_data = os.path.relpath(GAME_DATA, REPO)
unloaded = []
for h in HOMES:
    if h in NOT_LOADED:
        continue
    files = [os.path.join(rel_data, os.path.relpath(f, GAME_DATA)) for f in home_files(GAME_DATA, h)]
    if not files or not any(f in inputs for f in files):
        unloaded.append(h)

ok = not missing and vfails == 0 and not unloaded and bool(inputs)
emit('the data spine present, valid by schema with src, and loaded by the game', ok,
     'homes missing %d, validator failures %d over %s files (%s of %s records without src), homes the bundle does not read %d'
     % (len(missing), vfails, vj.get('files'), vj.get('records_without_src'), vj.get('records'), len(unloaded)),
     missing=missing[:40], validator_first=[str(x)[:200] for x in vj.get('fails', [])[:10]], unloaded=unloaded,
     bundle_read=bool(inputs))
