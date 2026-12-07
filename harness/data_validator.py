#!/usr/bin/env python3
"""The data validator (BUILD-METHOD 4.12: every record by schema, with its src; TECH-PLAN 3).

  python harness/data_validator.py [--data DIR] [--json] [--max N]
  python harness/data_validator.py --selftest

DIR is the game's data folder (stage 1: data/; default the blueprint data the base build reads). Three checks:
1. Every file harness/data-schemas.json names (a frozen copy of the blueprint's schemas.json, made at phase 0)
   matches that format, whatever the game's own data/schemas.json now says, so a schema loosened in data/
   cannot let a broken file through. A file only the game's schemas.json names is checked by that one. A JSON
   file no schema names is a failure.
2. Every record carries a src naming the design row it comes from: a record is the file itself when it has an
   id (a person), or an object with an id in a list at the top of the file or one level down.
3. Every file carries clock.realSecondsPerGameHour 120 (the clock rule both schema files state).
The schema dialect and validate() are the blueprint validator's (data/tools/validate_data.py, 24 Nov 2026),
copied here because the builder may write data/tools/ (4.4). Exit 0 clean (or at most --max failures);
1 a failure; 3 nothing read.
"""
import copy, glob, json, os, re, shutil, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
FROZEN = os.path.join(HERE, "data-schemas.json")
DEFAULT_DATA = os.path.join(REPO, "production", "lane", "blueprint", "data")
SKIP_DIRS = ("tools/", "wave2/")

TYPES = {'null': lambda v: v is None, 'boolean': lambda v: isinstance(v, bool), 'integer': lambda v: isinstance(v, int) and not isinstance(v, bool),
         'number': lambda v: isinstance(v, (int, float)) and not isinstance(v, bool), 'string': lambda v: isinstance(v, str),
         'array': lambda v: isinstance(v, list), 'object': lambda v: isinstance(v, dict)}


def validate(v, s, path, errs):
    if len(errs) > 20:
        return
    t = s.get('type')
    if t:
        ts = t if isinstance(t, list) else [t]
        if not any(TYPES[x](v) for x in ts):
            errs.append('%s: %s is not %s' % (path, type(v).__name__, '/'.join(ts)))
            return
    if 'enum' in s and v not in s['enum']:
        errs.append('%s: %r not in %s' % (path, v, s['enum']))
    if isinstance(v, (int, float)) and not isinstance(v, bool):
        if 'minimum' in s and v < s['minimum']:
            errs.append('%s: %s below %s' % (path, v, s['minimum']))
        if 'maximum' in s and v > s['maximum']:
            errs.append('%s: %s above %s' % (path, v, s['maximum']))
    if isinstance(v, str) and 'pattern' in s and not re.search(s['pattern'], v):
        errs.append('%s: %r does not match %s' % (path, v, s['pattern']))
    if isinstance(v, str) and 'minLength' in s and len(v.strip()) < s['minLength']:
        errs.append('%s: shorter than %d' % (path, s['minLength']))
    if isinstance(v, list):
        if 'minItems' in s and len(v) < s['minItems']:
            errs.append('%s: %d items, fewer than %d' % (path, len(v), s['minItems']))
        if 'maxItems' in s and len(v) > s['maxItems']:
            errs.append('%s: %d items, more than %d' % (path, len(v), s['maxItems']))
        for i, (x, xs) in enumerate(zip(v, s.get('tuple', []))):
            validate(x, xs, '%s[%d]' % (path, i), errs)
    if isinstance(v, dict) and 'oneKeyOf' in s and sum(1 for k in s['oneKeyOf'] if k in v) != 1:
        errs.append('%s: needs exactly one of %s' % (path, s['oneKeyOf']))
    if isinstance(v, dict):
        for k in s.get('required', []):
            if k not in v:
                errs.append('%s: missing %s' % (path, k))
        props = s.get('properties', {})
        for k, x in v.items():
            if k in props:
                validate(x, props[k], path + '.' + k, errs)
            elif isinstance(s.get('additionalProperties'), dict):
                validate(x, s['additionalProperties'], path + '.' + k, errs)
    if isinstance(v, list) and 'items' in s:
        for i, x in enumerate(v):
            validate(x, s['items'], '%s[%d]' % (path, i), errs)


def pattern_of(rel, names):
    """The schema key that names this file: an exact name, or a pattern with <id> or <file>."""
    if rel in names:
        return rel
    for pat in names:
        if '<' in pat:
            rx = '^' + re.escape(pat).replace(re.escape('<id>'), '[^/]+').replace(re.escape('<file>'), '[^/]+') + '$'
            if re.match(rx, rel):
                return pat
    return None


def records(d):
    if isinstance(d, dict) and 'id' in d:
        return [('', d)]
    out = []
    if isinstance(d, dict):
        for k, v in d.items():
            if isinstance(v, list):
                out += [('%s[%d]' % (k, i), x) for i, x in enumerate(v) if isinstance(x, dict) and 'id' in x]
            elif isinstance(v, dict):
                for k2, v2 in v.items():
                    if isinstance(v2, list):
                        out += [('%s.%s[%d]' % (k, k2, i), x) for i, x in enumerate(v2) if isinstance(x, dict) and 'id' in x]
    return out


def check(data_dir):
    frozen = json.load(open(FROZEN, encoding='utf-8'))
    fz = dict(frozen.get('files', {}), **frozen.get('files_to_come', {}))
    own_path = os.path.join(data_dir, 'schemas.json')
    own = json.load(open(own_path, encoding='utf-8')) if os.path.exists(own_path) else {}
    ow = dict(own.get('files', {}), **own.get('files_to_come', {}))
    fails, read, recs, nosrc = [], 0, 0, 0
    for p in sorted(glob.glob(os.path.join(data_dir, '**', '*.json'), recursive=True)):
        rel = os.path.relpath(p, data_dir).replace(os.sep, '/')
        if rel == 'schemas.json' or rel.startswith(SKIP_DIRS):
            continue
        read += 1
        try:
            d = json.load(open(p, encoding='utf-8'))
        except ValueError as e:
            fails.append({'file': rel, 'check': 'json', 'what': str(e)[:160]})
            continue
        pat = pattern_of(rel, fz)
        schema, by = (fz[pat], 'frozen') if pat else ((ow[pattern_of(rel, ow)], 'game') if pattern_of(rel, ow) else (None, None))
        if schema is None:
            fails.append({'file': rel, 'check': 'schema', 'what': 'no schema names this file'})
        else:
            errs = []
            validate(d, schema, rel, errs)
            if errs:
                fails.append({'file': rel, 'check': 'schema (%s)' % by, 'what': '; '.join(errs[:4])})
        if not ('id' in d if isinstance(d, dict) else False):
            if (d.get('clock') or {}).get('realSecondsPerGameHour') != 120 if isinstance(d, dict) else True:
                fails.append({'file': rel, 'check': 'clock', 'what': 'not on the 120 s game hour'})
        for where, r in records(d):
            recs += 1
            s = r.get('src')
            if not (isinstance(s, str) and s.strip()) and not (isinstance(s, list) and s):
                nosrc += 1
                fails.append({'file': rel, 'check': 'src', 'what': '%s (%s) has no src' % (where or 'the record', r.get('id'))})
    return {'files': read, 'records': recs, 'records_without_src': nosrc, 'fails': fails}


def selftest():
    """Planted faults on a copy of the blueprint data, each caught alone; the copy itself as the clean run."""
    base = check(DEFAULT_DATA)
    key = lambda f: (f['file'], f['check'], f['what'])
    known = {key(f) for f in base['fails']}
    tmp = tempfile.mkdtemp(prefix='data-val-')
    results = []
    try:
        def fresh():
            d = os.path.join(tmp, 'data')
            shutil.rmtree(d, ignore_errors=True)
            shutil.copytree(DEFAULT_DATA, d, ignore=shutil.ignore_patterns('tools', 'wave2'))
            return d
        def edit(d, rel, fn):
            p = os.path.join(d, rel)
            o = json.load(open(p, encoding='utf-8'))
            fn(o)
            json.dump(o, open(p, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
        def new_fails(d):
            return [f for f in check(d)['fails'] if key(f) not in known]
        d = fresh()
        nf = new_fails(d)
        results.append(('clean copy: nothing beyond the base list', not nf, nf[:2]))
        plants = [
            ('a place loses its src', 'places.json', lambda o: o['places'][0].pop('src', None) or o['places'][0].update(src=''), 'src'),
            ('a door x written as text', 'map.json', lambda o: o['doors'][0].update(x='125'), 'schema'),
            ('a required field removed (a room loses its plot)', 'rooms.json', lambda o: o['rooms'][0].pop('plot'), 'schema'),
            ('the clock set to 60 s a game hour', 'sounds.json', lambda o: o['clock'].update(realSecondsPerGameHour=60), 'clock'),
            ('a person loses his src', 'people/ron_kirby.json', lambda o: o.pop('src'), 'src'),
        ]
        for name, rel, fn, check_kind in plants:
            d = fresh()
            edit(d, rel, fn)
            nf = new_fails(d)
            results.append((name, any(f['file'] == rel and f['check'].startswith(check_kind) for f in nf), nf[:2]))
        # the game's own schemas.json loosened for map.json, and map.json broken: the frozen copy still holds
        d = fresh()
        edit(d, 'schemas.json', lambda o: o['files'].__setitem__('map.json', {'type': 'object'}))
        edit(d, 'map.json', lambda o: o['doors'][0].pop('plot'))
        nf = new_fails(d)
        results.append(('a loosened data/schemas.json does not pass a broken map.json', any(f['file'] == 'map.json' and 'frozen' in f['check'] for f in nf), nf[:2]))
        d = fresh()
        json.dump({'clock': {'realSecondsPerGameHour': 120}, 'things': [{'id': 'x', 'src': 'chosen'}]}, open(os.path.join(d, 'stray.json'), 'w'))
        nf = new_fails(d)
        results.append(('a data file no schema names', any(f['file'] == 'stray.json' and f['check'] == 'schema' for f in nf), nf[:2]))
        empty = os.path.join(tmp, 'empty')
        os.makedirs(empty)
        results.append(('an empty data folder reads as nothing read', check(empty)['files'] == 0, ''))
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    bad = 0
    for name, ok, got in results:
        bad += not ok
        print(('ok   ' if ok else 'FAIL ') + name + ('' if ok else '\n       %s' % (got,)))
    print('%d of %d hold; the base data: %d files, %d records, %d without src, %d failures in all'
          % (len(results) - bad, len(results), base['files'], base['records'], base['records_without_src'], len(base['fails'])))
    return 1 if bad else 0


def main():
    a = sys.argv[1:]
    if '--selftest' in a:
        return selftest()
    data = a[a.index('--data') + 1] if '--data' in a else DEFAULT_DATA
    r = check(data)
    if r['files'] == 0:
        print('DATA VALIDATOR: nothing read')
        return 3
    if '--json' in a:
        print(json.dumps(r, indent=1, ensure_ascii=False))
    else:
        for f in r['fails'][:200]:
            print('FAIL %s [%s] %s' % (f['file'], f['check'], f['what']))
    print('DATA VALIDATOR: %d failures in %d files (%d of %d records without src)' % (len(r['fails']), r['files'], r['records_without_src'], r['records']))
    mx = int(a[a.index('--max') + 1]) if '--max' in a else 0
    return 1 if len(r['fails']) > mx else 0


if __name__ == '__main__':
    sys.exit(main())
