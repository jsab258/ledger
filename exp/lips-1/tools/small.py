"""Small films for the branch, each under 2 MB: the best way's lines one after another, or all ways of a line side by side with their names.
usage: small.py lines films_dir way out.mp4 [size: 1.9 MB] line line ...
       small.py side films_dir line out.mp4 [size: 1.9 MB] way way ..."""
import sys, subprocess, json
NAMES = dict(loudness='loudness only', sound='out of the sound', words='out of the words', films='learned from films', together='films and words together')
def length(f): return float(json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'json', f], capture_output=True, text=True).stdout)['format']['duration'])
def make(files, graph, maps, sec, mb, out):
    rate = int(mb * 8e6 / sec) - 64000          # two passes, so that the size is met
    for p in (1, 2): subprocess.run(['ffmpeg', '-v', 'error', '-y'] + sum([['-i', f] for f in files], []) + ['-filter_complex', graph] + maps + ['-c:v', 'libx264', '-preset', 'slow', '-b:v', str(rate), '-pix_fmt', 'yuv420p', '-pass', str(p), '-passlogfile', out + '.log'] + (['-an', '-f', 'mp4', '/dev/null'] if p == 1 else ['-c:a', 'aac', '-b:a', '56k', '-ac', '1', '-movflags', '+faststart', out]), check=True)
    subprocess.run(f'rm -f "{out}".log*', shell=True)
def main(kind, folder, what, out, *rest):
    mb = 1.9
    if rest and rest[0].replace('.', '').isdigit(): mb, rest = float(rest[0]), rest[1:]
    if kind == 'lines': F = [f'{folder}/{k}_{what}.mp4' for k in rest]; n = len(F); g = ''.join(f'[{i}:v]scale=440:560:flags=lanczos,setsar=1[v{i}];' for i in range(n)) + ''.join(f'[v{i}][{i}:a]' for i in range(n)) + f'concat=n={n}:v=1:a=1[v][a]'; make(F, g, ['-map', '[v]', '-map', '[a]'], sum(map(length, F)), mb, out)
    else: F = [f'{folder}/{what}_{w}.mp4' for w in rest]; n = len(F); g = ''.join(f"[{i}:v]scale=330:420:flags=lanczos,crop=300:330:15:80,drawtext=text='{NAMES[w]}':x=8:y=8:fontsize=17:fontcolor=white:box=1:boxcolor=black@0.45:boxborderw=4,setsar=1[v{i}];" for i, w in enumerate(rest)) + ''.join(f'[v{i}]' for i in range(n)) + f'hstack=inputs={n}[v]'; make(F, g, ['-map', '[v]', '-map', '0:a'], length(F[0]), mb, out)
if __name__ == '__main__': main(*sys.argv[1:])
