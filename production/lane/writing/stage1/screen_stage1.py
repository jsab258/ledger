#!/usr/bin/env python3
"""Content and voice screen for stage 1's lines (job w1). Exit 1 on any hard fail.

Hard fails: content-words.json patterns (the game's gate), Tom/Tommy, Frankie, em or en dashes, asterisks,
words a child would be (the content rule), an American word list, a line over 20 words in own and street lines, 25 in fares, 45 in story lines (scene speech),
exact duplicates of any other line in the line data.
Also a hard fail: 'Nowak' or 'Frank' said in a stage 1 own, street or fare line (stage 1 is rungs stranger and owner; review must-fix 1).
Also a hard fail (job w1b): a stage 1 line whose "for" names a day of the week, a story state or a path (COND below) and has no "when";
the judged false hits are listed in COND_FALSE_HITS with their reasons.
"""
import json, os, re, glob, sys, collections

HERE = os.path.dirname(os.path.abspath(__file__))
D = os.path.normpath(os.path.join(HERE, '..', '..', 'blueprint', 'data'))
cw = json.load(open(os.path.join(D, 'content-words.json')))
pats = [(p['id'], re.compile(p['pattern'], 0 if p.get('cased') else re.I)) for c in cw['categories'] for p in c.get('patterns', [])]
EXTRA = {
    'tom': r'\bTom(my)?\b', 'frankie': r'\bFrankie\b', 'dash': '[—–]', 'asterisk': r'\*',
    'children': r'\b(kids?|kiddies|child(ren)?|bairns?|babies|baby|toddlers?|grandkids?|grandchild(ren)?|school ?run|schoolboys?|schoolgirls?|nippers?|little 'r'uns?|teenagers?)\b',
    'american': r"\b(gotten|sidewalk|apartment|cops?|guys|candy|trash|mom|parking lot|trucks?|buddy|awesome|I guess|you guys|okay|gas station|downtown|elevator|faucet|vacation|fall\b(?= in| term)|diaper|cellphone|y'all|dude)\b",
    'gambling': r'\b(bet|bets|betting|bookies?|bookmakers?|odds|wager|raffle|pools coupon|casino|bingo|lottery|punter|flutter|stake)\b',
}
extra = {k: re.compile(v, re.I if k not in ('tom', 'frankie') else 0) for k, v in EXTRA.items()}

# Job w1b (1 Dec 2026): a "for" that names a day, a story state or a path needs a "when" (lines/README.md, schemas.json).
# Tuned on stage 1's 1,558 line records: it catches every line moved by job w1b and these eight judged false hits.
COND = re.compile(
    r"\b(mon|tues|wednes|thurs|fri|satur|sun)days?\b|\bonly (where|on|if|after|when|from)\b|\bpath only\b|\bpaths?\b|\bbranch(es)?\b"
    r"|\bafter (the|he carried the) envelope\b|\benvelope carried\b|\bwith the envelope\b|\bif the envelope\b|\benvelope (went|reached|kept|seized|lost)\b|\bkept envelope\b"
    r"|\bbefore (saturday|friday)\b|\bweeks? (one|two|three|four|five|six|seven|[1-7])\b|\bgame weeks\b|\bwithin a day\b|\bthe day of\b"
    r"|\bfirst night\b|\bnight (one|three|five|seven|[1-7])\b|\bnights [1-7]\b|\bask night\b|\bvariant\b|\bfallback\b"
    r"|\bf1 (left|not driven|driven|done)\b|\bafter (deed )?f1\b|\(deed f1|\bseized\b|\bhanded back\b|\balready (said|shown|held)\b"
    r"|\bbarred\b|\bmissed\b|\bsecond count\b|\blater counts\b|\bnever came\b|\bgo-between\b|\b(ghost|talker|schemer)( way|:)"
    r"|\bcard \d+ (ghost|talker|schemer|failure)\b|\bfrom (monday|tuesday|wednesday)\b|\bspeech\b|\bOL-(01|30|35)\b", re.I)
COND_FALSE_HITS = {
    's1.the_count.sheila_dunn.10': 'envelope lost OR nothing dirty in the tin: the tin is a simulation value, read by the count itself',
    's1.lead.pauline_kitching.02': '"it comes again on Wednesday" describes the lead, it does not limit it; the lead is live while card 2 is',
    'rita_welburn.s1.greeting_stranger.02': 'rent day is Friday: a fact behind the line, said any day',
    'sylvia_rennison.s1.ask.01': '"Friday means Friday" is her saying, not a day the line holds',
    'hal_metcalfe.s1.ask.01': 'his Mondays: the line invites Frank to come on a Monday, said any day',
    'hal_metcalfe.s1.farewell.03': 'his Mondays: the same invitation, said any day',
    'shaun_hewson.s1.everyday.04': 'what he noticed on Monday morning: a memory, true any day after (the game starts on Monday)',
    'dawn_pybus.s1.ask.01': 'the rent due Friday: said any day of the week',
}

texts = collections.defaultdict(list)
l_cond = {}
new = []
cond_fails = []
for f in glob.glob(os.path.join(D, 'lines', '*.json')):
    for l in json.load(open(f))['lines']:
        if l['text'].startswith('TO WRITE'):
            continue
        texts[l['text'].strip().lower()].append(l['id'])
        if l.get('stage1'):
            l_cond[l['id']] = l.get('conditions', {})
            m = COND.search(l.get('for', ''))
            if m and 'when' not in l and l['id'] not in COND_FALSE_HITS:
                cond_fails.append(f"{l['id']}: its \"for\" names a condition ({m.group(0)!r}) and it has no \"when\": {l['for']}")
            new.append((os.path.basename(f), l['id'], l['who'], l['situation'], l['text']))
for p in json.load(open(os.path.join(D, 'fares.json')))['fare_people']:
    for r in p['rides']:
        if 'line_slots' in r:
            for i, t in enumerate(r['lines']):
                new.append(('fares.json', f"{r['id']}#{i}", p['person'] if 'person' in p else p['id'], r['line_slots'][i], t))

fails, warns = list(cond_fails), []
for f, rid, who, sit, t in new:
    for pid, p in pats:
        if p.search(t):
            fails.append(f'{rid}: gate {pid}: {t}')
    for k, p in extra.items():
        if p.search(t):
            fails.append(f'{rid}: {k}: {t}')
    wx = (l_cond.get(rid) or {}).get('weather', [])
    if any(w not in ('rain', 'drizzle', 'dry_overcast') for w in wx):
        fails.append(f'{rid}: weather not in light-weather.json: {wx}')
    cap = 20 if (f.startswith('own-') or f == 'shared-street.json' or rid.startswith('s1.stf.')) else (25 if f == 'fares.json' else (8 if rid.startswith('frank.s1.') else 45))
    # w1b: Frank's suggested lines at most 8 words (a token counts as one); the said-to-face bank 20
    if len(t.split()) > cap:
        fails.append(f'{rid}: {len(t.split())} words (cap {cap}): {t}')
    if f != 'fares.json' and len(texts[t.strip().lower()]) > 1:
        fails.append(f'{rid}: duplicate of {[x for x in texts[t.strip().lower()] if x != rid][:3]}: {t}')
    if (f.startswith('own-') or f in ('shared-street.json', 'fares.json') or rid.startswith('s1.stf.')) and re.search(r'\b(Nowak|Frank)\b', t):
        fails.append(f'{rid}: names him in a stage 1 street or fare line (stage 1 is rungs stranger and owner): {t}')
print(f'stage 1 lines screened: {len(new)}; hard fails: {len(fails)}; warnings: {len(warns)}')
for x in fails:
    print('FAIL', x)
for x in warns:
    print('WARN', x)
sys.exit(1 if fails else 0)
