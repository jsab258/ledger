"""Hears when each known sound is spoken. One small model per voice, taught on other lines of that voice (never on a line it is tested on); the same model serves
the prepared lines (whole sound, looks both ways) and the live ones (pieces of 80 ms, never looks past what has arrived).
usage: listen.py teach guess.json wavdir model.npz | listen.py prepared model.npz wav "text" """
import json, sys, os, wave, numpy as np
import words
SR, HOP, WIN, NF = 16000, 80, 400, 512          # 5 ms steps, 25 ms windows
CTX = (-8, -4, -2, 0, 2, 4)                       # what is heard of the neighbours: 40 ms back, 20 ms on
AHEAD = max(CTX) * HOP + WIN // 2                 # samples needed beyond the middle of a step: 520 = 32.5 ms
def mel(n=26, lo=80, hi=7600):
    f = lambda m: 700 * (np.exp(m / 1127) - 1); g = lambda f_: 1127 * np.log(1 + f_ / 700); e = f(np.linspace(g(lo), g(hi), n + 2)); b = np.arange(NF // 2 + 1) * SR / NF; return np.maximum(0, np.minimum((b[None] - e[:-2, None]) / (e[1:-1] - e[:-2])[:, None], (e[2:, None] - b[None]) / (e[2:] - e[1:-1])[:, None]))
MEL = mel(); DCT = np.cos(np.pi / 26 * np.outer(np.arange(13), np.arange(26) + .5)) * np.sqrt(2 / 26); DCT[0] /= np.sqrt(2); HAM = np.hamming(WIN)
def cep(x):
    """x: float samples, -1..1 -> (steps, 13); the step k is centred on sample k * HOP"""
    y = np.concatenate([np.zeros(WIN // 2), x, np.zeros(WIN // 2)]); n = len(x) // HOP + 1; y = np.append(y[:1], y[1:] - .97 * y[:-1]); fr = np.stack([y[k * HOP:k * HOP + WIN] for k in range(n)]) * HAM; P = np.abs(np.fft.rfft(fr, NF)) ** 2; return np.log(P @ MEL.T + 1e-7) @ DCT.T
def level(x):
    """how loud the voice is in this file: the mean of the loudest fifth, in natural-log units; the live way uses the voice's usual level instead"""
    n = len(x) // HOP; e = np.log((x[:n * HOP].reshape(n, HOP) ** 2).mean(1) + 1e-9); return np.sort(e)[-n // 5:].mean()
def feats(C, mu):
    C = C - mu; n = len(C); return np.concatenate([C[np.clip(np.arange(n) + c, 0, n - 1)] for c in CTX], 1)
STAND = {'CH': 'SH', 'JH': 'SH', 'ZH': 'SH', 'OY': 'AO', 'TH': 'F', 'NG': 'N', 'DH': 'D', 'UH': 'AH', 'AA': 'AO', 'AW': 'AE', 'Y': 'IY', 'G': 'K', 'B': 'D', 'P': 'T', 'V': 'F', 'HH': 'S', 'ER': 'AH', 'EY': 'EH', 'IY': 'IH', 'OW': 'AO', 'UW': 'IH', 'W': 'L', 'R': 'AH', 'L': 'AH', 'Z': 'S', 'SH': 'S', 'AE': 'EH', 'AY': 'AE', 'EH': 'AH', 'IH': 'AH', 'AO': 'AH', 'K': 'T', 'D': 'T', 'M': 'N', 'F': 'S'}
# how long each sound usually lasts in quick speech, seconds: for guessing ahead in live speech; replaced by the voice's own means in teaching
class Model:
    def __init__(s, d=None):
        if d is not None: s.mu, s.A, s.M, s.names, s.dur, s.lev = d['mu'], d['A'], d['M'], [str(n) for n in d['names']], dict(zip([str(n) for n in d['names']], d['dur'])), float(d['lev']); s.ix = {n: i for i, n in enumerate(s.names)}
    def save(s, f): np.savez(f, mu=s.mu, A=s.A, M=s.M, names=np.array(s.names), dur=np.array([s.dur[n] for n in s.names]), lev=s.lev)
    def score(s, F, seq):
        """log-likelihood of every step under the three thirds of every sound in seq -> (steps, 3 * len(seq))"""
        Z = F @ s.A; ids = np.array([s.ix[p] for p in seq]); M = s.M[ids].reshape(-1, Z.shape[1]); return -.5 * ((Z ** 2).sum(1)[:, None] + (M ** 2).sum(1)[None] - 2 * Z @ M.T)
# shortest and longest a sound may last, in steps of 5 ms; what may be left out altogether in quick speech, and at what price
SHORT = {**dict.fromkeys('AY AW OY EY OW'.split(), 14), **dict.fromkeys('AA AE AO IY UW ER'.split(), 9), **dict.fromkeys('EH IH UH AH'.split(), 5), **dict.fromkeys('S SH CH JH F TH ZH M'.split(), 8), **dict.fromkeys('Z V N NG L R W Y K G P B'.split(), 6), **dict.fromkeys('T D DH HH'.split(), 4), 'SIL': 4}
DROP = {'T': 7., 'D': 7., 'HH': 6., 'AH': 14., 'DH': 14.}; LONG = 90; EAR = .30; SPREAD = .50; LONGWORD = 2.0
def chain(snd):
    """the sounds in a row, with a silence that may be skipped before every word -> names, index of sound (or None), price of skipping it (None: may not)"""
    seq, who, opt = ['SIL'], [None], [0.]
    for i, p in enumerate(snd):
        if i and p['w'] != snd[i - 1]['w']: seq.append('SIL'); who.append(None); opt.append(4. if snd[i - 1]['end'] else 0.)
        seq.append(p['p']); who.append(i); opt.append(DROP.get(p['p']) if not (i and snd[i - 1]['w'] == p['w'] and i + 1 < len(snd) and snd[i + 1]['w'] != p['w'] and p['p'] == 'AH') else None)
    seq.append('SIL'); who.append(None); opt.append(0.); return seq, who, opt
def lasts(p, dur, n):
    """how likely it is that sound p lasts n steps"""
    m = max(dur.get(p, .08) * SR / HOP, SHORT.get(p, 5) + 2); z = np.log(n / m) / SPREAD; return -.5 * LONGWORD * z * z
def viterbi(S, seq, opt, dur):
    """whole sounds, not single steps, are laid: each has its first, middle and last third and a length that suits it. S (steps, 3 per sound) -> for every step the index 3 * sound + third"""
    n, k = len(S), len(seq); C = np.concatenate([np.zeros((1, S.shape[1])), np.cumsum(S * EAR, 0)]); D = np.full((k + 1, n + 1), -1e12); D[0, 0] = 0; BK = np.zeros((k + 1, n + 1), np.int32); t = np.arange(n + 1); IN = D[0].copy(); FR = np.zeros((k + 1, n + 1), np.int32)
    for j in range(k):
        p = seq[j]; c1, c2, c3 = C[:, 3 * j], C[:, 3 * j + 1], C[:, 3 * j + 2]; best = np.full(n + 1, -1e12); bk = np.zeros(n + 1, np.int32)
        if p == 'SIL':                              # silence may last as long as it likes
            c = (c1 + c2 + c3) / 3; r = IN - c; i = np.maximum.accumulate(r); a = np.where(r == i, t, 0); a = np.maximum.accumulate(a); m = t - a; best = np.where(m >= 4, i + c - 1.0, -1e12); bk = m.astype(np.int32)
        else:
            for m in range(SHORT.get(p, 5), LONG):
                if m > n: break
                s = t[:n + 1 - m]; a = s + round(m / 3); b = s + round(2 * m / 3); e = s + m; v = IN[s] + c1[a] - c1[s] + c2[b] - c2[a] + c3[e] - c3[b] + lasts(p, dur, m); w = v > best[e]; best[e] = np.where(w, v, best[e]); bk[e] = np.where(w, m, bk[e])
        D[j + 1], BK[j + 1] = best, bk; FR[j + 1] = 0
        if opt[j] is not None: sk = IN - opt[j]; w = sk > best; IN = np.where(w, sk, best); FR[j + 1] = w
        else: IN = best
    path = np.zeros(n, int); e = n; j = k
    while j > 0:
        if FR[j][e]: j -= 1; continue
        m = BK[j][e]; s = e - m; q = np.minimum(2, 3 * np.arange(m) // max(m, 1)); path[s:e] = 3 * (j - 1) + q; e = s; j -= 1
    return path
def read(f, cut=None):
    w = wave.open(f); assert w.getframerate() == SR; x = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768.
    return x[int(cut[0] * SR):int(cut[1] * SR)] if cut else x
def lay(model, x, text):
    """prepared: -> [[sound, start, end, index into sounds(text)], ...] in seconds"""
    snd, ws = words.sounds(text); seq, who, opt = chain(snd); C = cep(x); C[:, 0] += (model.lev - level(x)) * DCT[0].sum(); path = viterbi(model.score(feats(C, model.mu), seq), seq, opt, model.dur); out = []
    for t, s in enumerate(path):
        j = s // 3
        if out and out[-1][4] == j: out[-1][2] = (t + .5) * HOP / SR
        else: out.append([seq[j], max(0, (t - .5) * HOP / SR), (t + .5) * HOP / SR, who[j], j])
    return [o[:4] for o in out], snd, ws
def teach(guess, wavs, rounds=8, log=print):
    L = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'lines.json')))['practice']; G = json.load(open(guess)); data = []
    for n, l in L.items():
        if not G.get(n): continue
        x = read(os.path.join(wavs, os.path.splitext(l['file'])[0] + '.wav'), l.get('cut')); snd, _ = words.sounds(l['text']); data.append((n, x, cep(x), level(x), snd, G[n]))
    lev = float(np.mean([d[3] for d in data])); data = [(n, x, C + np.eye(13)[0] * (lev - v) * DCT[0].sum(), snd, g) for n, x, C, v, snd, g in data]; model = Model(); model.lev = lev; labels = []
    for n, x, C, snd, g in data:                    # start: the guess, each sound cut in three
        y = np.full(len(C), -1); names = ['SIL'] * len(C); th = np.zeros(len(C), int)
        for p, a, b, k in g:
            i = np.arange(max(0, round(a * SR / HOP)), min(len(C), round(b * SR / HOP)))
            for q, t in enumerate(i): names[t] = p; th[t] = min(2, 3 * q // max(len(i), 1))
        labels.append((names, th))
    for it in range(rounds):
        mu = np.concatenate([C for _, _, C, _, _ in data]).mean(0); F = np.concatenate([feats(C, mu) for _, _, C, _, _ in data]); nm = np.array(sum([l[0] for l in labels], [])); th = np.concatenate([l[1] for l in labels]); used = sorted(set(nm)); cls = {}
        for p in used:
            for a in range(3):
                i = (nm == p) & (th == a)
                if i.sum() >= 6: cls[(p, a)] = F[i]
        glob = F.mean(0); Sw = sum(((f - f.mean(0)).T @ (f - f.mean(0))) for f in cls.values()) / len(F); Sw += np.eye(len(Sw)) * np.trace(Sw) / len(Sw) * .02; Sb = sum(len(f) * np.outer(f.mean(0) - glob, f.mean(0) - glob) for f in cls.values()) / len(F)
        ch = np.linalg.cholesky(np.linalg.inv(Sw)); w, V = np.linalg.eigh(ch.T @ Sb @ ch); A = ch @ V[:, ::-1][:, :32]; model.mu, model.A = mu, A; model.names = sorted(set(used) | set(STAND) | {'SIL'}); model.ix = {n: i for i, n in enumerate(model.names)}; M = np.zeros((len(model.names), 3, 32)); have = {}
        for p in model.names:
            for a in range(3):
                q = p
                while (q, a) not in cls and q in STAND: q = STAND[q]
                f = cls.get((q, a)); f = f if f is not None else cls[('AH', a)]; m = (f @ A); k = 12.; c = np.concatenate([cls[(q, b)] @ A for b in range(3) if (q, b) in cls] or [m]).mean(0); M[model.ix[p], a] = (m.sum(0) + k * c) / (len(m) + k)
        model.M = M; model.dur = {**{p: SHORT.get(p, 5) * 1.6 * HOP / SR for p in model.names}, **{p: v for p, v in getattr(model, 'dur', {}).items()}}; labels2 = []; moved = []; durs = {}
        for (n, x, C, snd, g), old in zip(data, labels):
            seq, who, opt = chain(snd); path = viterbi(model.score(feats(C, mu), seq), seq, opt, model.dur); names = [seq[s // 3] for s in path]; labels2.append((names, path % 3)); moved.append(np.mean([a != b for a, b in zip(names, old[0])])); st = np.flatnonzero(np.diff(np.append(-1, path // 3))); en = np.append(st[1:], len(path))
            for a, b in zip(st, en): durs.setdefault(names[a], []).append((b - a) * HOP / SR)
        labels = labels2; model.dur.update({p: float(np.median(v)) for p, v in durs.items() if len(v) > 1}); log('round', it, 'steps that changed their sound: %.3f' % np.mean(moved))
    return model
if __name__ == '__main__':
    if sys.argv[1] == 'teach': m = teach(sys.argv[2], sys.argv[3]); m.save(sys.argv[4]); print({k: round(v, 3) for k, v in m.dur.items()})
    else: a, s, w = lay(Model(np.load(sys.argv[2])), read(sys.argv[3]), sys.argv[4]); print(' '.join('%s %.3f' % (p, e) for p, _, e, _ in a))
