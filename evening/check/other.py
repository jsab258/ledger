# The leaf rules written a second time, in Python, from the case files and the data alone, and run on the same cases.
# It shows that cases/ is enough for another language: python3 check/other.py
# Not ported: what needs a whole evening (deeds, walks, talk, scenes, evening). cases/evenings.json is for those.
import json, math, os, re
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def data(p):
    with open(os.path.join(HERE, p), encoding='utf-8') as f: return json.load(f)
N, STREET, PHRASES = data('data/numbers.json'), data('data/street.json'), data('data/words/phrases.json')
M = 0xFFFFFFFF
half_up = lambda v: math.floor(v + 0.5)  # rounds the way the rules do: a half goes up

# base
def clamp(v, lo, hi): return lo if v < lo else hi if v > hi else v
def far(a, b): return math.sqrt((a['x'] - b['x']) ** 2 + (a['z'] - b['z']) ** 2)
def roll(seed, name):
    h = N['hash']['start'] & M
    for ch in f'{seed}|{name}': h = ((h ^ ord(ch)) * N['hash']['times']) & M
    h = ((h ^ (h >> (N['clock']['firstDay'] - 1))) * N['hash']['times']) & M
    return h / N['hash']['span']
def wobble(value, by, seed, name): return value + half_up((roll(seed, name) * N['clock']['half'] - 1) * by)

# clock
C = N['clock']
def minutesIn(s): return s * C['minutesPerHour'] / C['realSecondsPerGameHour']
def secondsIn(m): return m * C['realSecondsPerGameHour'] / C['minutesPerHour']
def reading(m):
    per = C['minutesPerHour'] * C['hoursPerDay']; day = int(m // per); r = math.floor(m) - day * per
    return {'day': 'Wed' if day == 0 else 'Thu', 'date': C['firstDay'] + day, 'hour': r // C['minutesPerHour'], 'minute': r % C['minutesPerHour']}
def daylight(m): return 'day' if m < C['dusk'] else 'dusk' if m < C['dark'] else 'dark' if m < C['dayAgain'] else 'day'
def quietStreet(m): return C['nightSoundFrom'] <= m < C['dayAgain']

# senses
def lightAt(place, m, street=STREET, out=False):
    L, P, when = N['light'], street['places'][place], daylight(m)
    if when == 'day': return L['day']
    v = L['dark']
    if P.get('doorway'): v = L['doorway']
    if P.get('light'): v = L[P['light'] + 'Out' if out else P['light']]
    for lamp in street['lamps'].values():
        if far(lamp, P) <= L['lampReaches']: v = max(v, L['lamp'])
    return max(v, L['dusk']) if when == 'dusk' else v
def caught(s):
    if s.get('view') is False: return 0
    V, reach, rung = N['sight'], (lambda m: m * s['light']), 0
    if s['metres'] <= reach(V['shapeAt']): rung = 2
    if s['metres'] <= reach(V['markAt']): rung = 3
    if not s.get('turned') and s['metres'] <= reach(V['faceAt']): rung = 4
    if not s.get('turned') and s.get('knows') and s['metres'] <= reach(V['knownAt']): rung = 5
    return rung
def carries(what, m): return N['sound'][what] * (N['sound']['nightTimes'] if quietStreet(m) else 1)
def hears(s, m):
    r = carries(s['what'], m)
    if s.get('indoors'): r *= N['sound']['throughWindow']
    if s.get('asleep'): r *= N['sound']['asleep']
    return s['metres'] <= r
def sureOf(rung): return 0 if rung <= 0 else N['sure'][['', 'noise', 'shape', 'mark', 'face', 'known'][rung]]

# witness
def wouldReport(s):
    R = N['report']
    serious = s['serious'] + (R['ownStreet'] if s.get('ownStreet') else 0) + (R['victimAdds'] if s.get('victim') else 0)
    fear = R['fearTimes'] * s['menace'] * (1 - s['nerve']) if s.get('afraid') else 0
    return s['law'] + R['base'] + R['seriousTimes'] * (serious - R['seriousMiddle']) - fear - max(0, s['regard'] - R['regardFrom']) >= R['bar']
def yields(nerve, menace): return nerve < N['yield']['nerveTimes'] * (N['yield']['base'] + N['yield']['menaceTimes'] * menace)
def takesMoney(s):
    B = N['bribe']
    return s['greed'] + B['weekTimes'] * min(s['weeks'], B['weeksAtMost']) >= B['bar'] + B['lawTimes'] * s['law'] * (B['weightBase'] + s['serious'])
def reached(s):
    W, g = N['word'], s.get
    def out(**o): return dict({'tonight': 'goes', 'signs': 'yes', 'name': 'keeps', 'regardBy': 0, 'afraid': False, 'takes': False, 'caught': False}, **o)
    if s['act'] == 'threaten':
        if yields(s['nerve'], s['menace']): return out(tonight='stops', signs='no', afraid=True, regardBy=-W['threatCosts'])
        return out(regardBy=-W['threatCosts'])
    if s['act'] == 'pay': return out(tonight='stops', signs='no', takes=True) if takesMoney(s) else out(regardBy=-W['bribeCosts'])
    if s['act'] in ('deny', 'blame'):
        if g('onlyLeft'): return out(name='loses')
        if g('self'): return out(caught=True, regardBy=-W['lieCosts'])
        if s['rung'] >= N['sight']['knownRung'] and s['law'] >= N['sight']['trustsOwnEyesFromLaw']: return out(caught=True, regardBy=-W['lieCosts'])
        return out(name='loses')
    if g('threatened'): return out()
    base = s['regard'] - (W['blowSeenCosts'] if g('blow') else 0)
    if s['act'] in ('ask', 'truth', 'sorry'):
        score = base + (W['truthAdds'] if g('truth') or s['act'] == 'truth' else 0) + (W['sorryAdds'] if g('sorry') or s['act'] == 'sorry' else 0)
        if score >= W['stopsFrom']: return out(tonight='stops', signs='no')
        if score >= s['waitsFrom']: return out(tonight='stops', signs='if') if s['stage'] == 'morning' else out(tonight='waits', signs='morning')
        return out(regardBy=-W['failedCosts'])
    if s['act'] == 'right':
        score = base + W['truthAdds'] + W['rightAdds'] + (W['watchHandedAdds'] if g('handsWatch') else 0)
        return out(tonight='stops', signs='if') if score >= s['waitsFrom'] else out(regardBy=-W['failedCosts'])
    if s['act'] == 'insult': return out(regardBy=-W['insultCosts'])
    return out()

# constable
def cause(s):
    g = s.get
    if g('victim'): return 'victim'
    if g('named'): return 'named'
    if g('cut') and (g('described') or g('foundOnly')): return 'strong'
    return 'weak' if g('described') else 'none'
def officer(s):
    a, g = s['act'], s.get
    if a in ('hit', 'shove'): return {'does': 'takes', 'hard': True, 'writes': 'struck an officer'}
    if a == 'pay': return {'does': 'takes', 'hard': False, 'writes': 'offered money twice'} if g('warned') else {'does': 'warns', 'writes': 'offered money'}
    if g('cause') == 'victim': return {'does': 'takes', 'hard': False, 'writes': 'taken on the word of the one he hit'}
    if a in ('truth', 'right'): return {'does': 'takes', 'hard': False, 'owned': True, 'writes': 'owned up'}
    if a == 'pockets': return {'does': 'takes', 'hard': False, 'writes': 'found on him'} if g('watchOn') else {'does': 'leaves', 'writes': 'nothing on him'}
    if a == 'run': return {'does': 'takes', 'hard': False, 'writes': 'ran, and it was on him'} if g('watchOn') else {'does': 'notes', 'writes': 'ran'}
    if a in ('refuse', 'nothing'): return {'does': 'notes', 'writes': 'would not turn out his pockets' if a == 'refuse' else 'would not say'}
    writes = 'gave another name' if a == 'blame' else 'says he was in'
    if not g('asked') and g('cause') in ('named', 'strong'): return {'does': 'hand' if g('cut') and g('cause') == 'strong' else 'pockets', 'writes': writes}
    return {'does': 'leaves', 'writes': writes}
def comes(s):
    K = N['constable']
    if s.get('calledMin') is not None: return s['calledMin'] + (K['comesAfterMinutesEarly'] if s['calledMin'] < K['beatFrom'] else K['comesAfterMinutesOnBeat'])
    return next((m for m in s['rounds'] if m >= s['brokenMin']), None)

# suspect, money, travel, minds
def suspects(s):
    U = N['suspect']; total = lambda l: max(0, min(1, sum(U[r] if isinstance(r, str) else r for r in l)))
    f, d = total(s['frank']), total(s['darren'])
    return {'who': 'either' if abs(f - d) < U['gap'] else 'frank' if f > d else 'darren', 'frank': f, 'darren': d, 'firm': max(f, d) >= U['firm']}
def counted(p):
    r = N['money']['rent']
    return {'paid': True, 'over': p - r, 'short': 0} if p >= r else {'paid': False, 'over': 0, 'short': r - p}
def sources(S):
    pots = []
    for f in S['flows']:
        if f['to'] == 'frank': pots.append({'why': f['why'], 'from': f['from'], 'pence': f['pence']})
        if f['from'] == 'frank':
            left = f['pence']
            for p in pots:
                take = min(p['pence'], left); p['pence'] -= take; left -= take
    return [p for p in pots if p['pence'] > 0]
def passes(s):
    T = N['tell']; tie = s.get('tie') or (T['strangerTie'] if s['mouth'] >= T['tellsStrangersFromMouth'] else 0)
    if s['mouth'] <= T['closedMouth'] and tie < T['closedNeedsTie']: return False
    return s['sure'] * tie * (T['mouthBase'] + T['mouthShare'] * s['mouth']) >= T['floor']
def thinned(h, order, fills, r):
    slots, lost = dict(h['slots']), list(h['lost'])
    wrong = [p for p in order if p in slots and p not in lost and slots[p] != fills.get(p)]
    if wrong:
        p = wrong[math.floor(r * len(wrong))]; slots[p] = fills[p]; lost.append(p)
    return {'slots': slots, 'lost': lost, 'sure': h['sure'] * N['tell']['hopTimes'], 'hop': h['hop'] + 1}
def named(h):
    if not h: return 'nobody'
    if not h.get('by') or h.get('shaken'): return 'a man' if h['rung'] > 1 else 'nobody'
    if h['sure'] >= N['sure']['nameHoldsFrom']: return h['by']
    return 'the firm' if h['by'] == 'frank' and h['sure'] >= N['sure']['firmHoldsFrom'] else 'a man'

# the words: which line fits, and how an hour, a sum and his own words are said
def fits(cond, T): return all(any(not T.get(t[1:]) if t[0] == '!' else bool(T.get(t)) for t in c.split('|')) for c in cond.split(' ')) if cond else True
def clockWords(m):
    P = PHRASES['clock']; five = half_up((m % C['minutesPerHour']) / P['step']); h = m // C['minutesPerHour'] + (1 if five >= P['toFrom'] else 0)
    return P['parts'][five % len(P['parts'])].replace('#', P['hours'][int(h) % C['twelve']])
def sumWords(p):
    n, pound = PHRASES['numbers'], N['money']['pound']; l, r = divmod(p, pound); w = lambda k: n[k] if k < len(n) else str(k)
    return f"{w(r)} {PHRASES['pence']}" if not l else f"{w(l)} {PHRASES['pound'] if l == 1 else PHRASES['pounds']}" + (f' {w(r)}' if r else '')
def retold(words):
    R, w = PHRASES['retell'], words.strip()
    for o in R['opens']:
        if w.lower().startswith(o): w = w[len(o):]
    after, out, limit = False, [], N['talk']['retoldWords']
    for t in w.split():
        bare = re.sub(r"[^a-z']", '', t.lower()); at = t.lower().find(bare); tail = t[at + len(bare):]; to = R['says'].get(bare); verb = R['verbs'].get(bare) if after else None
        after = bare == 'i' or (after and not verb and bare in R['between'])
        out.append(verb + tail if verb else to + tail if to else t)
    kept = ' '.join(out[:limit])
    if len(out) > limit:
        cut = max(kept.rfind(','), kept.rfind('.'), kept.rfind(' and '))
        if cut > 0: kept = kept[:cut]
    kept = re.sub(r'[.,;:!? ]+$', '', kept)
    kept = re.sub(r'([^.][.?!] )([a-z])', lambda m: m[1] + m[2].upper(), kept)
    return kept[:1].upper() + kept[1:]

def same(want, got):
    if isinstance(want, bool) or want is None or isinstance(want, str): return want == got
    if isinstance(want, (int, float)): return isinstance(got, (int, float)) and abs(want - got) < 1e-9
    if isinstance(want, list): return isinstance(got, list) and len(want) == len(got) and all(same(a, b) for a, b in zip(want, got))
    return isinstance(got, dict) and all(k in got and same(v, got[k]) for k, v in want.items())
ran, bad = 0, []
for f in sorted(os.listdir(os.path.join(HERE, 'cases'))):
    d = data('cases/' + f)
    for g in d.get('fns', []):
        for c in g['cases']:
            a = list(c['in'])
            if g['fn'] == 'lightAt' and len(a) == 3: a = [a[0], a[1], STREET, a[2]]
            got = globals()[g['fn']](*a); ran += 1
            if not same(c['out'], got): bad.append(f"  {f} {g['fn']}: {c['name']}: wanted {c['out']}, got {got}")
print('\n'.join(bad + [f'the leaf rules in a second language: {ran} cases, {len(bad)} wrong']))
raise SystemExit(1 if bad else 0)
