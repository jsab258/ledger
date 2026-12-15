"""Shared reading for A3's Python oracles (STAGE-1-PROMPT heading 5 A3). Written by hb-20261208-1943-verify.
Every result is one JSON line on stdout: {"oracle": ..., "pass": bool, "detail": ..., ...}."""
import glob, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
GAME_DATA = os.environ.get('A3_DATA') or os.path.join(REPO, 'data')
GAME_SRC = os.environ.get('A3_SRC') or os.path.join(REPO, 'src')  # A3_DATA and A3_SRC: calibration copies only
BLUE = os.path.join(REPO, 'production', 'lane', 'blueprint', 'data')
SWEEP = os.path.join(REPO, 'production', 'lane', 'blueprint', 'data-sweep', 'DATA-SWEEP.csv')
META = {'file', 'version', 'clock', 'sources', 'open_points', 'src', 'note', 'notes', 'basis', 'changed', 'to_check'}

# A3's Builds line, the data homes in data/ (STAGE-1-PROMPT heading 5 A3)
HOMES = ['map.json', 'map-topdown.svg', 'rooms.json', 'places.json', 'timetables.json', 'tune.json', 'police.json',
         'crowd.json', 'vehicles.json', 'ledger-texts.json', 'ui-text.json', 'content-words.json', 'light-weather.json',
         'sounds.json', 'schemas.json', 'cast.json', 'people/', 'ties.json', 'routines.json', 'lines/shared-street.json',
         'lines/directions.json', 'lines/frank.json', 'lines/own-*.json', 'lines/story.json', 'line-situations.json',
         'jobs/', 'fares.json', 'tools/', 'verbs.json', 'obligations.json', 'label-table.json', 'cover.json',
         'happenings.json', 'side-stories/', 'letters-and-print.json']


def home_files(root, home):
    """The files a home names under root: a file, a glob, or every file of a folder (recursive)."""
    p = os.path.join(root, home)
    if home.endswith('/'):
        return sorted(f for f in glob.glob(os.path.join(p, '**', '*'), recursive=True) if os.path.isfile(f))
    if '*' in home:
        return sorted(glob.glob(p))
    return [p] if os.path.isfile(p) else []


def load(path):
    with open(path, encoding='utf-8') as fh:
        return json.load(fh)


def strings(v, skip_meta=True, key=None):
    """Every string value in v, skipping the files' own metadata keys."""
    out = []
    if isinstance(v, str):
        out.append(v)
    elif isinstance(v, dict):
        for k, x in v.items():
            if skip_meta and (k in META or k.startswith('open_') or k.endswith('_src')):
                continue
            out.extend(strings(x, skip_meta, k))
    elif isinstance(v, list):
        for x in v:
            out.extend(strings(x, skip_meta, key))
    return out


def srcs(v):
    """Every src value anywhere in v, as text."""
    out = []
    if isinstance(v, dict):
        for k, x in v.items():
            if k in ('src', 'sources'):
                out.append(json.dumps(x, ensure_ascii=False))
            out.extend(srcs(x))
    elif isinstance(v, list):
        for x in v:
            out.extend(srcs(x))
    return out


def records(v):
    """Objects with an id, anywhere in v (the file itself counts when it has one)."""
    out = []
    if isinstance(v, dict):
        if 'id' in v:
            out.append(v)
        for x in v.values():
            out.extend(records(x))
    elif isinstance(v, list):
        for x in v:
            out.extend(records(x))
    return out


def part_pattern(pid):
    return re.compile(r'(?<![\w.])' + re.escape(pid) + r'(?![\w]|\.\d)')


def emit(oracle, ok, detail, **extra):
    d = {'oracle': oracle, 'pass': bool(ok), 'detail': detail}
    d.update(extra)
    print(json.dumps(d, ensure_ascii=False))
    sys.exit(0 if ok else 1)
