#!/usr/bin/env python3
"""Builds: 9.13.2 TP-03.1 TP-03.2 TP-03.3 TP-03.4 TP-03.5 TP-03.7 (A3 the data spine).
The one-off carry of the blueprint's data homes into the game's data/ (A3, slice 1, hb-20261208-2044-build), kept
as the record of how data/ was first made. From A3 on data/ is the home: edit data/, never re-run this over it.
  python3 test/builder/a3_carry.py [--force]
What it does, per home of A3's Builds line (the blueprint's data/ is the source; wave2/ stays behind):
 1. copies the file, folder or own-lines glob as it stands (tools/ and map-topdown.svg byte for byte);
 2. mends each JSON record the validator counts (the file itself when it has an id, else an object with an id in a
    list at the top of the file or one level down) that has no src: it takes the src of its own group (the group
    object's src, source or sources), else the file's <list>_src, else the file's own sources, never a made-up one;
 3. gives a file with no clock the 120 s game hour (his ruling of 24 Nov) as every other file states it;
 4. writes JSON with one-space indents, or compact when that would pass 500 KB (the commit guard's cap).
data/tune.json is the game's already (A1, read by src/game/data.js) and is left alone."""
import json, os, shutil, sys, glob

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..'))
BLUE = os.path.join(REPO, 'production', 'lane', 'blueprint', 'data')
DATA = os.path.join(REPO, 'data')
CAP = 500 * 1024
HOMES = ['map.json', 'map-topdown.svg', 'rooms.json', 'places.json', 'timetables.json', 'police.json',
         'crowd.json', 'vehicles.json', 'ledger-texts.json', 'ui-text.json', 'content-words.json', 'light-weather.json',
         'sounds.json', 'schemas.json', 'cast.json', 'people/', 'ties.json', 'routines.json', 'lines/shared-street.json',
         'lines/directions.json', 'lines/frank.json', 'lines/own-*.json', 'lines/story.json', 'line-situations.json',
         'jobs/', 'fares.json', 'tools/', 'verbs.json', 'obligations.json', 'label-table.json', 'cover.json',
         'happenings.json', 'side-stories/', 'letters-and-print.json']


def files_of(home):
    p = os.path.join(BLUE, home)
    if home.endswith('/'):
        fs = glob.glob(os.path.join(p, '**', '*'), recursive=True)
        return sorted(f for f in fs if os.path.isfile(f) and '/wave2/' not in f.replace(os.sep, '/'))
    if '*' in home:
        return sorted(glob.glob(p))
    return [p]


def text_of(v):
    if isinstance(v, list):
        return '; '.join(str(x) for x in v if str(x).strip())
    return str(v).strip() if v is not None else ''


def group_src(container):
    for k in ('src', 'source', 'sources'):
        if isinstance(container, dict) and text_of(container.get(k)):
            return text_of(container.get(k))
    return ''


# map.json's three groups with no src: 2,214 rows; the file's whole sources list on each would put map.json over the
# cap, so each group names its own design rows (the sweep's titles and fields for those parts).
GROUP_SRC = {('map.json', 'props.items'): '4.4, 4.1.5',
             ('map.json', 'graph.nodes'): 'FIT-G1, 4.1.2',
             ('map.json', 'doors'): '4.1.1, 4.1.2, 4.1.3, 1.6.1'}


def has_src(r):
    s = r.get('src')
    return (isinstance(s, str) and bool(s.strip())) or (isinstance(s, list) and bool(s))


def mend(d, rel, log):
    if isinstance(d, dict) and 'id' in d:
        if not has_src(d):
            d['src'] = group_src(d) or rel
            log.append((rel, '', 'the record'))
        return d
    file_src = group_src(d) or rel
    for k, v in list(d.items()):
        groups = []
        if isinstance(v, list):
            groups.append((k, d, v))
        elif isinstance(v, dict):
            groups += [('%s.%s' % (k, k2), v, v2) for k2, v2 in v.items() if isinstance(v2, list)]
        for where, owner, items in groups:
            inherit = GROUP_SRC.get((rel, where)) or (group_src(owner) if owner is not d else '') \
                or text_of(d.get(k + '_src')) or file_src
            for x in items:
                if isinstance(x, dict) and 'id' in x and not has_src(x):
                    own = text_of(x.get('source')) if isinstance(x.get('source'), str) else ''
                    x['src'] = own or inherit
                    log.append((rel, where, 'its own source' if own else inherit[:80]))
    if 'clock' not in d:
        out = {}
        for k, v in d.items():
            out[k] = v
            if k == 'version':
                out['clock'] = {'realSecondsPerGameHour': 120}
        if 'clock' not in out:
            out = dict({'clock': {'realSecondsPerGameHour': 120}}, **out)
        log.append((rel, 'clock', 'added 120'))
        d = out
    return d


def dump(d):
    t = json.dumps(d, indent=1, ensure_ascii=False) + '\n'
    if len(t.encode('utf-8')) > CAP * 0.9:
        t = json.dumps(d, ensure_ascii=False, separators=(',', ':')) + '\n'
    return t


def write_json(path, d):
    """A lines bank still over the cap when compact (lines/shared-street.json, 2,042 lines) keeps its head and the
    first lines in its own file and the rest, in order, in <stem>-2.json, -3.json: one bank, read as one (B-061)."""
    os.makedirs(os.path.dirname(path), exist_ok=True)
    parts = [d]
    if len(dump(d).encode('utf-8')) > CAP and isinstance(d.get('lines'), list):
        lines, n = d['lines'], 2
        while n < 9 and any(len(dump(dict(d, lines=lines[i:i + -(-len(lines) // n)])).encode('utf-8')) > CAP * 0.9
                            for i in range(0, len(lines), -(-len(lines) // n))):
            n += 1
        size = -(-len(lines) // n)
        parts = [dict(d, lines=lines[:size])]
        stem = d.get('file', os.path.basename(path))[:-len('.json')]
        for i in range(1, n):
            parts.append({'file': '%s-%d.json' % (stem, i + 1), 'version': d.get('version', ''), 'clock': d['clock'],
                          'sources': d.get('sources', []),
                          'note': 'Lines %d to %d of the bank %s.json, in order, split from it only for the 500 KB '
                                  'file cap (A3, B-061); the game reads the parts as one bank.'
                                  % (i * size + 1, min(len(lines), (i + 1) * size), stem),
                          'lines': lines[i * size:(i + 1) * size]})
    for i, part in enumerate(parts):
        p = path if i == 0 else path[:-len('.json')] + '-%d.json' % (i + 1)
        with open(p, 'w', encoding='utf-8') as fh:
            fh.write(dump(part))


CLOCK = {'type': 'object', 'required': ['realSecondsPerGameHour'],
         'properties': {'realSecondsPerGameHour': {'type': 'integer', 'minimum': 120, 'maximum': 120}}}
S = {'type': 'string', 'minLength': 1}
# The two homes the blueprint's schemas.json names no format for (B-060), written from the files as they stand.
NEW_FORMATS = {
    'verbs.json': {
        'x-made': 'by the A3 builder 2026-12-08 (hb-20261208-2044-build, decision B-060) from the file as it stands (item 10c, '
                  '1 Dec 2026; controls approved 7 Dec): the blueprint\'s schemas.json named no format for it',
        'type': 'object', 'required': ['about', 'clock', 'verbs', 'controls'],
        'properties': {'about': S, 'clock': CLOCK,
                       'verbs': {'type': 'array', 'minItems': 1, 'items': {'type': 'object', 'required': [
                           'id', 'verb', 'group', 'pad', 'keys', 'talk', 'objects', 'preconditions', 'cost', 'feedback',
                           'deed', 'facts', 'seen', 'stage', 'core', 'status', 'source', 'src'],
                           'properties': {'id': {'type': 'string', 'pattern': '^[a-z0-9_-]+$'}, 'verb': S, 'group': S,
                                          'stage': {'type': 'integer', 'minimum': 1}, 'core': {'type': 'boolean'},
                                          'status': S, 'source': S, 'src': S}}},
                       'controls': {'type': 'object', 'required': ['about', 'contexts', 'rows'],
                                    'properties': {'about': S, 'rows': {'type': 'array', 'minItems': 1}}}}},
    'cover.json': {
        'x-made': 'by the A3 builder 2026-12-08 (hb-20261208-2044-build, decision B-060) from the file as it stands (job P, '
                  '3 Dec 2026; CS-37 one row per material class): the blueprint\'s schemas.json named no format for it',
        'type': 'object', 'required': ['file', 'version', 'clock', 'source', 'how_to_read', 'rows', 'car_zones', 'car_gaps'],
        'properties': {'file': {'type': 'string', 'enum': ['cover.json']}, 'version': S, 'clock': CLOCK, 'source': S,
                       'how_to_read': S,
                       'rows': {'type': 'array', 'minItems': 1, 'items': {'type': 'object', 'required': [
                           'class', 'hard', 'band_unit', 'band_min', 'band_max', 'revolver_through', 'revolver_harm_drop',
                           'bird_massed', 'bird_near', 'bird_far', 'angle_rule', 'deflect_deg', 'deflect_down', 'break',
                           'impact_sound', 'through_sound', 'basis'],
                           'properties': {'class': S, 'hard': {'type': 'boolean'},
                                          'revolver_through': {'type': ['number', 'null'], 'minimum': 0, 'maximum': 1},
                                          'deflect_deg': {'type': 'number', 'minimum': 0}, 'basis': S}}},
                       'car_zones': {'type': 'array', 'items': {'type': 'object', 'required': ['zone', 'class', 'basis']}},
                       'car_gaps': {'type': 'array', 'items': {'type': 'object', 'required': ['gap', 'clear', 'basis']}}}},
}


def add_formats():
    p = os.path.join(DATA, 'schemas.json')
    with open(p, encoding='utf-8') as fh:
        s = json.load(fh)
    s['files'].update(NEW_FORMATS)
    with open(p, 'w', encoding='utf-8') as fh:
        fh.write(json.dumps(s, indent=1, ensure_ascii=False) + '\n')


def main():
    if os.path.exists(os.path.join(DATA, 'map.json')) and '--force' not in sys.argv:
        print('data/ already carried; data/ is the home now (use --force only on a fresh copy)')
        return 1
    log = []
    for home in HOMES:
        for f in files_of(home):
            rel = os.path.relpath(f, BLUE).replace(os.sep, '/')
            dst = os.path.join(DATA, rel)
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            if rel.startswith('tools/') or not rel.endswith('.json') or rel == 'schemas.json':
                shutil.copyfile(f, dst)
                continue
            with open(f, encoding='utf-8') as fh:
                d = json.load(fh)
            write_json(dst, mend(d, rel, log))
    add_formats()
    by = {}
    for rel, where, what in log:
        by.setdefault((rel, where), [0, what])[0] += 1
    for (rel, where), (n, what) in sorted(by.items()):
        print('%5d %s %s <- %s' % (n, rel, where, what))
    return 0


if __name__ == '__main__':
    sys.exit(main())
