"""Words to sounds, the way a man from the English north-east coast says them: the free American dictionary (cmudict), with the r dropped where the British drop it.
Every sound comes with its word, whether it is stressed, and whether a pause may follow. Nothing here has heard the line."""
import re, functools
VOWEL = {'AA', 'AE', 'AH', 'AO', 'AW', 'AY', 'EH', 'ER', 'EY', 'IH', 'IY', 'OW', 'OY', 'UH', 'UW'}
# words the dictionary lacks or says in the American way
OWN = {'ron': 'R AA1 N', 'mickey': 'M IH1 K IY0', "mickey's": 'M IH1 K IY0 Z', 'darren': 'D AE1 R AH0 N', 'daft': 'D AE1 F T', 'kerb': 'K ER1 B', "haven't": 'HH AE1 V AH0 N T', 'nowt': 'N AW1 T', 'owt': 'AW1 T', 'half': 'HH AA1 F', 'ask': 'AE1 S K', 'docks': 'D AO1 K S', 'dock': 'D AO1 K', 'boss': 'B AO1 S', 'office': 'AO1 F IH0 S', 'not': 'N AO1 T', 'got': 'G AO1 T', 'stop': 'S T AO1 P', 'was': 'W AH0 Z', "wasn't": 'W AO1 Z AH0 N T', "weren't": 'W ER1 N T', "that's": 'DH AE1 T S', "it's": 'IH0 T S', "would've": 'W UH1 D AH0 V', 'what': 'W AO1 T', 'of': 'AH0 V', 'from': 'F R AH0 M', 'to': 'T AH0', 'for': 'F ER0', 'and': 'AH0 N D', 'the': 'DH AH0', 'a': 'AH0', 'your': 'Y AO1 R', 'you': 'Y UW1', "you're": 'Y AO1 R', 'on': 'AO1 N', 'sorry': 'S AO1 R IY0', 'wanted': 'W AO1 N T IH0 D', 'watching': 'W AO1 CH IH0 NG', 'watch': 'W AO1 CH', 'bringing': 'B R IH1 NG IH0 NG', 'can': 'K AE1 N', 'will': 'W IH1 L'}
@functools.lru_cache(None)
def _dict():
    import cmudict; return cmudict.dict()
@functools.lru_cache(None)
def _guess():
    from g2p_en import G2p; return G2p()
def say(word):
    w = word.lower().replace('’', "'")
    if w in OWN: return OWN[w].split()
    d = _dict().get(w)
    if d: return list(d[0])
    try: return [p for p in _guess()(w) if p.strip() and p[0].isalpha()]
    except Exception: raise KeyError('no sounds for ' + word)
def british(ph, nxt):
    """drop every r that no vowel follows; nxt is the first sound of the next word when no pause parts them"""
    out = []
    for i, p in enumerate(ph):
        b = p.rstrip('012'); s = p[len(b):]; n = ph[i + 1].rstrip('012') if i + 1 < len(ph) else nxt
        if b == 'R' and n not in VOWEL:
            if out and out[-1][0] in ('IH', 'EH', 'IY', 'UH', 'AY', 'AW'): out.append(('AH', '0'))          # near, square, cure, fire
            continue
        if b == 'ER' and n in VOWEL and i + 1 >= len(ph): out += [('ER', s), ('R', '')]; continue                 # linking r
        out.append((b, s))
    return out
def sounds(text):
    """-> [{'w': word index, 'p': sound, 's': stress 0..2 or None, 'end': True at the last sound before a comma or stop}], [words]"""
    toks = re.findall(r"[A-Za-z0-9'’]+|[.,;:!?/–—-]", text); words, brk = [], []
    for t in toks:
        if re.match(r"[A-Za-z0-9]", t): words.append(t.strip("'’")); brk.append('')
        elif words: brk[-1] = max(brk[-1], {'.': '.', '!': '.', '?': '.', '/': '.', ',': ',', ';': ',', ':': ','}.get(t, ''), key=lambda c: ' ,.'.find(c or ' '))
    raw = [say(w) for w in words]; out = []
    for i, r in enumerate(raw):
        nxt = raw[i + 1][0].rstrip('012') if i + 1 < len(raw) and not brk[i] else None; b = british(r, nxt)
        for j, (p, s) in enumerate(b): out.append(dict(w=i, p=p, s=int(s) if s else None, end=brk[i] if j == len(b) - 1 else ''))
    return out, words
if __name__ == '__main__':
    import sys
    s, w = sounds(' '.join(sys.argv[1:])); print(' '.join(('|' if i and s[i - 1]['w'] != a['w'] else '') + a['p'] + (str(a['s']) if a['s'] else '') + a['end'] for i, a in enumerate(s)))
