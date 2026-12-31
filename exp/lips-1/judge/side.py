"""A box for judges who are told nothing, all ways of a line side by side: the films under letters mixed anew for every line; the mouths in order, one row a film, one column every fifteenth of a second, with time, word and sound; and the films seen sideways over one another (slit.py) above the same sound wave.
usage: LINES=dir side.py films_dir say_dir wav_dir out_dir seed ways [lines] [every: 4]      the key goes to out_dir + '.key.json', outside the box"""
import sys, os, json, glob, random, subprocess, wave, numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from slit import words_of, still, PLAIN; from kit import wide
GREY = (24, 24, 24)
def put(im, s, at, size=.42, col=(255, 255, 255), w=1): cv2.putText(im, s, at, 0, size, col, w, cv2.LINE_AA)
def middle(F, n):
    """the middle of the mouth is where most changes, in all versions of the line alike"""
    o = []
    for f in F.values(): A = np.stack(f[:n:3])[:, 90:300, 40:420, 1].astype(float).std(0); V = np.clip(A - np.percentile(A, 80), 0, None) ** 2; o.append((40 + (V.sum(0) * np.arange(380)).sum() / V.sum(), 90 + (V.sum(1) * np.arange(210)).sum() / V.sum()))
    return np.median(np.array(o), 0).astype(int)
def mouths(F, d, out, every=4, cols=16, size=(130, 104)):
    """F: letter -> pictures with the head held still (460 x 380)"""
    W = words_of(d['text']); n = min(len(f) for f in F.values()); at = list(range(0, n, every)); bands = []; x, y = middle(F, n); crop = (int(np.clip(x - 125, 0, 210)), int(np.clip(y - 96, 0, 180)), 250, 200)
    for k in range(0, len(at), cols):
        head = np.full((34, 26 + cols * (size[0] + 2), 3), GREY, np.uint8); rows = [head]; last = None
        for j, i in enumerate(at[k:k + cols]):
            t = i / 60 - d['lead']; x = 26 + j * (size[0] + 2); q = next((q for q in d['true'] if q[1] <= t < q[2]), None); p = PLAIN.get(q[0], q[0].lower()) if q else ''; w = W[d['snd'][q[3]]['w']] if q and q[3] is not None and q[3] >= 0 else ''
            put(head, '%.2f' % t, (x + 1, 13), .38, (160, 160, 160)); put(head, w[:9], (x + 38, 13), .40); put(head, p or '-', (x + 1, 30), .46, (80, 220, 255) if p else (120, 120, 120))
        for c, f in F.items():
            r = np.full((size[1] + 2, head.shape[1], 3), GREY, np.uint8); put(r, c, (6, size[1] // 2 + 6), .62, (255, 255, 255), 2); x0, y0, w0, h0 = crop
            for j, i in enumerate(at[k:k + cols]): x_ = 26 + j * (size[0] + 2); r[:size[1], x_:x_ + size[0]] = cv2.resize(f[i][y0:y0 + h0, x0:x0 + w0], size, interpolation=cv2.INTER_AREA)
            rows.append(r)
        bands.append(np.concatenate(rows + [np.zeros((10, head.shape[1], 3), np.uint8)]))
    for k in range(0, len(bands), 3): cv2.imwrite(f'{out}/mouths_{k // 3 + 1}.jpg', np.concatenate(bands[k:k + 3]), [1, 90])
def sideways(F, d, wav, out, z=6, half=1700):
    n = min(len(f) for f in F.values()); rows = []; big = lambda q, h: cv2.resize(q.astype(np.uint8), (n * z, h), interpolation=cv2.INTER_CUBIC); x, y = middle(F, n)
    for c, f in F.items(): A = np.stack([q[y - 52:y + 60, x - 3:x + 4].mean(1) for q in f[:n]], 1); r = big(A, 176); [(cv2.rectangle(r, (i, 0), (i + 24, 24), GREY, -1), put(r, c, (i + 5, 19), .62, (255, 255, 255), 2)) for i in range(0, n * z, half)]; rows += [r, np.full((5, n * z, 3), 24, np.uint8)]
    w = wave.open(wav); s = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float).reshape(-1, w.getnchannels())[:, 0]; r = w.getframerate(); lead = d['lead']; bar = np.full((84, n * z, 3), 24, np.uint8); top = np.abs(s).max()
    for i in range(n * z):
        a = (i / z / 60 - lead) * r; q = s[max(0, int(a)):max(0, int(a + r / 60 / z)) + 1] if a >= 0 else s[:0]
        if len(q): h = int(38 * np.abs(q).max() / top); cv2.line(bar, (i, 42 - h), (i, 42 + h), (190, 190, 190), 1)
    txt = np.full((60, n * z, 3), 24, np.uint8); W = words_of(d['text']); last = None
    for q in d['true']:
        i = int((q[1] + lead) * 60 * z); p = PLAIN.get(q[0], q[0].lower())
        if not p: continue
        cv2.line(txt, (i, 0), (i, 24), (90, 90, 90), 1); put(txt, p, (i + 2, 19), .52, (80, 220, 255)); k = d['snd'][q[3]]['w'] if q[3] is not None and q[3] >= 0 else None
        if k is not None and k != last: cv2.line(txt, (i, 0), (i, 59), (200, 200, 200), 1); put(txt, W[k], (i + 4, 49), .70, (255, 255, 255), 2); last = k
    for sec in np.arange(0, n / 60, .5): put(bar, '%.1f' % (sec - lead), (int(sec * 60 * z) + 2, 80), .40, (140, 140, 140))
    im = np.concatenate(rows + [bar, txt])
    for k, i in enumerate(range(0, im.shape[1], half)): c = im[:, i:i + half]; cv2.imwrite(f'{out}/over_time_{k + 1}.jpg', np.pad(c, ((0, 0), (0, half - c.shape[1]), (0, 0))), [1, 90])
def main(films, say, wavs, out, seed, ways, lines=None, every=4):
    rng = random.Random(int(seed)); os.makedirs(out, exist_ok=True); key = {}; L = json.load(open(os.environ['LINES'] + '/lines.json')); order = [k for k in (os.path.basename(f)[:-5] for f in sorted(glob.glob(say + '/*.json'))) if not lines or k in lines]; rng.shuffle(order)
    for n, k in enumerate(order, 1):
        d = json.load(open(f'{say}/{k}.json')); d['snd'] = L[k]['snd']; ws = list(ways); rng.shuffle(ws); o = f'{out}/line{n}'; os.makedirs(o, exist_ok=True); F = {}; key[f'line{n}'] = dict(line=k, kind=d['kind'], ways={chr(65 + i): w for i, w in enumerate(ws)}); open(o + '/what_he_says.txt', 'w').write(d['text'] + '\n')
        for i, w in enumerate(ws): c = chr(65 + i); subprocess.run(['cp', f'{films}/{k}_{w}.mp4', f'{o}/{c}.mp4'], check=True); F[c] = list(still(f'{o}/{c}.mp4'))
        mouths(F, d, o, every); sideways(F, d, f'{wavs}/{k}.wav', o); wide(f'{o}/A.mp4', d, o, 'A')
    json.dump(key, open(out.rstrip('/') + '.key.json', 'w'), indent=1); print(len(key), 'lines boxed')
if __name__ == '__main__': a = sys.argv; s = lambda i: a[i].split(',') if len(a) > i and a[i] != '-' else None; main(*a[1:6], s(6), s(7), int(a[8]) if len(a) > 8 else 4)
