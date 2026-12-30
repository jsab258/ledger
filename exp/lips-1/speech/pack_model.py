"""Writes a voice's listener as text for the browser. usage: pack_model.py model.npz model.json"""
import sys, json, base64, numpy as np
z = np.load(sys.argv[1]); f = lambda a: base64.b64encode(np.asarray(a, np.float32).tobytes()).decode(); names = [str(n) for n in z['names']]
json.dump(dict(names=names, d=int(z['A'].shape[1]), mu=f(z['mu']), A=f(z['A']), M=f(z['M']), dur={n: round(float(v), 4) for n, v in zip(names, z['dur'])}, lev=float(z['lev'])), open(sys.argv[2], 'w')); print('written', sys.argv[2])
