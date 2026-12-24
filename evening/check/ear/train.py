# Weighs words towards kinds from the sorted sentences and writes them into data/words/ear.json, which is
# read as reading.ear.
#   node check/ear/parts.mjs > parts.jsonl && python3 check/ear/train.py parts.jsonl
# Needs numpy, scipy and scikit-learn. The game needs none of them: rules/ear.js only adds up what comes out here.
import collections, json, os, sys
import numpy as np
from scipy.sparse import csr_matrix
from sklearn.linear_model import LogisticRegression
HERE = os.path.dirname(os.path.abspath(__file__))
EAR = os.environ.get('EAROUT') or os.path.join(HERE, '..', '..', 'data', 'words', 'ear.json')
C, LEVEL, LEAST, SMALL, SCALE = 30, 0.5, int(os.environ.get('LEAST', 5)), float(os.environ.get('SMALL', 0.85)), 5
PAST = float(os.environ.get('PAST', 0.6))
rows = [json.loads(l) for l in open(sys.argv[1])]
seen = collections.Counter(f for r in rows for f in r['f'])
often = collections.Counter(u for r in rows for u in set(r['u']))
words = sorted(f for f in seen if seen[f] >= LEAST)
V = {f: i for i, f in enumerate(words)}
rare = np.array([np.log(len(rows) / seen[f]) for f in words])
rare = np.maximum(1, np.round(rare / rare.max() * 100))
past = np.array([f[0] == '&' for f in words])  # words of what had just been said to him: a vector of their own, and shorter
def matrix(rows):
    at, col, val = [0], [], []
    for r in rows:
        fs = np.array([V[f] for f in r['f'] if f in V], dtype=int)
        v = rare[fs]
        for side, size in ((False, 1), (True, PAST)):
            mine = past[fs] == side
            col += list(fs[mine])
            val += list(size * v[mine] / (np.sqrt((v[mine] ** 2).sum()) or 1))
        at.append(len(col))
    return csr_matrix((val, col, at), shape=(len(rows), len(V)))
y = np.array([r['y'] for r in rows])
w = np.array([r['w'] for r in rows])
of = collections.Counter()
for k, n in zip(y, w):
    of[k] += n
middle = np.median(list(of.values()))
w = w * np.array([(middle / of[k]) ** LEVEL for k in y])
m = LogisticRegression(C=C, max_iter=int(os.environ.get('ITER', 300)), tol=1e-3).fit(matrix(rows), y, sample_weight=w)
kinds = [str(k) for k in m.classes_]
W = np.where(np.abs(m.coef_) < SMALL, 0, m.coef_)
# A word is written as its own weight and then, three signs at a time, a kind (two signs) and how far it leans to it.
# A sign is its place in DIGITS; what a word leans is counted from the middle, so that it can lean away.
DIGITS = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!#$%&()*+,-./:;<=>?@[]^_`{|}~'
B, MIDDLE = len(DIGITS), len(DIGITS) // 2
def signs(i):
    own = DIGITS[min(B - 1, int(round(rare[i] / 100 * (B - 1))))]
    return own + ''.join(DIGITS[k // B] + DIGITS[k % B] + DIGITS[MIDDLE + int(np.clip(round(W[k, i] * SCALE), -MIDDLE, B - 1 - MIDDLE))] for k in np.nonzero(W[:, i])[0])
ear = {
    'note': 'What the words he types lean to: made by check/ear/train.py out of check/ear/sorted-*.txt, not by hand. rules/ear.js says how it is read.',
    'piece': 3, 'many': 4, 'signs': 3, 'scale': SCALE, 'digits': DIGITS, 'middle': MIDDLE, 'past': PAST, 'kinds': kinds, 'lean': [int(round(x * SCALE)) for x in m.intercept_],
    'often': {u: n for u, n in sorted(often.items()) if n >= 2 and len(u) > 1},
    'words': {f: signs(i) for f, i in V.items() if np.any(W[:, i])}
}
text = '{\n' + ',\n'.join(' "%s": %s' % (k, json.dumps(v, separators=(',', ':'), ensure_ascii=False)) for k, v in ear.items()) + '\n}\n'
json.loads(text)
open(EAR, 'w', encoding='utf8').write(text)
print(len(rows), 'sentences,', len(kinds), 'kinds,', len(ear['words']), 'words and pairs,', len(text.encode()) // 1000, 'KB')
