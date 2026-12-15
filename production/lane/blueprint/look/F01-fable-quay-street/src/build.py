# Joins the parts in work/src into the one self-contained page.
import glob, os
here = os.path.dirname(os.path.abspath(__file__))
parts = sorted(glob.glob(os.path.join(here, 'src', '*')))
out = ''.join(open(p, encoding='utf-8').read() + ('\n' if not p.endswith('.html') else '') for p in parts)
dst = os.path.join(here, '..', 'quay-street.html')
open(dst, 'w', encoding='utf-8').write(out)
bad = [i + 1 for i, l in enumerate(out.split('\n')) if '—' in l or '–' in l]
print('quay-street.html', len(out.encode('utf-8')), 'bytes,', out.count('\n'), 'lines', ('; dashes at lines ' + str(bad[:10])) if bad else '')
