"""A first guess of when each sound falls: pocketsphinx (BSD) lays the known words over the whole sound. Only used to start the teaching of listen.py. usage: first_guess.py out.json wavdir"""
import json, sys, os, tempfile, re, wave, numpy as np, words, pocketsphinx
from pocketsphinx import Decoder
HERE = os.path.dirname(os.path.abspath(__file__))
def lay(pcm, text):
    snd, ws = words.sounds(text); names = []; d = os.path.join(tempfile.mkdtemp(), 'd.dict')
    with open(d, 'w') as f:
        for i, w in enumerate(ws): n = 'w%d%s' % (i, re.sub('[^a-z]', '', w.lower())); names.append(n); f.write(n + ' ' + ' '.join(s['p'] for s in snd if s['w'] == i) + '\n')
    m = pocketsphinx.get_model_path(); dec = Decoder(hmm=os.path.join(m, 'en-us/en-us'), dict=d, lm=None, loglevel='FATAL', beam=1e-90, wbeam=1e-70, pbeam=1e-90, dither=False)
    dec.set_align_text(' '.join(names)); dec.start_utt(); dec.process_raw(pcm.tobytes(), full_utt=True); dec.end_utt()
    if dec.hyp() is None: return None
    dec.set_alignment(); dec.start_utt(); dec.process_raw(pcm.tobytes(), full_utt=True); dec.end_utt(); out = []; k = 0
    for w in dec.get_alignment():
        for p in w:
            if p.name == 'SIL' or w.name.startswith('<'): out.append(['SIL', p.start * .01, (p.start + p.duration) * .01, None]); continue
            assert snd[k]['p'] == p.name, (snd[k], p.name); out.append([p.name, p.start * .01, (p.start + p.duration) * .01, k]); k += 1
    return out if k == len(snd) else None
if __name__ == '__main__':
    out, wavs = sys.argv[1], sys.argv[2]; L = json.load(open(os.path.join(HERE, 'lines.json'))); res = {}
    for grp in ('practice',):
        for n, l in L[grp].items():
            f = os.path.join(wavs, os.path.splitext(l['file'])[0] + '.wav'); w = wave.open(f); x = np.frombuffer(w.readframes(w.getnframes()), np.int16)
            if 'cut' in l: x = x[int(l['cut'][0] * 16000):int(l['cut'][1] * 16000)]
            
            try: a = lay(x, l['text'])
            except RuntimeError: a = None
            res[n] = a; print(n, 'failed' if a is None else ' '.join('%s %.2f' % (p, e) for p, s, e, k in a))
    json.dump(res, open(out, 'w'))
