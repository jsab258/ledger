"""A box for judges who are told nothing: for every line the films of all ways under letters mixed anew, and sheets of their pictures in order with the time, the word and the sound of that moment.
usage: kit.py films_dir say_dir wav_dir out_dir seed [ways] [lines] [every: 2]      the key goes to out_dir + '.key.json', outside the box"""
import sys, os, json, glob, subprocess, random, numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from slit import words_of, main as slit
PLAIN = dict(AA='ah', AE='a', AH='uh', AO='aw', AW='ow', AY='eye', EH='e', ER='er', EY='ay', IH='i', IY='ee', OW='oh', OY='oy', UH='oo', UW='oo', CH='ch', SH='sh', ZH='zh', JH='j', TH='th', DH='th', NG='ng', HH='h', SIL='')
def sheet(film, d, out, name, every=2, cols=12, crop=(80, 262, 280, 246), size=(150, 132)):
    c = cv2.VideoCapture(film); T = []; i = 0; lead = d['lead']; words = words_of(d['text']); snd = d['snd']
    while True:
        ok, im = c.read()
        if not ok: break
        if i % every == 0:
            x, y, w, h = [int(v * im.shape[1] / 440) for v in crop]; q = cv2.resize(im[y:y + h, x:x + w], size, interpolation=cv2.INTER_AREA); t = i / 60 - lead; p = wd = ''
            for s in d['true']:
                if s[1] <= t < s[2]: p = PLAIN.get(s[0], s[0].lower()); wd = words[snd[s[3]]['w']] if s[3] is not None and s[3] >= 0 else ''
            q = cv2.copyMakeBorder(q, 30, 0, 0, 2, cv2.BORDER_CONSTANT, value=(24, 24, 24)); cv2.putText(q, '%.2f' % t, (3, 12), 0, .40, (170, 170, 170), 1, cv2.LINE_AA); cv2.putText(q, wd[:11], (42, 12), 0, .42, (255, 255, 255), 1, cv2.LINE_AA); cv2.putText(q, p if p else '(silence)', (3, 26), 0, .46 if p else .36, (80, 220, 255) if p else (130, 130, 130), 1, cv2.LINE_AA); T.append(q)
        i += 1
    n = cols * 9; files = []
    for k in range(0, len(T), n):
        P = T[k:k + n]; P += [np.zeros_like(T[0])] * ((-len(P)) % cols); f = f'{out}/{name}_pictures_{k // n + 1}.jpg'; cv2.imwrite(f, np.concatenate([np.concatenate(P[j:j + cols], 1) for j in range(0, len(P), cols)]), [1, 90]); files.append(f)
    return files
def wide(film, d, out, name, every=9, cols=8):
    c = cv2.VideoCapture(film); T = []; i = 0
    while True:
        ok, im = c.read()
        if not ok: break
        if i % every == 0: q = cv2.resize(im, (220, 280), interpolation=cv2.INTER_AREA); cv2.putText(q, '%.2f' % (i / 60 - d['lead']), (4, 16), 0, .46, (255, 255, 255), 1, cv2.LINE_AA); T.append(q)
        i += 1
    T += [np.zeros_like(T[0])] * ((-len(T)) % cols); cv2.imwrite(f'{out}/{name}_whole_face.jpg', np.concatenate([np.concatenate(T[j:j + cols], 1) for j in range(0, len(T), cols)]), [1, 88])
def main(films, say, wavs, out, seed, ways=None, lines=None, every=2):
    rng = random.Random(int(seed)); os.makedirs(out, exist_ok=True); key = {}; L = json.load(open(os.path.join(HERE_LINES, 'lines.json'))) if (HERE_LINES := os.environ.get('LINES')) else {}
    order = [os.path.basename(f)[:-5] for f in sorted(glob.glob(os.path.join(say, '*.json')))]; order = [k for k in order if not lines or k in lines]; rng.shuffle(order)
    for n, k in enumerate(order, 1):
        d = json.load(open(f'{say}/{k}.json')); d['snd'] = L[k]['snd'] if k in L else []; ws = [w for w in (ways or d['ways']) if os.path.exists(f'{films}/{k}_{w}.mp4')]; rng.shuffle(ws); o = f'{out}/line{n}'; os.makedirs(o, exist_ok=True); key[f'line{n}'] = dict(line=k, kind=d['kind'], ways={chr(65 + i): w for i, w in enumerate(ws)}); open(o + '/what_he_says.txt', 'w').write(d['text'] + '\n')
        for i, w in enumerate(ws): c = chr(65 + i); subprocess.run(['cp', f'{films}/{k}_{w}.mp4', f'{o}/{c}.mp4'], check=True); sheet(f'{films}/{k}_{w}.mp4', d, o, c, every); slit(f'{films}/{k}_{w}.mp4', f'{say}/{k}.json', f'{wavs}/{k}.wav', f'{o}/{c}_sideways.jpg', words=d['snd'])
        wide(f'{films}/{k}_{ws[0]}.mp4', d, o, 'all')
    json.dump(key, open(out.rstrip('/') + '.key.json', 'w'), indent=1); print(json.dumps(key))
if __name__ == '__main__': a = sys.argv; s = lambda i: a[i].split(',') if len(a) > i and a[i] != '-' else None; main(*a[1:6], s(6), s(7), int(a[8]) if len(a) > 8 else 2)
