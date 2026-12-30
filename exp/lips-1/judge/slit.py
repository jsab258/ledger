"""A film seen sideways, for judges who cannot watch: one upright slit through the middle of the mouth and one level slit along it, a column for every picture (60 a second), the head held still; under them the sound wave, the words and the sounds. Lips that come late, tremble or jump show at a glance.
usage: slit.py film.mp4|folder say.json wav out.jpg [zoom: 6]"""
import sys, os, re, json, glob, wave, numpy as np, cv2
PLAIN = dict(AA='ah', AE='a', AH='uh', AO='aw', AW='ow', AY='eye', EH='e', ER='er', EY='ay', IH='i', IY='ee', OW='oh', OY='oy', UH='oo', UW='oo', CH='ch', SH='sh', ZH='zh', JH='j', TH='th', DH='th', NG='ng', HH='h', SIL='')
words_of = lambda text: re.findall(r"[A-Za-z']+", text)
def pictures(src):
    if os.path.isdir(src): yield from (cv2.imread(f) for f in sorted(glob.glob(src + '/*.jpg'))); return
    c = cv2.VideoCapture(src)
    while True:
        ok, im = c.read()
        if not ok: return
        yield im
def still(src):
    """the picture round the mouth with the head held still, told by the bridge of the nose"""
    ref = None; P = np.zeros(2)
    for im in pictures(src):
        im = cv2.resize(im, (880, 1120), interpolation=cv2.INTER_AREA) if im.shape[1] != 880 else im; g = cv2.GaussianBlur(cv2.cvtColor(im, cv2.COLOR_BGR2GRAY), (0, 0), 2)
        if ref is None: ref = g[350:490, 360:520].copy(); o = np.array([360, 350])
        x0, y0 = np.clip(o + P - 50, 0, None).astype(int); r = cv2.matchTemplate(g[y0:y0 + 240, x0:x0 + 260], ref, cv2.TM_CCOEFF_NORMED); _, _, _, m = cv2.minMaxLoc(r); fx = fy = 0.
        if 0 < m[0] < r.shape[1] - 1 and 0 < m[1] < r.shape[0] - 1: a, b, c = r[m[1], m[0] - 1:m[0] + 2]; fx = .5 * (a - c) / (a - 2 * b + c + 1e-9); a, b, c = r[m[1] - 1:m[1] + 2, m[0]]; fy = .5 * (a - c) / (a - 2 * b + c + 1e-9)
        P = np.array([x0 + m[0] + fx, y0 + m[1] + fy]) - o; yield cv2.warpAffine(im, np.float32([[1, 0, -P[0] - 180], [0, 1, -P[1] - 500]]), (460, 380), flags=cv2.INTER_LINEAR)
def main(src, say, wav, out, z=6, words=None):
    d = json.load(open(say)); U, W = [], []; F = list(still(src)); n = len(F); A = np.stack(F); V = A[::3, 90:300, 40:420, 1].astype(float).std(0); V = np.clip(V - np.percentile(V, 80), 0, None) ** 2; x = 40 + int((V.sum(0) * np.arange(380)).sum() / V.sum()); y = 90 + int((V.sum(1) * np.arange(210)).sum() / V.sum())          # the middle of the mouth is where most changes
    up = A[:, y - 70:y + 60, x - 3:x + 4].mean(2).transpose(1, 0, 2); lev = A[:, y - 8:y + 5, max(0, x - 150):x + 150].mean(1).transpose(1, 0, 2); big = lambda q, h: cv2.resize(q.astype(np.uint8), (n * z, h), interpolation=cv2.INTER_CUBIC); rows = [big(up, 300), np.full((6, n * z, 3), 24, np.uint8), big(lev, 240)]
    w = wave.open(wav); s = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float); s = s.reshape(-1, w.getnchannels())[:, 0]; r = w.getframerate(); lead = d['lead']; bar = np.full((90, n * z, 3), 24, np.uint8); top = np.abs(s).max()
    for i in range(n * z):
        a = (i / z / 60 - lead) * r; q = s[max(0, int(a)):max(0, int(a + r / 60 / z)) + 1] if a >= 0 else s[:0]
        if len(q): h = int(40 * np.abs(q).max() / top); cv2.line(bar, (i, 45 - h), (i, 45 + h), (190, 190, 190), 1)
    txt = np.full((64, n * z, 3), 24, np.uint8); W = words_of(d['text']); snd = words or d.get('snd') or []; last = None
    for q in d['true']:
        i = int((q[1] + lead) * 60 * z); p = PLAIN.get(q[0], q[0].lower())
        if not p: continue
        cv2.line(txt, (i, 0), (i, 26), (90, 90, 90), 1); cv2.putText(txt, p, (i + 2, 20), 0, .55, (80, 220, 255), 1, cv2.LINE_AA); k = snd[q[3]]['w'] if snd and q[3] is not None and q[3] >= 0 else None
        if k is not None and k != last: cv2.line(txt, (i, 0), (i, 63), (200, 200, 200), 1); cv2.putText(txt, W[k], (i + 4, 52), 0, .75, (255, 255, 255), 2, cv2.LINE_AA); last = k
    for sec in np.arange(0, n / 60, .5): i = int(sec * 60 * z); cv2.putText(bar, '%.1f' % (sec - lead), (i + 2, 86), 0, .42, (140, 140, 140), 1, cv2.LINE_AA)
    im = np.concatenate(rows + [bar, txt]); half = 1700; cut = [im[:, i:i + half] for i in range(0, im.shape[1], half)]; cut[-1] = np.pad(cut[-1], ((0, 0), (0, half - cut[-1].shape[1]), (0, 0))); cv2.imwrite(out, np.concatenate([np.concatenate([c, np.zeros((14, half, 3), np.uint8)]) for c in cut]), [1, 90]); return n
if __name__ == '__main__': a = sys.argv; L = os.environ.get('LINES'); d = json.load(open(a[2])); print(main(*a[1:5], *(int(v) for v in a[5:6]), words=json.load(open(L + '/lines.json'))[d['line']]['snd'] if L else None))
