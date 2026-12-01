#!/usr/bin/env python3
"""Cross-file checks for wave 2's files (people, routines, lines, jobs, fares, happenings, side stories), called by
validate_data.py. Returns a list of (ok, message). Written 24 Nov 2026 after the fresh reviews."""
import json, os, re, glob, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
D = os.path.normpath(os.path.join(HERE, '..', '..'))

DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']
WHEN_KEYS = {'from_day', 'until_day', 'from_week', 'until_week', 'days', 'story', 'path'}


def check_when(sit):
    """A line's "when" (job w1b, 1 Dec 2026; schema note in schemas.json): known keys only, valid days and weeks,
    from never after until, every story and path id listed in line-situations.json. Day keys with no week mean week 1."""
    states = {x['id'] for x in sit.get('story_states', [])}
    paths = {x['id'] for x in sit.get('paths', [])}
    bad_key, bad_day, bad_order, bad_story, bad_path, n = [], [], [], [], [], 0
    for f in glob.glob(os.path.join(D, 'lines', '*.json')):
        for l in json.load(open(f))['lines']:
            w = l.get('when')
            if w is None:
                continue
            n += 1
            if not isinstance(w, dict) or not w:
                bad_key.append(l['id'])
                continue
            if set(w) - WHEN_KEYS:
                bad_key.append('%s (%s)' % (l['id'], ', '.join(sorted(set(w) - WHEN_KEYS))))
            ok = True
            for k in ('from_day', 'until_day'):
                if k in w and w[k] not in DAYS:
                    ok = False
            for k in ('from_week', 'until_week'):
                if k in w and not (isinstance(w[k], int) and not isinstance(w[k], bool) and 1 <= w[k] <= 7):
                    ok = False
            if 'days' in w and not (isinstance(w['days'], list) and w['days'] and all(x in DAYS for x in w['days'])):
                ok = False
            if not ok:
                bad_day.append(l['id'])
            else:
                fw = w.get('from_week', 1)
                fd = DAYS.index(w.get('from_day', 'mon'))
                uw = w.get('until_week', 1 if 'until_day' in w else 7)
                ud = DAYS.index(w.get('until_day', 'sun'))
                if (fw, fd) > (uw, ud):
                    bad_order.append(l['id'])
            for k, known, bad in (('story', states, bad_story), ('path', paths, bad_path)):
                if k in w:
                    v = w[k]
                    if not (isinstance(v, list) and v and all(isinstance(x, str) for x in v)):
                        bad.append(l['id'])
                    elif set(v) - known:
                        bad.append('%s (%s)' % (l['id'], ', '.join(sorted(set(v) - known))))
    sit_ok = all(isinstance(x, dict) and {'id', 'means', 'set_by'} <= set(x) for x in sit.get('story_states', []) + sit.get('paths', []))
    return [
        (not bad_key, 'lines/: every "when" holds only from_day, until_day, from_week, until_week, days, story, path (%d lines carry one)' % n + (': ' + ', '.join(bad_key[:8]) if bad_key else '')),
        (not bad_day, 'lines/: every "when" day is mon to sun and every week 1 to 7' + (': ' + ', '.join(bad_day[:8]) if bad_day else '')),
        (not bad_order, 'lines/: no "when" starts after it ends (day keys without a week mean week 1)' + (': ' + ', '.join(bad_order[:8]) if bad_order else '')),
        (not bad_story, 'lines/: every "when" story id is in line-situations.json story_states' + (': ' + ', '.join(bad_story[:8]) if bad_story else '')),
        (not bad_path, 'lines/: every "when" path id is in line-situations.json paths' + (': ' + ', '.join(bad_path[:8]) if bad_path else '')),
        (sit_ok, 'line-situations.json: every story state and path has id, means and set_by'),
    ]


def run():
    out = []
    r = subprocess.run([sys.executable, os.path.join(HERE, 'build_people.py'), '--check-only'], capture_output=True, text=True)
    out.append((r.returncode == 0, 'routines.json: walking reach (CLK-03 cap, bike, car), presence, early starts, whole-stay hours and the finders (tools/wave2/build_people.py --check-only)' + ('' if r.returncode == 0 else ': ' + ' | '.join(l for l in r.stdout.splitlines() if l.startswith('FAIL'))[:600])))
    people = {os.path.basename(p)[:-5]: json.load(open(p)) for p in glob.glob(os.path.join(D, 'people', '*.json'))}
    sit = json.load(open(os.path.join(D, 'line-situations.json')))
    kinds = set(sit['speaker_kinds']) | set(sit['extra_kinds'])
    cw = json.load(open(os.path.join(D, 'content-words.json')))
    pats = [re.compile(p['pattern'], 0 if p.get('cased') else re.I) for c in cw['categories'] for p in c.get('patterns', [])]
    bad_who, bad_text, tom = [], [], []
    for f in glob.glob(os.path.join(D, 'lines', '*.json')):
        for l in json.load(open(f))['lines']:
            w = l['who']
            if not (w in people or (w.startswith('kind:') and w[5:] in kinds)):
                bad_who.append(l['id'])
            if not l['text'].startswith('TO WRITE') and any(p.search(l['text']) for p in pats):
                bad_text.append(l['id'])
            if not l['text'].startswith('TO WRITE') and re.search(r'\bTom(my)?\b', l['text'] + ' ' + l['situation']):
                tom.append(l['id'])
    out.append((not bad_who, 'lines/: every who is a people id or a kind in line-situations.json' + (': ' + ', '.join(bad_who[:8]) if bad_who else '')))
    out.append((not bad_text, 'lines/: every written text passes content-words.json' + (': ' + ', '.join(bad_text[:8]) if bad_text else '')))
    out.append((not tom, 'lines/: nobody says Tom or Tommy (decision of 24 Nov)' + (': ' + ', '.join(tom[:8]) if tom else '')))
    out += check_when(sit)
    miss = [pid for pid, p in people.items() if isinstance(p.get('lines', {}).get('own'), str) and p['lines']['own'].startswith('lines/') and not os.path.exists(os.path.join(D, p['lines']['own']))]
    out.append((not miss, 'people/: every lines.own file exists' + (': ' + ', '.join(miss[:8]) if miss else '')))
    pl = {p['id'] for p in json.load(open(os.path.join(D, 'places.json')))['places']} | {r['id'] for r in json.load(open(os.path.join(D, 'rooms.json')))['rooms']} | {d['id'] for d in json.load(open(os.path.join(D, 'map.json')))['doors']}
    prov = set(json.load(open(os.path.join(D, 'routines.json'))).get('provisional_places', {}))
    badp = []
    for f in glob.glob(os.path.join(D, 'jobs', '*.json')):
        badp += ['%s:%s' % (os.path.basename(f), s['at']) for s in json.load(open(f))['steps'] if s['at'] not in pl | prov]
    for h in json.load(open(os.path.join(D, 'happenings.json')))['happenings']:
        if h['where'] not in pl | prov:
            badp.append(h['id'])
    for fp in json.load(open(os.path.join(D, 'fares.json')))['fare_people']:
        for r in fp['rides']:
            for x in (r['from'], r['to']):
                if x not in pl | prov:
                    badp.append(r['id'])
    out.append((not badp, 'jobs, fares, happenings: every place is a places.json, rooms.json or map.json door id' + (': ' + ', '.join(badp[:8]) if badp else '')))
    cover = [pid for pid, p in people.items() if pid != 'frank_nowak' and not p['can_die']]
    out.append((not cover, "people/: everyone but Frank can die (Frank's line dropped, RULINGS 24 Nov)" + (': ' + ', '.join(cover[:8]) if cover else '')))
    return out

if __name__ == '__main__':
    res = run()
    for ok, m in res:
        print('OK  ' if ok else 'FAIL', m)
    sys.exit(0 if all(ok for ok, _ in res) else 1)
