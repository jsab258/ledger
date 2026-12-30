# speak.py - makes the watchman's voice: Flite reads the line (voice "awb", Carnegie Mellon, free for any use), then its
# pitch, pace and colour are bent: an older, bigger man who mutters, asks, searches, shouts or pants.
#   node play/voice/lines.mjs > lines.json
#   python speak.py lines.json OUTDIR            needs: flite, ffmpeg, numpy, scipy, praat-parselmouth (tools only, nothing of them is in the game)
# writes OUTDIR/voice.mp3 (all lines one after the other, each a whole little mp3) and OUTDIR/voice.json (text -> [first byte, bytes, seconds])
import json, os, re, subprocess, sys, tempfile, zlib
import numpy as np, parselmouth; from parselmouth.praat import call
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SR = 16000
#        pitch Hz, how much it swings, slower, size (a bigger man < 1), lift of the highs dB, breath, last word up or down (half tones), first stress up, push
MOOD = {
    'calm':  dict(f=96,  swing=1.15, slow=1.02, size=0.965, lift=0.0, breath=0, end=-2.5, up=0.0, drive=1.0),
    'ask':   dict(f=114, swing=1.45, slow=1.00, size=0.97, lift=1.5, breath=0, end=+3.5, up=1.0, drive=1.1),
    'hunt':  dict(f=110, swing=1.45, slow=0.98, size=0.97, lift=1.5, breath=0, end=-1.5, up=1.5, drive=1.2),
    'shout': dict(f=162, swing=1.60, slow=1.05, size=1.00, lift=6.0, breath=0, end=-4.0, up=3.0, drive=2.0),
    'grip':  dict(f=122, swing=1.30, slow=1.00, size=0.97, lift=3.0, breath=0, end=-3.0, up=1.0, drive=1.6),
    'puff':  dict(f=118, swing=0.90, slow=1.12, size=0.97, lift=1.0, breath=0.6, end=-3.0, up=0.0, drive=1.1),
}
# how the reading machine must spell what he says
SAY = [(r'\bOi\b', 'oy'), (r'\bEh\?', 'ay?'), (r'\bHm\b\.?', 'hmm'), (r'\bMe chest\b', 'mee chest'), (r'’', "'"), (r'\bAh\b', 'aah'), (r'\bGive us\b', 'givvus'), (r'\bGotcha\b', 'gotcha'), (r'\bdaft\b', 'dahft')]

def flite(text, tmp, m=None):
    """the line read plainly; a bigger man (size < 1) is the same reading, quicker and higher, played slower"""
    t = text; m = m or dict(f=119, slow=1, size=1)
    for a, b in SAY: t = re.sub(a, b, t)
    p = os.path.join(tmp, 'a.wav'); subprocess.run(['flite', '-voice', 'awb', '--setf', f"f0_shift={m['f'] / 119 / m['size']:.3f}", '--setf', f"duration_stretch={m['slow'] * m['size']:.3f}", '-t', t, '-o', p], check=True, stdout=subprocess.DEVNULL); sr, x = wavfile.read(p); assert sr == SR
    x = x.astype(np.float64) / 32768; k = m['size']
    return x if k == 1 else np.interp(np.arange(0, len(x) - 1, k), np.arange(len(x)), x)

def bend(x, m, text, seed):
    """pitch and pace drawn anew by cutting the voice at its own pulses and laying the pieces wider or closer"""
    R = np.random.default_rng(seed); snd = parselmouth.Sound(x, SR); man = call(snd, 'To Manipulation', 0.01, 60, 320); tier = call(man, 'Extract pitch tier'); n = call(tier, 'Get number of points'); T = len(x) / SR
    if n < 4: return x
    P = np.array([(call(tier, 'Get time from index', i + 1), call(tier, 'Get value at index', i + 1)) for i in range(n)]); med = np.median(np.log(P[:, 1])); st = 12 / np.log(2) * (np.log(P[:, 1]) - med); st = np.clip(st, -7, 7); u = P[:, 0] / T; ask = text.strip().endswith('?'); end = m['end'] if m['end'] > 0 else 2.5
    st = st * m['swing'] + m['up'] * np.exp(-((u - 0.22) / 0.2) ** 2) + (end if ask else -abs(m['end'])) * np.clip((u - 0.7) / 0.3, 0, 1) ** 1.4 - 1.2 * u + R.normal(0, 0.12, n) + np.interp(P[:, 0], np.arange(0, T + 0.12, 0.06), R.normal(0, 0.35, len(np.arange(0, T + 0.12, 0.06))))
    call(tier, 'Remove points between', 0, T + 1)
    for t, v in zip(P[:, 0], st): call(tier, 'Add point', float(t), float(np.clip(m['f'] * 2 ** (v / 12), 62, 330)))
    call([tier, man], 'Replace pitch tier')
    if m['up'] >= 3:                                                         # who shouts holds the loud parts longer
        d = call(man, 'Extract duration tier'); e = np.sqrt(np.convolve(x * x, np.ones(480) / 480, 'same')); e /= e.max() + 1e-9
        for t in np.arange(0.03, T, 0.05): call(d, 'Add point', float(t), float(1 + 0.35 * e[int(t * SR)]))
        call([d, man], 'Replace duration tier')
    y = call(man, 'Get resynthesis (overlap-add)').values[0]
    if m['lift']: S = np.fft.rfft(y); H = np.fft.rfftfreq(len(y), 1 / SR); y = np.fft.irfft(S * 10 ** (m['lift'] * np.clip((H - 700) / 1500, 0, 1) / 20), len(y))
    if m['breath'] > 0.3:                                                     # out of breath: air with the voice, and air between the words
        e = np.sqrt(np.convolve(y * y, np.ones(320) / 320, 'same')); air = sosfilt(butter(2, [700, 4200], 'band', fs=SR, output='sos'), R.normal(0, 1, len(y))); y = y * 0.75 + air * (e * 0.5 + 0.02 * np.clip(np.sin(np.arange(len(y)) / SR * 2 * np.pi * 1.5), 0, 1))
    return y

def finish(y, m):
    y = sosfilt(butter(2, [95, 7200], 'band', fs=SR, output='sos'), y); y = y / (np.percentile(np.abs(y), 99.5) + 1e-9); env = np.sqrt(np.convolve(y * y, np.ones(400) / 400, 'same')); y = y / (0.35 + env) * 0.8                                 # evens it out, as a shout does
    y = np.tanh(y * m['drive']) / np.tanh(m['drive']); a = np.where(np.abs(y) > 0.03)[0]; y = y[max(0, a[0] - 160):a[-1] + 900] if len(a) else y; f = min(len(y) // 4, 400); y[:80] *= np.linspace(0, 1, 80); y[-f:] *= np.linspace(1, 0, f); return y * 0.8 / (np.abs(y).max() + 1e-9)

if __name__ == '__main__':
    L = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out, exist_ok=True); only = sys.argv[3] if len(sys.argv) > 3 else None; idx = {}; blob = b''
    with tempfile.TemporaryDirectory() as tmp:
        for i, l in enumerate(L):
            if only and l['mood'] != only: continue
            m = MOOD[l['mood']]; y = finish(bend(flite(l['text'], tmp, m), m, l['text'], zlib.crc32(l['text'].encode())), m); p = os.path.join(tmp, 'b.wav'); wavfile.write(p, SR, (y * 32767).astype(np.int16)); q = os.path.join(tmp, 'b.mp3'); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', p, '-ac', '1', '-ar', '16000', '-b:a', '32k', '-write_xing', '0', '-id3v2_version', '0', '-map_metadata', '-1', q], check=True)
            b = open(q, 'rb').read(); idx[l['text']] = [len(blob), len(b), round(len(y) / SR, 2)]; blob += b
    open(os.path.join(out, 'voice.mp3'), 'wb').write(blob); json.dump(idx, open(os.path.join(out, 'voice.json'), 'w'), ensure_ascii=False, separators=(',', ':')); print(len(idx), 'lines', len(blob) // 1024, 'KB', round(sum(v[2] for v in idx.values())), 's')
