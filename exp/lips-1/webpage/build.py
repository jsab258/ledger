"""The page's films and data: every line's ways mixed anew under letters, file names that say nothing, films small enough for a page.
usage: build.py films_dir say_dir page_out_dir seed points.json [crf: 23]      points.json: {"points": [{"way", "prepared", "live"}], "judges": "...", "headnote": "...", "heads": [{"film", "text"}]}"""
import sys, os, json, random, shutil, subprocess
ORDER = ['threat', 'morning', 'joke', 'rather', 'letter', 'darren']; WAYS = ['loudness', 'sound', 'words', 'films', 'together']
NAMES = dict(loudness='Loudness only', sound='Out of the sound', words='Out of the words and their times', films='Learned from films', together='Films and words together')
def small(src, dst, crf, w=660, h=840): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-vf', f'scale={w}:{h}:flags=lanczos', '-c:v', 'libx264', '-preset', 'slow', '-crf', str(crf), '-pix_fmt', 'yuv420p', '-g', '30', '-movflags', '+faststart', '-c:a', 'aac', '-b:a', '112k', dst], check=True)
def main(films, say, out, seed, points, crf=23):
    rng = random.Random(int(seed)); here = os.path.dirname(os.path.abspath(__file__)); os.makedirs(out + '/films', exist_ok=True); lines = []; total = 0; P = json.load(open(points))
    for k in ORDER:
        d = json.load(open(f'{say}/{k}.json')); ws = WAYS[:]; rng.shuffle(ws); code = ''.join(rng.choice('bcdfghjkmnpqrstvwxz') for _ in range(4)); lines.append(dict(id=k, code=code, text=d['text'], kind=d['kind'], ways=ws))
        for i, w in enumerate(ws): f = f'{out}/films/{code}{"abcde"[i]}.mp4'; small(f'{films}/{k}_{w}.mp4', f, crf); total += os.path.getsize(f)
    heads = []
    for i, h in enumerate(P.get('heads', [])): f = f'films/other{i + 1}.mp4'; small(h['film'], f'{out}/{f}', crf, 440, 560); total += os.path.getsize(f'{out}/{f}'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '1.0', '-i', f'{out}/{f}', '-frames:v', '1', '-q:v', '4', f'{out}/{f[:-4]}.jpg'], check=True); heads.append(dict(src=f, poster=f[:-4] + '.jpg', text=h['text']))
    data = dict(best=P.get('best', 'together'), names=NAMES, lines=lines, points=P['points'], judges=P['judges'], headnote=P.get('headnote', ''), heads=heads); open(out + '/data.js', 'w').write('window.DATA = ' + json.dumps(data, indent=1) + ';\n'); shutil.copy(here + '/index.html', out + '/index.html'); print(f'{total / 1e6:.1f} MB,', max((os.path.getsize(f'{out}/films/{f}'), f) for f in os.listdir(out + '/films')))
if __name__ == '__main__': a = sys.argv; main(*a[1:6], *(a[6:7]))
