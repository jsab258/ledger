"""Builds data/ui-text.json's key table from data/verbs.json's controls table (CONTROLS-1, 7 Dec 2026).
verbs.json is the one home of every binding; the key table is derived and the data checker holds the two equal.
Usage, from production/lane/blueprint: python3 verbs/build_keys.py  (writes)  or  --check  (exit 1 on any fault)."""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
BP = os.path.normpath(os.path.join(HERE, '..'))
VERBS = os.path.join(BP, 'data', 'verbs.json')
UI = os.path.join(BP, 'data', 'ui-text.json')

RULE_SRC = '6.6, AX-05; built from data/verbs.json (controls) by verbs/build_keys.py (CONTROLS-1, 7 Dec 2026)'
EVERY_HOLD = ("settings switch 'holds as taps' (AX-05): a hold that is its button's only act becomes a toggle; a hold that shares its button "
              "with a tap act is reached by a tap another way, named in its tap_route (the pick; RT for the heavy), so each button keeps its tap act")
CLASH = ("Within one context no two actions share a key or button with the same press. A hold may share a button with a tap act only where "
         "'holds as taps' reaches the held act another way (tap_route), so no press ever does two acts. Esc is the pause key everywhere "
         "and is used for nothing else.")


def actions(V):
    out = []
    for r in V['controls']['rows']:
        a = {'id': r['id'], 'verb': r['act'], 'context': r['context']}
        if 'contexts' in r:
            a['contexts'] = r['contexts']
        a.update({'key': r['keys'], 'pad': r['pad'], 'hold': r['hold'], 'toggle_alternative': r['toggle_alternative']})
        if 'tap_route' in r:
            a['tap_route'] = r['tap_route']
        a.update({'rebindable': r['rebindable'], 'src': r['src'], 'named_in_blueprint': not r.get('chosen', False),
                  'chosen': r.get('chosen', False)})
        if 'chosen_note' in r:
            a['chosen_note'] = r['chosen_note']
        a['verbs'] = r['verbs']
        if 'hint_names' in r:
            a['hint_names'] = r['hint_names']
        out.append(a)
    return out


def faults(V, U=None):
    """Returns a list of (ok, message): every verb reached on both devices, no unknown verb, no clash, and,
    given ui-text.json, its key table equal to the one built here."""
    rows = V['controls']['rows']
    ids = [v['id'] for v in V['verbs']]
    reached = {i for r in rows if r['keys'].strip() and r['pad'].strip() for i in r['verbs']}
    res = [(not (set(ids) - reached), 'verbs: every verb row is reached by a binding on both devices (%s)' % sorted(set(ids) - reached)[:6]),
           (not (reached - set(ids)), 'verbs: every binding names only verb rows that exist (%s)' % sorted(reached - set(ids))[:6]),
           (all(v['pad'].strip() and v['keys'].strip() for v in V['verbs']), 'verbs: every row has pad and keys'),
           (len({r['id'] for r in rows}) == len(rows), 'verbs: controls ids unique'),
           (all(r['context'] in V['controls']['contexts'] and all(c in V['controls']['contexts'] for c in r.get('contexts', [])) for r in rows),
            'verbs: every binding\'s context is a named context')]
    seen, clash = {}, []
    for r in rows:
        for dev in ('keys', 'pad'):
            for ctx in r.get('contexts') or [r['context']]:
                sig = (dev, ctx, r[dev], r['hold'])
                if sig in seen and seen[sig] != r['id']:
                    clash.append((seen[sig], r['id'], sig))
                seen[sig] = r['id']
    res.append((not clash, 'verbs: no two bindings share a press within a context (%s)' % clash[:3]))
    holds = [r['id'] for r in rows if r['hold'] and not r['toggle_alternative'] and not r.get('tap_route')]
    res.append((not holds, 'verbs: every hold has a toggle or a tap route (%s)' % holds[:4]))
    if U is not None:
        k = U.get('keys', {})
        res.append((k.get('actions') == actions(V) and (k.get('rules') or {}).get('contexts') == V['controls']['contexts'],
                    "ui-text: the key table agrees with its home, verbs.json's controls (verbs/build_keys.py)"))
    return res


def build():
    V = json.load(open(VERBS))
    U = json.load(open(UI))
    rules = U['keys']['rules']
    rules.pop('nine_fixed_keys_named_in_6_6', None)
    rules['src'] = RULE_SRC
    rules['every_hold_has_toggle'] = EVERY_HOLD
    rules['contexts'] = V['controls']['contexts']
    rules['clash_rule'] = CLASH
    U['keys']['actions'] = actions(V)
    json.dump(U, open(UI, 'w'), indent=1)
    return V, U


if __name__ == '__main__':
    if '--check' in sys.argv:
        V, U = json.load(open(VERBS)), json.load(open(UI))
    else:
        V, U = build()
    bad = [m for ok, m in faults(V, U) if not ok]
    print('key table: %d actions from %d bindings; %d faults' % (len(U['keys']['actions']), len(V['controls']['rows']), len(bad)))
    for m in bad:
        print('FAIL', m)
    sys.exit(1 if bad else 0)
