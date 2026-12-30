"""Every line, every way -> a film with its sound. The whole picture is drawn once a line; for the other ways only the lower face, and only where their mouth differs.
usage: [SIZE=2] films.py say_dir wav_dir(line.wav) work_dir out_dir [ways] [lines] [base way]          needs HUMAN_OUT, node, ffmpeg"""
import sys, os, json, glob, hashlib, subprocess, numpy as np, cv2
HERE = os.path.dirname(os.path.abspath(__file__)); K = float(os.environ.get('SIZE', 1)); W, H = int(440 * K), int(560 * K); BOX = [int(v * K) for v in (70, 250, 300, 310)]; SOFT = int(16 * K)          # SIZE=2: twice as large
def states(d, way):
    o = []
    for b, w in zip(d['body'], d['ways'][way]):
        q = dict(b['w']); 
        for n, v in w.items(): q[n] = q.get(n, 0) + v
        o.append({**b, 'w': q})
    return o
def runs(a, b, pad=3, tail=14, join=8):
    diff = [max([abs(x['w'].get(n, 0) - y['w'].get(n, 0)) for n in set(x['w']) | set(y['w'])] or [0]) > .004 for x, y in zip(a, b)]; out = []
    for i in np.flatnonzero(diff):
        if out and i <= out[-1][1] + join: out[-1][1] = max(out[-1][1], int(i) + tail)
        else: out.append([max(0, int(i) - pad), int(i) + tail])
    return [[a_, min(b_, len(a))] for a_, b_ in out]
def build():
    """what he is made of now: a film already drawn from the same moves by the same man need not be drawn again"""
    h = hashlib.md5()
    for d in filter(None, (HERE + '/../page/film*', HERE + '/../../human-1/page/*', os.environ.get('HUMAN_OUT', '') + '/*.[bw]*', os.environ.get('PAGE') and os.environ['PAGE'] + '/*')):
        for f in sorted(glob.glob(d)):
            if os.path.isfile(f): h.update(os.path.basename(f).encode()); h.update(open(f, 'rb').read())
    return h.hexdigest()
def mark(job, man): return hashlib.md5((man + json.dumps(job, sort_keys=True)).encode()).hexdigest()
def drawn(job, man):
    f = job['out'] + '/same.txt'; return os.path.exists(f) and open(f).read() == mark(job, man)
def mask():
    m = np.ones((BOX[3], BOX[2]), np.float32); r = np.clip((np.arange(SOFT) + .5) / SOFT, 0, 1); r = r * r * (3 - 2 * r); m[:SOFT] *= r[:, None]; m[:, :SOFT] *= r; m[:, -SOFT:] *= r[::-1]; return m[:, :, None]
def join(full, part, rs, n, wav, lead, out, crf=17, fps=60):
    m = mask(); x, y, w, h = BOX; p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(fps), '-i', '-', '-i', wav, '-filter_complex', f'[1:a]adelay={int(lead * 1000)}|{int(lead * 1000)},apad[a]', '-map', '0:v', '-map', '[a]', '-shortest', '-c:v', 'libx264', '-preset', 'slow', '-crf', str(crf), '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-vf', 'scale=out_color_matrix=bt709', '-c:a', 'aac', '-b:a', '112k', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
    for i in range(n):
        im = cv2.imread(f'{full}/{i:05d}.jpg')
        if part and any(a <= i < b for a, b in rs):
            q = cv2.imread(f'{part}/{i:05d}.jpg').astype(np.float32); im = im.astype(np.float32); im[y:y + h, x:x + w] = im[y:y + h, x:x + w] * (1 - m) + q * m; im = np.clip(im + .5, 0, 255).astype(np.uint8)
        p.stdin.write(im.tobytes())
    p.stdin.close(); p.wait()
def main(say, wavs, work, out, ways=None, lines=None, base=None):
    os.makedirs(work, exist_ok=True); os.makedirs(out, exist_ok=True)
    for f in sorted(glob.glob(os.path.join(say, '*.json'))):
        d = json.load(open(f)); k = d['line']; man = build()
        if lines and k not in lines: continue
        ws = [w for w in (ways or list(d['ways'])) if w in d['ways']]; b0 = base or ws[0]; S = {w: states(d, w) for w in ws}; jobs = []; R = {}
        jobs.append(dict(states=S[b0], out=f'{work}/{k}_{b0}', w=W, h=H))
        for w in ws:
            if w != b0: R[w] = runs(S[b0], S[w]); jobs.append(dict(states=S[w], out=f'{work}/{k}_{w}', w=W, h=H, box=BOX, runs=R[w]))
        todo = [j for j in jobs if not drawn(j, man)]; json.dump(todo, open(f'{work}/{k}.job.json', 'w'))
        if todo:
            r = subprocess.run(['node', os.path.join(HERE, 'film.mjs'), f'{work}/{k}.job.json'], capture_output=True, text=True); print(r.stdout[-600:], r.stderr[-600:], flush=True)
            if r.returncode == 0:
                for j in todo: open(j['out'] + '/same.txt', 'w').write(mark(j, man))
        for w in ws: join(f'{work}/{k}_{b0}', None if w == b0 else f'{work}/{k}_{w}', R.get(w), len(S[w]), f'{wavs}/{k}.wav', d['lead'], f'{out}/{k}_{w}.mp4')
        print(k, 'done', flush=True)
if __name__ == '__main__': a = sys.argv; s = lambda i: a[i].split(',') if len(a) > i and a[i] != '-' else None; main(*a[1:5], s(5), s(6), a[7] if len(a) > 7 else None)
