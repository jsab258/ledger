# shout.py - makes every voice of the guns yard. The free speech model Kokoro-82M (Apache 2.0) reads a line calmly; then its pitch, pace and
# colour are bent by our own rules into what a man does with his voice across a yard: higher, wider, brighter, the loud vowels held.
#   node play/voice/gunlines.mjs > lines.json
#   python shout.py MODELDIR lines.json OUTDIR [only-this-who]      ADD=guns/sound: keeps the voices that stand there and reads only the new sentences
#        needs: kokoro-onnx, praat-parselmouth, numpy, scipy, ffmpeg (tools only, nothing of them is in the game)
# writes OUTDIR/voice.mp3 (all lines one after the other) and OUTDIR/voice.json (id -> [first byte, bytes, seconds])
import json, os, re, subprocess, sys, tempfile, zlib
import numpy as np, parselmouth; from parselmouth.praat import call
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from kokoro_onnx import Kokoro
SR = 24000
# who: voices mixed, pitch when he talks and when he shouts, size (bigger man < 1), pace
WHO = { 'terry': ([('bm_george', 1)], 104, 168, 0.96, 1.06), 'col': ([('bm_lewis', 0.7), ('bm_daniel', 0.3)], 138, 226, 1.03, 1.18), 'frank': ([('bm_daniel', 1)], 118, 176, 0.99, 1.08), 'len': ([('bm_fable', 0.6), ('bm_lewis', 0.4)], 132, 214, 1.02, 1.12),
        'constable': ([('bm_george', 0.45), ('bm_fable', 0.55)], 120, 182, 1.0, 1.05), 'officer': ([('bm_george', 0.6), ('bm_daniel', 0.4)], 126, 196, 0.98, 1.10), 'm1': ([('bm_fable', 0.5), ('bm_daniel', 0.5)], 130, 206, 1.0, 1.12), 'w1': ([('bf_emma', 0.6), ('bf_alice', 0.4)], 214, 330, 1.0, 1.12) }
# force: 0 talks, 1 shouts
MOOD = { 'talk': dict(k=0.0, swing=1.1, lift=0.0, drive=1.05, hold=0.0, end=-1.5), 'firm': dict(k=0.45, swing=1.15, lift=4.0, drive=1.6, hold=0.10, end=-2.0), 'shout': dict(k=1.0, swing=1.35, lift=8.0, drive=2.4, hold=0.25, end=-3.0), 'fear': dict(k=1.15, swing=1.55, lift=7.0, drive=2.0, hold=0.15, end=1.0) }
SAY = [(r'’', "'"), (r'\bAh!', 'Aah!'), (r'\bCol\b', 'Coll'), (r'four-one-seven', 'four one seven')]
def bend(x, who, mood, text, seed):
    R = np.random.default_rng(seed); W = WHO[who]; m = MOOD[mood]; snd = parselmouth.Sound(x, SR); lo, hi = (120, 520) if who == 'w1' else (60, 400); f = W[1] * (W[2] / W[1]) ** m['k']
    if W[3] != 1: snd = call(snd, 'Change gender', lo, hi, W[3], 0, 1, 1)
    man = call(snd, 'To Manipulation', 0.01, lo, hi); tier = call(man, 'Extract pitch tier'); n = call(tier, 'Get number of points'); x = snd.values[0]; T = len(x) / SR
    if n < 4: return x
    P = np.array([(call(tier, 'Get time from index', i + 1), call(tier, 'Get value at index', i + 1)) for i in range(n)]); med = np.median(np.log(P[:, 1])); st = np.clip(12 / np.log(2) * (np.log(P[:, 1]) - med), -8, 8); u = P[:, 0] / T; ask = text.strip().endswith('?')
    st = st * m['swing'] + (2.5 * m['k']) * np.exp(-((u - 0.25) / 0.22) ** 2) + (3.0 if ask else m['end']) * np.clip((u - 0.72) / 0.28, 0, 1) ** 1.3 - 0.8 * u + np.interp(P[:, 0], np.arange(0, T + 0.16, 0.08), R.normal(0, 0.3, len(np.arange(0, T + 0.16, 0.08))))
    call(tier, 'Remove points between', 0, T + 1)
    for t, v in zip(P[:, 0], st): call(tier, 'Add point', float(t), float(np.clip(f * 2 ** (v / 12), 65, 620)))
    call([tier, man], 'Replace pitch tier')
    if m['hold']:
        d = call(man, 'Extract duration tier'); e = np.sqrt(np.convolve(x * x, np.ones(720) / 720, 'same')); e /= e.max() + 1e-9
        for t in np.arange(0.03, T, 0.05): call(d, 'Add point', float(t), float(1 + m['hold'] * e[min(len(e) - 1, int(t * SR))]))
        call([d, man], 'Replace duration tier')
    y = call(man, 'Get resynthesis (overlap-add)').values[0]
    if m['lift']: S = np.fft.rfft(y); H = np.fft.rfftfreq(len(y), 1 / SR); y = np.fft.irfft(S * 10 ** ((m['lift'] * np.clip((H - 700) / 1400, 0, 1) - 3 * m['k'] * np.clip((380 - H) / 250, 0, 1)) / 20), len(y))
    if m['k'] > 0.8:                                                              # a throat pushed hard is not clean
        rough = np.interp(np.arange(len(y)), np.arange(0, len(y) + 170, 170), R.normal(0, 1, len(np.arange(0, len(y) + 170, 170)))); y = y * (1 + 0.10 * rough)
    return y
def finish(y, mood):
    m = MOOD[mood]; y = sosfilt(butter(2, [90, 9500], 'band', fs=SR, output='sos'), y); y = y / (np.percentile(np.abs(y), 99.5) + 1e-9); env = np.sqrt(np.convolve(y * y, np.ones(600) / 600, 'same')); y = y / (0.5 - 0.2 * min(1, m['k']) + env) * 0.8; y = np.tanh(y * m['drive']) / np.tanh(m['drive'])
    a = np.where(np.abs(y) > 0.03)[0]; y = y[max(0, a[0] - 240):a[-1] + 1200] if len(a) else y; f = min(len(y) // 4, 700); y[:100] *= np.linspace(0, 1, 100); y[-f:] *= np.linspace(1, 0, f); return y * 0.85 / (np.abs(y).max() + 1e-9)
if __name__ == '__main__':
    d, lines, out = sys.argv[1:4]; only = sys.argv[4] if len(sys.argv) > 4 else None; K = Kokoro(os.path.join(d, 'kokoro-v1.0.onnx'), os.path.join(d, 'voices-v1.0.bin')); L = json.load(open(lines)); os.makedirs(out, exist_ok=True); idx = {}; blob = b''; old = os.environ.get('ADD')
    if old: idx = json.load(open(os.path.join(old, 'voice.json'))); blob = open(os.path.join(old, 'voice.mp3'), 'rb').read(); L = [l for l in L if l['id'] not in idx]; print('new', len(L), flush=True)
    style = {}
    for w in WHO: style[w] = sum(K.get_voice_style(v) * k for v, k in WHO[w][0])
    with tempfile.TemporaryDirectory() as tmp:
        for i, l in enumerate(L):
            if only and l['who'] != only: continue
            t = l['text']
            for a, b in SAY: t = re.sub(a, b, t)
            x, sr = K.create(t, voice=style[l['who']], speed=WHO[l['who']][4], lang='en-gb'); y = finish(bend(np.asarray(x, dtype=np.float64), l['who'], l['mood'], l['text'], zlib.crc32(l['id'].encode())), l['mood']); p = os.path.join(tmp, 'b.wav'); wavfile.write(p, SR, (y * 32767).astype(np.int16))
            if os.environ.get('WAVS'): wavfile.write(os.path.join(out, f"{l['who']}-{i:03d}.wav"), SR, (y * 32767).astype(np.int16))
            q = os.path.join(tmp, 'b.mp3'); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', p, '-ac', '1', '-ar', '24000', '-b:a', '40k', '-write_xing', '0', '-id3v2_version', '0', '-map_metadata', '-1', q], check=True); b = open(q, 'rb').read(); idx[l['id']] = [len(blob), len(b), round(len(y) / SR, 2)]; blob += b
            if i % 40 == 0: print(i, len(L), len(blob), flush=True)
    open(os.path.join(out, 'voice.mp3'), 'wb').write(blob); json.dump(idx, open(os.path.join(out, 'voice.json'), 'w'), ensure_ascii=False, separators=(',', ':')); print('done', len(idx), len(blob))
