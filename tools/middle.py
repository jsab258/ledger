"""middle.py : writes src/middle.js, the person whom every sheet of numbers starts from. It is the first one of crowd.json (the middle of all recorded walkers as leg.py, person.py and pen.py found it),
   made even (what is only his left or his right is left out; the seed gives everyone his own) and without what belongs to the measuring suit (stiff neck, turned upper arms). Numbers of formulas, no movement."""
import json, os; H = os.path.dirname(os.path.abspath(__file__)); c = json.load(open(H + '/crowd.json'))[0]; p = c['pen']; R = lambda x, n=3: round(float(x), n) + 0.0
ADD = 'kLand kLoad flat kneeDip kLowP kHold kSwing kEnd landD bob bob4 bobP tilt chestD headDown'.split(); ODD = 'pYaw cYaw hYaw pRol cRol hRol pSid'.split()
pen = {k: [R(x) if (i // 2 % 2 == 0) == (k in ODD) else 0 for i, x in enumerate(p[k])] for k in ODD + ['pPit', 'cPit', 'hPit']}; pen['up'] = [R(x) if i // 2 % 2 else 0 for i, x in enumerate(p['up'])]
arm = [(a + b) / 2 for a, b in zip(p['L'], p['R'])]; pen['L'] = pen['R'] = [R(x) if i % 11 or i // 11 in (0, 1, 2) else 0 for i, x in enumerate(arm)]
m = dict(add={k: R(c[k]) for k in ADD}, mul=dict(stride=R(c['stride']), width=1), how=c['how'], pen=pen); m['add']['toeD'] = -2
open(H + '/../src/middle.js', 'w').write('// middle.js - the person every sheet of numbers starts from: the middle of all people measured (written by tools/middle.py).\n// add: degrees (or parts of a stride) that a sheet adds to; mul: factors that a sheet multiplies; how: numbers of the leg; pen: five beats of a stride for every joint of trunk and arms, cosine and sine, in degrees.\nexport const MIDDLE = ' + json.dumps(m).replace('"', '').replace('}, ', '},\n  ').replace('], ', '],\n    ') + ';\n')
print(open(H + '/../src/middle.js').read()[:1500])
