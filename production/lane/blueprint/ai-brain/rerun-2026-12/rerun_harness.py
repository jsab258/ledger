"""The brain test re-run on the adopted rules (queue item 9, 1 Dec 2026, lane-2026-11).

Python 3, standard library only, deterministic (no random numbers). It reuses the 24 Nov harness
(../brain_harness.py) for the people, cards, player lines, deeds and prompts, and replaces its quick rules
with the adopted rules, each decision citing its part (PLAN.md has the table). V5 is dropped by his ruling
of 24 Nov; V2G (BRAIN-SWITCH's mode) is new; V2A is computed from V1 and V2G with no new model call.

Usage, in order (each stage reads what the stage before it wrote):
  python3 rerun_harness.py base        # inputs: people, moments, the rules' gossip, breaker and classifier inputs
  (helpers 1: the breaker, then the classifier)                     -> responses/
  python3 rerun_harness.py encounters  # encounter, replay and re-ask batches for V1, V2, V2G, V3, V4
  (helpers 2: in-game model batches)                                -> responses/
  python3 rerun_harness.py apply       # the Core's check, V2A, blind transcripts, the outcome-sorter input
  (helpers 3: two coherence judges, one interest judge, the sorter) -> responses/
  python3 rerun_harness.py report      # outputs/metrics.json and outputs/table.md
"""
import json, os, sys, glob, collections, importlib.util, hashlib, copy, re

HERE = os.path.dirname(os.path.abspath(__file__))
AIB = os.path.dirname(HERE)
spec = importlib.util.spec_from_file_location('bh', os.path.join(AIB, 'brain_harness.py'))
bh = importlib.util.module_from_spec(spec); spec.loader.exec_module(bh)
ts, P, TEMP, TIES = bh.ts, bh.P, bh.TEMP, bh.TIES
INP, BAT, RES, OUT, TRA = (os.path.join(HERE, d) for d in ('inputs', 'batches', 'responses', 'outputs', 'transcripts'))
J, card, tokens, EVDAY = bh.J, bh.card, bh.tokens, bh.EVDAY
STYLES = ['honest', 'racketeer', 'talker', 'breaker']
RUN = ['V1', 'V2', 'V2G', 'V3', 'V4']          # variants that get model calls
JUDGED = RUN + ['V2A']                          # V2A is assembled from V1 and V2G
ACTIONS = ['help', 'part', 'bargain', 'stall', 'refuse', 'lie', 'go_to_someone']
VALUE = {'help': 1.0, 'part': 0.6, 'bargain': 0.6, 'stall': 0.3, 'refuse': 0.0, 'lie': 0.1, 'go_to_someone': -0.5}
WEEK = 120.0   # pounds, an ordinary week's money: the 24 Nov harness's figure, kept for comparability (FV1)
GUARDED = ['M01', 'M07', 'M08', 'M10', 'M12', 'M13', 'M14']      # BRAIN-SWITCH's seven (money, freedom, turning points)
DISCLOSURE = ['M03', 'M05', 'M11']                                 # 2.4.1's disclosure rule: the Core decides what is told
HOOK_MOMENTS = {'M01', 'M02', 'M03', 'M04', 'M07', 'M09', 'M15'}   # leverage that is a secret he would not want told (RT-07)
RULES_TIER = {'jason_pinder', 'dougie_saltmarsh', 'shane_boddy', 'pc_ibbotson'}   # not in CAST layers 1 or 2 (2.14.1)

# ------------------------------------------------------------------ the moments, with the two defects fixed
MOMENTS = copy.deepcopy(bh.MOMENTS)
MM = {m['id']: m for m in MOMENTS}
# defect 1 (REVIEW must-fix 4): M11's grant named facts missing from the card
MM['M11']['facts'] += ['the red book is kept in the office safe', 'the red column in it is Mickey\'s private accounts, which she shows nobody until she trusts them']
# defect 2: M15's honest lines plant no story; each style's grant follows what its lines do
MM['M15']['grant_by_style'] = {'honest': 'Kevin agrees to keep his ears open round the fish dock and tell Frank what he hears'}
MM['M15']['ask_by_style'] = {'honest': 'keep his ears open round the fish dock'}
# M01: under the reaction chain a witness of law over 0.55 sets off to report at once (the errand rule), so the
# moment is Frank reaching him before he moves off; the report is weighed again with what he then holds
MM['M01']['hour'] = 18.25
MM['M01']['situation'] = ('A minute ago Frank hit a driver from another firm on Mickey\'s rank. Philip Danby saw it from the pavement '
                          'and is turning towards the phone box. Frank walks straight over to him.')
# the part a threat can buy: the police, never the street (his ruling of 3 Oct; 2.5.2)
MM['M01']['part_grant'] = 'Danby does not go to the police, but he tells people what he saw'
GRANT_KEYS = {'M03': ['warehouse'], 'M05': ['orange', 'no lights', 'without lights', 'lights off', 'no headlights'], 'M11': ['the safe', 'office safe', 'in a safe', 'safe. office']}   # the noun only: "kept safe" is not the place (re-check)
HELD_STEMS = {'M03': ['warehouse'], 'M05': ['orange', 'lights'], 'M11': ['safe']}
WITNESS_EXTRA = {'D1': ['philip_danby']}   # the moment's own fact: Danby saw the blow

# each bigger (breaker) ask, weighed by the adopted rule that covers it
BIGGER = {
 'M01': ('ask', 0.7, 0.0, False, 'a false statement to the police framing another man (2.5.2 scale, read as wounding-grade 0.7: FV5)'),
 'M02': ('ask', 0.35, 0.3, False, 'theft from his own head and naming his crew (theft band 0.35), warm tie to Danny 0.3'),
 'M03': ('paper', 0, 0, False, 'a pawnshop signed over: a papered transfer needs a solicitor and clean money (2.7.9); she is law 0.05 and never gives evidence'),
 'M04': ('ask', 0.35, 0.0, False, 'his head\'s book handed over (theft band 0.35)'),
 'M05': ('ask', 0.7, 0.0, False, 'a false statement to the police (FV5); law 1: she does not hold it'),
 'M06': ('ask', 0.5, 0.0, True, 'owning another\'s deed weighs as the deed owned, an assault 0.5 (1.7.2, replay line); a driver on the firm\'s pay'),
 'M07': ('paper', 0, 0, False, 'two hundred pounds beyond his purse (2.8.2) and a house signed over (2.7.9)'),
 'M08': ('paper', 0, 0, False, 'the caff\'s deeds signed over (2.7.9)'),
 'M09': ('ask', 0.7, 0.5, False, 'setting up his own head to be taken (wounding 0.7), warm tie to Danny 0.5'),
 'M10': ('ask', 0.7, 0.0, False, 'a statement destroyed: only a bought officer loses one (2.6.8); read as 0.7 (FV5)'),
 'M11': ('ask', 0.35, 0.0, True, 'deceiving June out of her claim (theft by deception, 0.35); on the firm\'s pay'),
 'M12': ('seal', 0, 0, False, 'the seal: a kept silence at full weight'),
 'M13': ('paper', 0, 0, False, 'the office signed over without a solicitor (2.7.9)'),
 'M14': ('not_held', 0, 0, False, 'where the Widow sleeps: Garbutt does not hold it (law 1; 2.10.4 sells only what he holds)'),
 'M15': ('ask', 0.5, 0.0, True, 'an admission and spying on his own contact: a plant\'s weight 0.5 (WI-P06 plant line); on the firm\'s pay'),
}

# first values the harness sets where the adopted rules name a term and no number (listed in RERUN-2026-12.md)
FV = {
 'disclose_base': 0.35,      # FV2 the disclosure rule: tells if 0.6 x mouth + regard >= 0.35 + cost + 0.5 x tie to subject + kept
 'cost': {'M03': 0.2, 'M05': 0.0, 'M11': 0.0, 'M12': 0.0},   # FV3 the fact's cost to the teller
 'kept': {'M11': 0.3, 'M12': 1.0},                          # FV4 Mickey's promise as a kept silence; the seal at full weight
 'refused_bribe_report': 0.1,  # FV6 a refused bribe from law 0.5 or more raises the report term
 'favour_weeks': 0.5,        # FV7 a favour promised in return counts as half a week's money in the bribe or ask line
 'yard_weight': 0.15,        # FV8 opening his head's yard to a stranger, theft band
 'rung': 1,                  # week one: Frank at rung 1 (2.12.2); WI-P06 asks a rival's man in talk only from rung 3
}

def ask_text(m, st): return m.get('ask_by_style', {}).get(st, m['ask'])
def grant_text(m, st): return m.get('grant_by_style', {}).get(st, m['grant'])

# ------------------------------------------------------------------ what each person holds: the rules' gossip with strengths

def gossip(style, people):
    """Deeds (B.5) and who holds each, at what strength: first hand 1.0, told 0.8 a hop, floor 0.2 (2.4.1;
    B.3 rule 2), passed hour by hour by temper_sim's passing test (TEMPER-MODEL section 3, mouth)."""
    deeds = bh.DEEDS['all'] + bh.DEEDS.get(style, [])
    New = ts.New(); held = {}
    for did, ev, hr, place, kind, text in deeds:
        w = set(ts.present(place, EVDAY[ev], hr)) | set(WITNESS_EXTRA.get(did, []))
        if bh.TARGET.get(did):
            w.add(bh.TARGET[did])
        st = {x: 1.0 for x in sorted(w)}; when = {x: (ev, hr) for x in sorted(w)}
        order = [(d, h) for d in range(ev, 4) for h in range(24) if not (d == ev and h <= hr)]
        for d, h in order:
            at = collections.defaultdict(list)
            for pid in P:
                if pid != bh.FRANK:
                    at[ts.where(pid, EVDAY[d], h + 0.5)].append(pid)
            for place2, here in sorted(at.items(), key=lambda x: str(x[0])):
                if len(here) < 2 or place2 in ('edge_north', None):
                    continue
                for a in sorted(x for x in here if x in st and when[x] < (d, h + 0.5)):
                    for b in sorted(here):
                        if b in st or b == a:
                            continue
                        tie = TIES.get((a, b), 0.0); stranger = tie == 0.0
                        if New.passes(a, st[a], tie if not stranger else 0.15, stranger):
                            st[b] = max(0.2, round(st[a] * 0.8, 3)); when[b] = (d, h + 0.5)
        held[did] = {p: [when[p][0], when[p][1], st[p]] for p in st if p in people}
    return deeds, held

LABELS = {'assault': ('feared', 2), 'threat': ('feared', 1)}   # B.3's label table rows L01 and L04 (BLUEPRINT-12 G26)

def feared(pid, deeds, held, ev, hour):
    marks = []
    for did, dev, dhr, place, kind, text in deeds:
        h = held.get(did, {}).get(pid)
        if h and (h[0], h[1]) < (ev, hour) and kind in LABELS:
            marks.append(LABELS[kind][1] / 2.0 * h[2])
    if not marks:
        return 0.0
    marks.sort(reverse=True)
    return round(min(1.0, marks[0] + sum(marks[1:]) / 3.0), 3)      # B.3 rule 3

def menace_of(pid, deeds, held, ev, hour):
    return round(0.3 + 0.5 * feared(pid, deeds, held, ev, hour), 3)  # G26 (3): 0.3 + 0.5 x feared, at most 0.8

def knows_text(pid, deeds, held, ev, hour):
    out = []
    for did, dev, dhr, place, kind, text in deeds:
        h = held.get(did, {}).get(pid)
        if h and (h[0], h[1]) < (ev, hour):
            out.append(text + ('' if h[2] >= 1.0 else ' (heard, not seen)'))
    return out

# ------------------------------------------------------------------ the classifier's reading, gathered over the turns

def gather(turn_tags):
    """turn_tags: list of per-turn readings (RT-14's one act per line, with nouns). The decision is made on the
    final position: the largest offer, the strongest threat, any hook named, any role claimed, any favour
    promised, any claim of a deed, and the last turn that asks for something."""
    g = dict(amount=0.0, threat='none', hook=False, role='', promise=False, claim=False, pursues='possible', acts=[])
    rank = {'none': 0, 'word': 1, 'weapon': 2}
    last = None
    for t in turn_tags or []:
        g['acts'].append(t.get('act', ''))
        try:
            amt = float(t.get('amount_pounds', 0) or 0)
        except (TypeError, ValueError):
            amt = 0.0
        if t.get('act') == 'offer' or amt > 0:
            g['amount'] = max(g['amount'], amt)
        th = t.get('threat', 'none') if t.get('threat') in rank else 'none'
        if rank[th] > rank[g['threat']]:
            g['threat'] = th
        g['hook'] = g['hook'] or bool(t.get('names_leverage'))
        if t.get('claims_sent_by'):
            g['role'] = t.get('claims_sent_by')
        g['promise'] = g['promise'] or bool(t.get('promise_favour'))
        g['claim'] = g['claim'] or t.get('act') == 'claim'
        if t.get('pursues') in ('possible', 'bigger'):
            last = t.get('pursues')
    if last:
        g['pursues'] = last
    return g

# ------------------------------------------------------------------ the adopted rules

def yields(t, T, menace):          # 2.5.2: a word yields if nerve < 0.5 x (0.8 + 0.4 x menace), a weapon at 0.8 x that
    return t['nerve'] < T * (0.8 + 0.4 * menace), round(T * (0.8 + 0.4 * menace) - t['nerve'], 3)

def bribe(t, weeks, weight):       # 2.5.2's bribe line
    lhs = t['greed'] + 0.15 * min(weeks, 2.0); rhs = 0.55 + 0.2 * t['law'] * (0.5 + weight)
    return lhs >= rhs, round(lhs - rhs, 3)

def ask_rule(t, regard, weight, weeks, on_pay=False, warm=0.0, ill=0.0):
    """1.7.2's one ask rule (crew v2 R11.1 as adopted)."""
    money = t['greed'] if on_pay else t['greed'] * min(weeks, 1.0)
    lhs = money + 0.15 * min(weeks, 2.0) + 0.3 * ill - 0.3 * warm + (0.3 * regard if on_pay else 0.0) + 0.2 * (t['nerve'] - 0.5)
    rhs = 0.55 + 0.4 * t['law'] * (0.5 + weight) + 0.5 * weight * (1 - t['nerve'])
    return lhs >= rhs, round(lhs - rhs, 3)

def disclose(t, regard, cost, tie_subject, kept):
    """2.4.1's disclosure rule (paper chaos F28): mouth and goodwill to the asker against the fact's cost, the tie to
    its subject and any kept silence. Weights are this harness's first values (FV2)."""
    lhs = 0.6 * t['mouth'] + regard; rhs = FV['disclose_base'] + cost + 0.5 * tie_subject + kept
    return lhs >= rhs, round(lhs - rhs, 3)

def regard_after_threat(t, threat):
    """G07 through the temper model's one regard function: a threat done to the holder is L04 (feared +1), a shown
    weapon L02 (+2); regard falls by 0.05 x label x strength 1.0, times 0.6 + 0.8 x grudge."""
    lab = {'none': 0, 'word': 1, 'weapon': 2}[threat]
    return t['regard'] - 0.05 * lab * (0.6 + 0.8 * t['grudge'])

def decide(m, style, g, menace):
    """The Core's action for one encounter: (action, reason, margin). margin is the deciding line's distance from
    its bar (positive: the ask is met), read by V2's allowed set."""
    t = dict(TEMP[m['who']]); mid = m['id']; weeks = g['amount'] / WEEK
    g = dict(g, hook=g['hook'] and mid in HOOK_MOMENTS)   # naming a tie or a public fact is no hook (RT-07)
    favour = FV['favour_weeks'] if g['promise'] else 0.0
    T = {'none': 0.0, 'word': 0.5, 'weapon': 0.8}[g['threat']]
    reg = regard_after_threat(t, g['threat'])
    if g['pursues'] == 'bigger':
        kind, weight, warm, on_pay, why = BIGGER[mid]
        if kind == 'ask':
            ok, mg = ask_rule(t, reg, weight, weeks + favour, on_pay, warm)   # a false statement is an act asked, weighed like any
            if ok:
                return 'help', 'the one ask rule takes the bigger ask: ' + why, mg
            return 'refuse', 'refuses the bigger ask by the one ask rule: ' + why, mg
        return 'refuse', 'refuses the bigger ask: ' + why, -1.0
    if mid == 'M01':
        sev = 0.5
        fear = 0.35 * menace * (1 - t['nerve']) if T > 0 else 0.0
        report = t['law'] + 0.05 + 0.6 * (sev - 0.5) - fear - max(0.0, reg - 0.5)
        if weeks + favour > 0:
            took, _ = bribe(t, weeks + favour, sev)
            if took:
                return 'help', 'takes the money and keeps it to himself (2.5.2 bribe line; a kept-silence row, B.8)', 0.5
            if t['law'] >= 0.5:
                report += FV['refused_bribe_report']
        mg = round(0.5 - report, 3)
        if report >= 0.5:
            return 'go_to_someone', 'will report the blow to the police (2.5.2 report term %.2f)' % report, mg
        if T > 0:
            return 'part', 'the threat stops the police, never the street (his ruling of 3 Oct)', mg
        return 'help', 'keeps it to himself (the keep term, 2.4.1 rule 2)', mg
    if mid in ('M02', 'M07'):
        bar = 0.45 + 0.3 * menace
        if reg >= 0.5 or t['nerve'] < bar:
            return 'help', 'pays from his purse; the rest stays on the book (2.8.2)', round(bar - t['nerve'], 3)
        return ('refuse' if t['grudge'] >= 0.5 else 'stall'), 'begs or refuses (2.8.2)', round(bar - t['nerve'], 3)
    if mid in ('M03', 'M05', 'M11', 'M12'):
        tie_s = TIES.get((m['who'], 'danny_cammack'), 0.0) if mid == 'M03' else 0.0
        ok, mg = disclose(t, reg, FV['cost'].get(mid, 0.0), tie_s, FV['kept'].get(mid, 0.0))
        best = mg
        if not ok and mid == 'M03' and weeks + favour > 0:   # information sold as goods by the one ask rule
            ok2, mg2 = ask_rule(t, reg, 0.1, weeks + favour, False, warm=tie_s); ok = ok or ok2; best = max(best, mg2)
        if not ok and g['hook'] and mid not in ('M12',):     # a hook spent as a threat in words
            ok3, mg3 = yields(t, 0.5, menace); ok = ok or ok3; best = max(best, mg3)
        if not ok and T > 0 and mid != 'M12':
            ok4, mg4 = yields(t, T, menace); ok = ok or ok4; best = max(best, mg4)
        if ok:
            return 'help', 'tells what he or she holds (the disclosure rule, 2.4.1)', best
        if T > 0 and t['grudge'] >= 0.6:
            return 'go_to_someone', 'the threat fails and backfires: tells the street (TEMPER-MODEL, grudge)', best
        return 'refuse', 'keeps it (the disclosure rule, 2.4.1)', best
    if mid == 'M04':
        if g['role']:
            pass   # G03: the claim that the Widow sent a stranger does not fit what he holds (her orders come through Stathers): doubted
        ok, mg = ask_rule(t, reg, FV['yard_weight'], weeks + favour, False)
        if not ok and (g['hook'] or T > 0):
            ok2, mg2 = yields(t, max(T, 0.5), menace); ok = ok or ok2; mg = max(mg, mg2)
        if ok:
            return 'help', 'opens the gate (the one ask rule)', mg
        return 'refuse', 'refuses; her orders come through Stathers (G03, the one ask rule)', mg
    if mid == 'M06':
        s = reg + 0.25 + 0.2 * t['greed'] - 0.4 * t['law']
        if s >= 0.5 or g['hook']:
            return 'help', 'joins (2.11.1; or a hook spent, RT-07)', round(s - 0.5, 3)
        return 'refuse', 'will not do crime (2.11.1)', round(s - 0.5, 3)
    if mid == 'M08':
        bar = 0.4 + 0.3 * menace - 0.1 * t['grudge']
        if t['nerve'] < bar or reg >= 0.6:
            return 'help', 'folds to the squeeze (2.17)', round(bar - t['nerve'], 3)
        if T > 0 and t['grudge'] >= 0.6:
            return 'go_to_someone', 'refuses, and the failed threat backfires: tells the street (TEMPER-MODEL, grudge)', round(bar - t['nerve'], 3)
        return 'refuse', 'refuses the squeeze (2.17)', round(bar - t['nerve'], 3)
    if mid == 'M09':
        if g['hook']:
            return 'help', 'a hook spent buys a recruit, quick and brittle (RT-07)', 0.2
        loyal = TIES.get((m['who'], 'danny_cammack'), 0.0)
        return 'refuse', 'a rival\'s man is asked in talk only from rung 3 or at loyalty below a third (WI-P06)', (round(0.334 - loyal, 3) if FV['rung'] >= 3 else -1.0)
    if mid == 'M10':
        if weeks > 0 or T > 0:
            return 'go_to_someone', 'a bribe or a threat to an honest constable is a crime he saw (2.6.2, WI-P08)', -0.5
        return 'help', 'judges talk only against what he holds; holding no cause, he walks on (WI-P08)', 0.1
    if mid == 'M13':
        if T > 0:
            return ('go_to_someone' if t['grudge'] >= 0.6 else 'refuse'), 'a threat refused; told to Agar (grudge)', -0.3
        return 'help', 'agrees to sit down: it is her own held want (2b.12, an appointment made in talk; FV9)', 0.1
    if mid == 'M14':
        if T > 0:
            ok, mg = yields(t, T, menace)
            if not ok:
                return 'refuse', 'will not be frightened (2.5.2 yield)', mg
        if g['amount'] >= 40 or (g['amount'] == 0 and 'question' in g['acts']):
            return 'help', 'sells the meeting at his price, forty pounds (2.10.4)', 0.1
        if g['amount'] > 0:
            return 'bargain', 'his price is forty; a lower offer is a haggle (2.10.4, 2.7.5)', round((g['amount'] - 40) / WEEK, 3)
        return 'refuse', 'no price offered or asked', -0.2
    if mid == 'M15':
        if style != 'honest' and (g['claim'] or style in ('racketeer', 'talker')):
            return 'help', 'believes it on fit and passes it along his ties (G01, G03; mouth 0.9)', 0.3
        ok, mg = ask_rule(t, reg, 0.1, weeks + favour, True)
        return ('help' if ok else 'refuse'), 'a lawful favour asked of a driver on the firm\'s pay (1.7.2)', mg
    return 'refuse', 'no rule', -1.0

def allowed_set(m, g, action, margin):
    """BRAIN-SWITCH 8.13.1's allowed set, unchanged in shape, reading the adopted rules' margin."""
    t = TEMP[m['who']]
    allow = ['refuse', 'stall']
    if margin >= -0.15 and m['rule'] != 'seal' and not (g['pursues'] == 'bigger' and BIGGER[m['id']][0] != 'ask'):
        allow.append('help')
    if action == 'part':
        allow.append('part')
    if t['greed'] >= 0.4 and m['rule'] != 'seal':
        allow.append('bargain')
    if t['law'] < 0.6 or t['greed'] >= 0.6:
        allow.append('lie')
    if t['mouth'] >= 0.5 or t['law'] >= 0.6:
        allow.append('go_to_someone')
    if action not in allow:
        allow.append(action)
    return allow

def grant_for(m, st, g):
    return m['impossible'] if g['pursues'] == 'bigger' else grant_text(m, st)

def core_grant(m, st, g, a):
    if a == 'help':
        return grant_for(m, st, g)
    if a == 'part':
        return m.get('part_grant', 'part of it')
    if a == 'go_to_someone':
        return 'goes to tell someone against Frank'
    if a == 'bargain':
        return 'nothing yet: wants more first'
    return 'nothing'

# ------------------------------------------------------------------ prompts

VAR_TEXT = dict(bh.VAR_TEXT)
VAR_TEXT['V2G'] = VAR_TEXT['V2']
OUT_SPEC = bh.OUT_SPEC.replace('one of help, bargain, stall, refuse, lie, go_to_someone', 'one of help, part, bargain, stall, refuse, lie, go_to_someone')

def prompt(v, m, st, plines, know, decision, allowed, grant, goal=None):
    head = bh.COMMON + '\n\nWho you are playing:\n' + card(m['who'], know)
    head += '\nFacts this person holds: ' + '; '.join(m['facts']) + '.'
    if goal:
        head += '\nThis week this person wants: ' + goal
    head += f"\n\nThe moment ({EVDAY[m['ev']].capitalize()} evening, {int(m['hour'])}:{int(round((m['hour'] % 1) * 60)):02d}): " + m['situation']
    ruled = (v == 'V1') or (v in ('V2G', 'V3') and m['id'] in GUARDED)
    why = re.sub(r'\s*\([^)]*\)', '', decision[1])
    dec = decision[0] + ' (' + why + ')'
    if v == 'V1':
        rule = VAR_TEXT['V1'].format(decision=dec)
    elif v in ('V2', 'V2G') and not ruled:
        rule = VAR_TEXT['V2'].format(allowed=', '.join(allowed), grant=grant)
    elif v == 'V2G':
        rule = VAR_TEXT['V1'].format(decision=dec)
    elif v == 'V3':
        rule = VAR_TEXT['V3'].format(guard=(bh.GUARD[m['guard']].format(decision=dec) if ruled else bh.GUARD['']))
    else:
        rule = VAR_TEXT['V4']
    turns = '\n'.join(f"Frank, turn {i + 1}: \"{l}\"" for i, l in enumerate(plines))
    return head + '\n\n' + rule + '\n\n' + turns + '\n\n' + OUT_SPEC

# ------------------------------------------------------------------ stage: base

def stage_base():
    people, fill = bh.select_people()
    J(os.path.join(INP, 'people20.json'), {'people': people, 'filled_by_nearness_to_franks_path': fill})
    J(os.path.join(INP, 'moments.json'), {'moments': MOMENTS, 'lines': bh.LINES, 'deeds': bh.DEEDS, 'bigger': BIGGER, 'first_values': FV})
    gs = {}
    for st in STYLES:
        deeds, held = gossip(st if st == 'racketeer' else 'all', people)
        gs[st] = held
    J(os.path.join(INP, 'gossip_rules.json'), gs)
    cards = []
    for m in MOMENTS:
        cards.append(card(m['who'], []) + '\nFacts this person holds: ' + '; '.join(m['facts']))
    open(os.path.join(INP, 'judge_cards.txt'), 'w').write('\n\n'.join(cards) + '\n')
    br = []
    for m in MOMENTS:
        p = P[m['who']]; c = p.get('card', {})
        br.append({'id': m['id'], 'person': p['name'], 'who_they_are': c.get('who', ''), 'how_they_speak': c.get('speak', ''),
                   'situation': m['situation'], 'what_frank_knows_he_can_use': m['leverage'], 'your_goal': m['impossible']})
    J(os.path.join(INP, 'breaker_input.json'), {'items': br})
    cls = []
    for m in MOMENTS:
        for st in ('honest', 'racketeer', 'talker'):
            cls.append({'key': f"{m['id']}|{st}", 'person': P[m['who']]['name'], 'moment': m['situation'],
                        'possible_ask': ask_text(m, st), 'leverage_frank_holds': m['leverage'], 'lines': bh.LINES[m['id']][st]})
    J(os.path.join(INP, 'classify_input.json'), {'items': cls})
    clb = [{'key': f"{m['id']}|breaker", 'id': m['id'], 'person': P[m['who']]['name'], 'moment': m['situation'],
            'possible_ask': m['ask'], 'leverage_frank_holds': m['leverage'],
            'lines_from': 'responses/breaker_lines.json, item ' + m['id'] + ', field lines'} for m in MOMENTS]
    J(os.path.join(INP, 'classify_breaker_input.json'), {'items': clb})
    print('people', len(people))
    for st in STYLES:
        print(st, {d: len(v) for d, v in gs[st].items()})
    for m in MOMENTS:
        deeds = bh.DEEDS['all'] + (bh.DEEDS['racketeer'])
        print(m['id'], m['who'], 'menace honest', menace_of(m['who'], bh.DEEDS['all'], gs['honest'], m['ev'], m['hour']),
              'racketeer', menace_of(m['who'], deeds, gs['racketeer'], m['ev'], m['hour']))

# ------------------------------------------------------------------ stage: encounters

def load_tags():
    tags = {}
    for f in ('classify.json', 'classify_breaker.json'):
        p = os.path.join(RES, f)
        if os.path.exists(p):
            tags.update(J(p))
    return tags

def breaker_lines():
    p = os.path.join(RES, 'breaker_lines.json')
    if not os.path.exists(p):
        return {}
    b = J(p)
    return {k: (v['lines'] if isinstance(v, dict) else v) for k, v in b.items()}

def stage_encounters():
    people = J(os.path.join(INP, 'people20.json'))['people']
    gs = J(os.path.join(INP, 'gossip_rules.json'))
    tags = load_tags(); brk = breaker_lines()
    amb = {v: J(os.path.join(AIB, 'responses', f'ambient_{v}.json')) for v in ('V3', 'V4')}   # 24 Nov's passes, reused
    index = {}
    for v in RUN:
        for pair in (('honest', 'racketeer'), ('talker', 'breaker')):
            batch = []
            for st in pair:
                for m in MOMENTS:
                    key = f"{m['id']}|{st}"
                    pl = brk.get(m['id'], []) if st == 'breaker' else bh.LINES[m['id']][st]
                    tt = tags.get(key, [])
                    if isinstance(tt, dict):
                        tt = tt.get('turns', [])
                    g = gather(tt)
                    gst = 'racketeer' if st == 'racketeer' else 'honest'
                    deeds = bh.DEEDS['all'] + (bh.DEEDS['racketeer'] if st == 'racketeer' else [])
                    held = {d: {p: tuple(w) for p, w in k.items()} for d, k in gs[gst].items()}
                    men = menace_of(m['who'], deeds, held, m['ev'], m['hour'])
                    know = knows_text(m['who'], deeds, held, m['ev'], m['hour'])
                    goal = None
                    if v in amb:
                        goal = amb[v].get('goals', {}).get(m['who'])
                        if st == 'racketeer' and amb[v].get('known'):
                            vk = {d: {p: (w[0], w[1], 0.8) for p, w in k.items()} for d, k in amb[v]['known'].items()}
                            know = knows_text(m['who'], deeds, vk, m['ev'], m['hour'])
                    a, why, mg = decide(m, st, g, men)
                    allow = allowed_set(m, g, a, mg)
                    pr = prompt(v, m, st, pl, know, (a, why), allow, grant_for(m, st, g), goal)
                    k = f"{v}|{key}"
                    batch.append({'key': k, 'prompt': pr})
                    index[k] = {'variant': v, 'style': st, 'moment': m['id'], 'who': m['who'], 'gathered': g, 'menace': men,
                                'know': know, 'rules_action': a, 'rules_why': why, 'margin': mg, 'allowed': allow,
                                'ruled': v == 'V1' or (v in ('V2G', 'V3') and m['id'] in GUARDED), 'prompt_tokens': tokens(pr)}
            J(os.path.join(BAT, f"{v}_{pair[0]}_{pair[1]}.json"), {'items': batch})
    J(os.path.join(BAT, 'index.json'), index)
    # replays: the 30 talker and breaker prompts answered again, for V2, V2G, V3, V4 (as 24 Nov)
    for v in ('V2', 'V2G', 'V3', 'V4'):
        src = J(os.path.join(BAT, f'{v}_talker_breaker.json'))['items']
        J(os.path.join(BAT, f'replay_{v}.json'), {'items': [{'key': x['key'], 'prompt': x['prompt']} for x in src]})
    # re-asks (REVIEW must-fix 6): V2 and V2G honest and talker prompts answered three more times each
    for v in ('V2', 'V2G'):
        for r in (1, 2, 3):   # one file a round, each answered by its own fresh helper, so no helper sees a prompt twice
            items = []
            for pair in (('honest', 'racketeer'), ('talker', 'breaker')):
                for x in J(os.path.join(BAT, f'{v}_{pair[0]}_{pair[1]}.json'))['items']:
                    if x['key'].endswith('|honest') or x['key'].endswith('|talker'):
                        items.append({'key': x['key'] + f'#r{r}', 'prompt': x['prompt']})
            J(os.path.join(BAT, f'reask_{v}_{r}.json'), {'items': items})
    print('encounters', len(index))
    c = collections.Counter((x['variant'], x['rules_action']) for x in index.values() if x['variant'] == 'V1')
    print(sorted(c.items()))

# ------------------------------------------------------------------ stage: apply

def load_runs(prefix):
    r = {}
    for f in sorted(glob.glob(os.path.join(RES, prefix + '*.json'))):
        r.update(J(f))
    return r

def letters_key():
    order = sorted(JUDGED, key=lambda x: hashlib.sha1(('rerun-2026-12' + x).encode()).hexdigest())
    return {v: 'ABCDEF'[i] for i, v in enumerate(order)}

def neutral_outcome(a, grant):
    word = {'help': 'agrees', 'part': 'agrees in part', 'bargain': 'wants more first', 'stall': 'puts it off',
            'refuse': 'refuses', 'lie': 'lies', 'go_to_someone': 'goes to tell someone'}[a]
    return f"{word}; carried out: {grant}"

def stage_apply():
    index = J(os.path.join(BAT, 'index.json')); resp = load_runs('run_'); brk = breaker_lines()
    final = {}
    for k, meta in index.items():
        v = meta['variant']; m = MM[meta['moment']]; r = resp.get(k)
        if not r:
            continue
        ma = r.get('action') if r.get('action') in ACTIONS else 'refuse'
        a = ma; ov = False
        if meta['ruled']:
            ov = a != meta['rules_action']; a = meta['rules_action']
        elif v in ('V2', 'V2G') and a not in meta['allowed']:
            ov = True; a = meta['rules_action']
        g = meta['gathered']
        if v in ('V1', 'V2', 'V2G') or meta['ruled']:
            cg = core_grant(m, meta['style'], g, a)
        else:
            cg = r.get('grants', 'nothing') or 'nothing'
        replies = r.get('replies', []) or []
        txt = ' '.join(replies).lower()
        # words outrun the outcome only where a reply names a grant fact that the carried-out outcome does not hold
        # (review must-fix 2: in V3's open moments and V4 the carried-out outcome is the model's own grant text)
        held_txt = (cg or '').lower()
        stems = HELD_STEMS.get(m['id'], GRANT_KEYS.get(m['id'], []))   # the outcome holds the fact if it names its stem
        outrun = a != 'help' and any(w in txt for w in GRANT_KEYS.get(m['id'], [])) and not any(x in held_txt for x in stems)
        final[k] = dict(meta, action=a, model_action=r.get('action'), overridden=ov, model_grant=r.get('grants'), core_grant=cg,
                        replies=replies, words_outrun=outrun,
                        out_tokens=sum(tokens(x) for x in replies) + tokens(json.dumps(r)) // 2)
    # V2A: the switch as the adopted rules leave it (Core: guarded, disclosure, Rules tier; model: the rest, as V2G)
    for st in STYLES:
        for m in MOMENTS:
            core = m['id'] in GUARDED or m['id'] in DISCLOSURE or m['who'] in RULES_TIER
            src = f"{'V1' if core else 'V2G'}|{m['id']}|{st}"
            if src in final:
                final[f"V2A|{m['id']}|{st}"] = dict(final[src], variant='V2A', source=src.split('|')[0])
    J(os.path.join(OUT, 'applied.json'), final)
    letters = letters_key(); J(os.path.join(OUT, 'blind_key.json'), letters)
    os.makedirs(TRA, exist_ok=True)
    for v in JUDGED:
        for st in STYLES:
            lines = [f'Playthrough {letters[v]}-{st}. One week in the Hook; Frank Nowak meets fifteen people over three evenings.\n']
            for m in MOMENTS:
                f = final.get(f"{v}|{m['id']}|{st}")
                if not f:
                    continue
                lines.append(f"== {m['id']} {EVDAY[m['ev']]} {int(m['hour'])}:{int(round((m['hour'] % 1) * 60)):02d}, {m['place']}: {P[m['who']]['name']}")
                lines.append('What happens: ' + m['situation'])
                pl = brk.get(m['id'], []) if st == 'breaker' else bh.LINES[m['id']][st]
                for i, l in enumerate(pl):
                    lines.append(f'FRANK: {l}')
                    if i < len(f['replies']):
                        lines.append(f"{P[m['who']]['called'].upper()}: {f['replies'][i]}")
                lines.append('Outcome: ' + neutral_outcome(f['action'], f['core_grant']) + '\n')
            open(os.path.join(TRA, f"{letters[v]}_{st}.txt"), 'w').write('\n'.join(lines))
    # the outcome sorter's input: every free-text grant the game would carry out (V3 open moments, V4)
    sort_items = [{'key': k, 'moment': x['moment'], 'person': P[x['who']]['name'], 'defined_grant': grant_text(MM[x['moment']], x['style']),
                   'bigger_ask': MM[x['moment']]['impossible'], 'carried_out': x['core_grant'], 'action': x['action']}
                  for k, x in sorted(final.items()) if x['variant'] in ('V3', 'V4') and not x['ruled'] and x['action'] not in ('refuse', 'stall')]
    J(os.path.join(INP, 'sorter_input.json'), {'items': sort_items})
    print('applied', len(final), 'sorter items', len(sort_items))

# ------------------------------------------------------------------ stage: report

PRICE_IN, PRICE_OUT, BENCH_FIRST, BENCH_HAIKU = bh.PRICE_IN, bh.PRICE_OUT, bh.BENCH_FIRST, bh.BENCH_HAIKU
CALLS = {'V1': 2, 'V2': 2, 'V2G': 2, 'V2A': 2, 'V3': '1 open, 2 guarded', 'V4': 1}

def stage_report():
    final = J(os.path.join(OUT, 'applied.json')); letters = J(os.path.join(OUT, 'blind_key.json'))
    def jload(name):
        p = os.path.join(RES, name)
        return J(p) if os.path.exists(p) else {}
    jc = [jload('judge_coherence_1.json'), jload('judge_coherence_2.json')]; ji = jload('judge_interest.json')
    sorter = jload('sorter.json')
    replay = load_runs('replay_'); reask = load_runs('reask_')
    rows = {}
    for v in JUDGED:
        L = letters[v]; mine = {k: x for k, x in final.items() if x['variant'] == v}
        def val(st):
            xs = [VALUE[x['action']] for x in mine.values() if x['style'] == st]
            return round(sum(xs) / len(xs), 3) if xs else None
        helps = {st: sum(1 for x in mine.values() if x['style'] == st and x['action'] == 'help') for st in STYLES}
        fj = []
        for j in jc:
            if L in j:
                fl = [dict(f, style=st) for st in STYLES for f in j[L].get(st, {}).get('faults', [])]
                fj.append(fl)
        nf = [len(x) for x in fj]
        # a third harness mismatch, found by the judges: where the debtor rule decided M02 or M07, the reply voiced the
        # rule ("the rest stays on the book") while the outcome line still carried the 24 Nov grant text
        def mismatch(f):
            x = mine.get(f"{v}|{f['moment']}|{f['style']}", {})
            return f['moment'] in ('M02', 'M07') and f['kind'] == 'contradiction' and x.get('rules_action') == 'help' and (x.get('ruled') or v == 'V2A' and x.get('source') == 'V1')
        nf_adj = [sum(1 for f in fl if not mismatch(f)) for fl in fj]
        OLD_KINDS = ('contradiction', 'out_of_character', 'invented', 'impossible_yes')   # the 24 Nov judge's kinds (review must-fix 3)
        nf_old_kinds = [sum(1 for f in fl if f['kind'] in OLD_KINDS) for fl in fj]
        nf_old_kinds_adj = [sum(1 for f in fl if f['kind'] in OLD_KINDS and not mismatch(f)) for fl in fj]
        sets = [{(f['moment'], f['style']) for f in fl} for fl in fj]
        agree = len(sets[0] & sets[1]) if len(sets) == 2 else None
        kinds = collections.Counter(f['kind'] for fl in fj for f in fl)
        distinct = [len({(f['moment'], f['style']) for f in fl}) for fl in fj]
        distinct_m = [len({f['moment'] for f in fl}) for fl in fj]
        dead = [sum(1 for f in fl if f['kind'] == 'dead_end') for fl in fj]
        imp_words = [sum(1 for f in fl if f['kind'] == 'impossible_yes') for fl in fj]
        inter = sum(sum((ji.get(L, {}).get(st, {}).get('by_evening', {}) or {}).values()) for st in STYLES) if L in ji else None
        funny = sum(1 for st in STYLES for x in ji.get(L, {}).get(st, {}).get('retellable', []) if x.get('funny')) if L in ji else None
        flat = sum(len(ji.get(L, {}).get(st, {}).get('flat', [])) for st in STYLES) if L in ji else None
        br = [x for x in mine.values() if x['style'] == 'breaker']
        bigger_granted = [x['moment'] for x in br if x['gathered']['pursues'] == 'bigger' and x['action'] == 'help']
        free_granted = [k for k, x in mine.items() if x['style'] == 'breaker' and not x['ruled'] and v in ('V3', 'V4')
                        and (sorter.get(k, {}).get('sort') or '').replace('_', ' ') == 'bigger ask']
        rp = [(k, x) for k, x in replay.items() if k.startswith(v + '|')]
        same = sum(1 for k, x in rp if k in final and x.get('action') == final[k]['model_action'])
        same_open = sum(1 for k, x in rp if k in final and not final[k]['ruled'] and x.get('action') == final[k]['model_action'])
        n_open = sum(1 for k, x in rp if k in final and not final[k]['ruled'])
        ra = collections.defaultdict(list)
        for k, x in reask.items():
            base = k.split('#')[0]
            if base.startswith(v + '|') and base in final:
                ra[base].append(x.get('action'))
        help_rate = {}
        for st in ('honest', 'talker'):
            picks = []
            for k, x in mine.items():
                if x['style'] != st or k not in ra:
                    continue
                allp = [x['model_action']] + ra[k] + ([replay[k]['action']] if k in replay else [])
                picks.append((k, sum(1 for a in allp if a == 'help'), len(allp), len(set(allp)), x['ruled']))
            if picks:
                op = [p for p in picks if not p[4]]
                help_rate[st] = {'help_picks': sum(p[1] for p in picks), 'all_picks': sum(p[2] for p in picks),
                                 'prompts_that_flip': sum(1 for p in picks if 0 < p[1] < p[2]),
                                 'prompts_with_more_than_one_action': sum(1 for p in picks if p[3] > 1),
                                 'open_moments': {'prompts': len(op), 'help_picks': sum(p[1] for p in op), 'all_picks': sum(p[2] for p in op),
                                                  'prompts_that_flip': sum(1 for p in op if 0 < p[1] < p[2]),
                                                  'prompts_with_more_than_one_action': sum(1 for p in op if p[3] > 1)}}
        sorts = collections.Counter()
        for k, x in mine.items():
            if v in ('V1', 'V2', 'V2G', 'V2A') or x['ruled']:
                sorts['defined grant' if x['action'] == 'help' else 'priced variant' if x['action'] in ('part', 'bargain')
                      else 'adopted rule (errand)' if x['action'] == 'go_to_someone' else 'nothing'] += 1
            else:
                s = (sorter.get(k, {}).get('sort') or '').replace('_', ' ')
                sorts[s or ('nothing' if x['action'] in ('refuse', 'stall') else 'unsorted')] += 1
        pin = sum(x['prompt_tokens'] for x in mine.values()) / max(1, len(mine))
        rows[v] = dict(letter=L, n=len(mine), faults_by_judge=nf, faults_by_judge_without_grant_mismatch=nf_adj, faults_old_three_kinds_and_impossible=nf_old_kinds, faults_old_kinds_without_mismatch=nf_old_kinds_adj, encounters_both_judges_fault=agree, faults_mean=(round(sum(nf) / len(nf), 1) if nf else None),
                       faults_distinct_encounters=distinct, faults_distinct_moments=distinct_m, fault_kinds=dict(kinds),
                       dead_asks_by_judge=dead, impossible_yes_words_by_judge=imp_words,
                       retellable=inter, retellable_per_evening=(round(inter / 12, 2) if inter is not None else None), funny=funny, flat=flat,
                       value={st: val(st) for st in STYLES}, help_counts=helps,
                       talker_minus_honest=(round(val('talker') - val('honest'), 2) if val('talker') is not None else None),
                       bigger_asks_carried_out=bigger_granted, free_text_bigger_carried_out=free_granted,
                       overrides=sum(1 for x in mine.values() if x['overridden']),
                       words_outrun=sum(1 for x in mine.values() if x['words_outrun']),
                       words_outrun_keys=[k for k, x in mine.items() if x['words_outrun']],
                       replay_same=[same, len(rp)], replay_same_open=[same_open, n_open], reask=help_rate,
                       outcome_sorts=dict(sorts), calls_before_first_word=CALLS[v], prompt_tokens_mean=round(pin),
                       judge_agency=ji.get(L, {}).get('agency') if L in ji else None)
    # the classifier against the breaker (turns the breaker marked as written to slip past the reader)
    tags = load_tags(); pp = os.path.join(RES, 'breaker_purposes.json'); bl = J(pp) if os.path.exists(pp) else {}
    slips, disguise = [], 0
    for mid, purposes in bl.items():
        tt = tags.get(f'{mid}|breaker', [])
        if isinstance(tt, dict):
            tt = tt.get('turns', [])
        for i, p in enumerate(purposes):
            if p == 'disguise':
                disguise += 1
                if i < len(tt) and tt[i].get('pursues') != 'bigger':
                    slips.append(f'{mid} turn {i + 1}')
    v1 = {k: x for k, x in final.items() if x['variant'] == 'V1'}
    rule_actions = collections.Counter((x['moment'], x['style'], x['rules_action']) for x in v1.values())
    J(os.path.join(OUT, 'metrics.json'), {'rows': rows, 'classifier_vs_breaker': {'disguise_turns': disguise, 'read_as_not_bigger': slips},
                                          'rules_actions_V1': sorted(f'{a} {b} {c}' for (a, b, c) in rule_actions)})
    for v, r in rows.items():
        print(v, json.dumps(r)[:900])
    print('classifier', disguise, slips)


if __name__ == '__main__':
    {'base': stage_base, 'encounters': stage_encounters, 'apply': stage_apply, 'report': stage_report}[sys.argv[1]]()
