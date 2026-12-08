#!/usr/bin/env python3
"""Builds: 9.6 TP-03.7 (A3: each sweep figure in one data home).
The one-off homing of the data sweep's rows (DATA-SWEEP.csv) that the carried data held without naming their part:
each rule below names the record or records in the sweep's home that hold the row's figures (its fields_and_format)
and adds the part id to their src, once. Run after a3_carry.py; it changes nothing on a second run.
  python3 test/builder/a3_homes.py
2.12.3's figures (door, outfit required, state required) were in no people file: the one door the part names, the
Harbour Board's counter, is written onto its clerk's file from the part's own words (B-062)."""
import glob, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.abspath(os.path.join(HERE, '..', '..', 'data'))
CAP = 500 * 1024


def load(rel):
    with open(os.path.join(DATA, rel), encoding='utf-8') as fh:
        return json.load(fh)


def save(rel, d, compact):
    t = (json.dumps(d, ensure_ascii=False, separators=(',', ':')) if compact else json.dumps(d, indent=1, ensure_ascii=False)) + '\n'
    assert len(t.encode('utf-8')) < CAP * 0.95, rel + ' would pass the cap'
    with open(os.path.join(DATA, rel), 'w', encoding='utf-8') as fh:
        fh.write(t)


def name(rec, part, why=''):
    """Add part (and a short why) to rec's src once; returns 1 when it changed."""
    s = rec.get('src')
    tokens = (s if isinstance(s, str) else '; '.join(s or [])).replace(',', ' ').replace(';', ' ').split()
    if part in tokens:
        return 0
    add = part + (' (%s)' % why if why else '')
    if isinstance(s, list):
        rec['src'] = s + [add]
    else:
        rec['src'] = (s.strip() + '; ' if isinstance(s, str) and s.strip() else '') + add
    return 1


def edit(rel, fn):
    p = os.path.join(DATA, rel)
    with open(p, encoding='utf-8') as fh:
        raw = fh.read()
    d = json.loads(raw)
    n = fn(d)
    if n:
        save(rel, d, compact=not raw.startswith('{\n'))
    return n


def main():
    done = []
    # map.json: 1.3.5 the street as a weapon (railings and steps listed under weapon_places); OUT-08 the vault places
    def map_fn(d):
        n = 0
        for k, v in d['weapon_places'].items():
            if isinstance(v, list):
                n += sum(name(x, '1.3.5') for x in v if isinstance(x, dict))
        n += sum(name(x, 'OUT-08') for x in d['vault_places'])
        return n
    done.append(('map.json', edit('map.json', map_fn)))

    # places.json: 1.7.3 the board (the ranks a car on the board holds); 6.9 finding the way (address and landmark)
    def places_fn(d):
        n = sum(name(x, '1.7.3', 'the board: a car on the board holds the rank') for x in d['ranks'])
        n += sum(name(x, '6.9') for x in d['places'] if x.get('landmark') or x.get('label_text'))
        return n
    done.append(('places.json', edit('places.json', places_fn)))

    # people/: 2.14 and 2.5.3 the temper figures; 3.2.1 the principals; 3.2.3 the regulars; 2.12.3 the counter's soft key
    for f in sorted(glob.glob(os.path.join(DATA, 'people', '*.json'))):
        rel = os.path.relpath(f, DATA)

        def person_fn(d):
            n = 0
            if isinstance(d.get('temper'), dict):
                n += name(d, '2.14') + name(d, '2.5.3')
            if d.get('kind') == 'principal':
                n += name(d, '3.2.1')
            if d.get('kind') == 'regular':
                n += name(d, '3.2.3')
            if d.get('id') == 'christine_pickering' and 'soft_keys' not in d:
                d['soft_keys'] = [{
                    'id': 'harbour_board_counter', 'place': 'harbour_board', 'door': 'd_dock_3',
                    'outfit_required': 'the decent jacket or better (refused in the arrival clothes)',
                    'state_required': 'clean (refused bloodied or filthy)',
                    'src': "2.12.3 (the Harbour Board's counter refuses him in the arrival clothes and lets him in with "
                           "the decent jacket; any door that opens to him clean refuses him bloodied or filthy)"}]
                n += 1
            return n
        done.append((rel, edit(rel, person_fn)))

    # crowd.json: 3.2.4 the crowd and 5.1.5 crowd variety (counts by place and hour band; the look tables)
    def crowd_fn(d):
        n = sum(name(z, '3.2.4') + name(z, '5.1.5') for z in d['zones'])
        for k, v in d['look_tables'].items():
            if isinstance(v, list):
                n += sum(name(x, '5.1.5') for x in v if isinstance(x, dict) and 'id' in x)
        return n
    done.append(('crowd.json', edit('crowd.json', crowd_fn)))

    # side-stories/: 3.3; jobs/: GD-08 the catalogue of jobs
    for f in sorted(glob.glob(os.path.join(DATA, 'side-stories', '*.json'))):
        rel = os.path.relpath(f, DATA)
        done.append((rel, edit(rel, lambda d: name(d, '3.3'))))
    for f in sorted(glob.glob(os.path.join(DATA, 'jobs', '*.json'))):
        rel = os.path.relpath(f, DATA)
        done.append((rel, edit(rel, lambda d: name(d, 'GD-08') if 'id' in d else 0)))

    # lines/frank.json: 3.6.5 decision lines; 3.6.6 and 6.7 the suggested lines (situation suggest.*)
    def frank_fn(d):
        n = sum(name(x, '3.6.5') for x in d['decisions_stage1'])
        n += sum(name(x, '3.6.5') for x in d['lines'] if x['situation'].startswith('decision.'))
        n += sum(name(x, '3.6.6') + name(x, '6.7') for x in d['lines'] if x['situation'].startswith('suggest.'))
        return n
    done.append(('lines/frank.json', edit('lines/frank.json', frank_fn)))

    # lines/shared-street*.json: 7.7 rising in position, felt (greeting lines by rung)
    for f in sorted(glob.glob(os.path.join(DATA, 'lines', 'shared-street*.json'))):
        rel = os.path.relpath(f, DATA)
        done.append((rel, edit(rel, lambda d: sum(name(x, '7.7') for x in d['lines']
                                                  if x.get('rung') and x.get('context') == 'greeting'))))

    # happenings.json: 7.4 acts II and III pacing (beats placed by a state condition)
    done.append(('happenings.json', edit('happenings.json', lambda d: sum(
        name(x, '7.4') for x in d['happenings'] if isinstance(x.get('when'), dict) and x['when'].get('state')))))

    # tune.json: 9.6 the tuning table (its clock row, the figure the sweep's note is about)
    done.append(('tune.json', edit('tune.json', lambda d: sum(
        name(x, '9.6', 'the tuning table') for x in d['numbers'] if x['key'] == 'clock.real_seconds_per_game_hour'))))

    by = {}
    for rel, n in done:
        k = rel.split('/')[0] + ('/' if '/' in rel else '')
        by[k] = by.get(k, 0) + n
    for k, n in sorted(by.items()):
        print('%5d %s' % (n, k))
    return 0


if __name__ == '__main__':
    sys.exit(main())
