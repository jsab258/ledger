"""Does the live way peek ahead? The same live lines once more, but from moment X on with other sound; everything he does before that sound could have arrived must stay the same to the last digit.
usage: ahead.py lines_dir work_dir [at: 1.28] [way: together]          needs HUMAN_OUT, node"""
import sys, os, json, shutil, subprocess, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); src, work = sys.argv[1:3]; X = float(sys.argv[3]) if len(sys.argv) > 3 else 1.28; way = sys.argv[4] if len(sys.argv) > 4 else 'together'
L = json.load(open(src + '/lines.json')); live = [k for k in L if L[k]['kind'] == 'live']; other = np.fromfile(src + '/' + next(k for k in L if L[k]['kind'] == 'prepared') + '.raw', np.int16); PIECE = .08
for n in ('as_it_was', 'other_end'):
    d = f'{work}/{n}'; shutil.rmtree(d, ignore_errors=True); os.makedirs(d); [shutil.copy(os.path.join(src, f), d) for f in os.listdir(src) if os.path.isfile(os.path.join(src, f))]
    if n == 'other_end':
        for k in live: a = np.fromfile(f'{d}/{k}.raw', np.int16); i = int(X * 16000); a[i:] = np.resize(other[8000:], len(a) - i); a.tofile(f'{d}/{k}.raw')
    subprocess.run(['node', HERE + '/../tools/say.mjs', d, d + '/out', way, ','.join(live)], check=True, capture_output=True)
for k in live:
    a, b = (json.load(open(f'{work}/{n}/out/{k}.json')) for n in ('as_it_was', 'other_end')); same = lambda i: a['ways'][way][i] == b['ways'][way][i] and a['body'][i] == b['body'][i]; first = next((i for i in range(len(a['body'])) if not same(i)), None)
    # the piece that holds X comes when the sound before it is played: 80 ms before its own first moment
    came = int(X / PIECE + 1e-9) * PIECE - PIECE; t = first / 60 - a['lead'] if first is not None else None
    print('%-8s other sound from %.2f s, could be heard from %.2f s on; first difference %s  %s' % (k, X, came, 'none' if t is None else '%.3f s' % t, 'OK' if t is None or t >= came - 1e-6 else 'PEEKS AHEAD'))
