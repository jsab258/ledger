"""What each of the 383 numbers does where one sees it (lips, chin, a little of the cheeks), in mm: the scale in which the learning measures. usage: show.py points.npz A.npz"""
import sys, os, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fit import Fit, RINGS, CHIN
F = Fit(sys.argv[1]); lips = set(sum(RINGS.values(), [])); w = np.array([1. if p in lips else .8 if p in CHIN else .3 for p in F.use]); W = np.stack([w, w, .6 * w], 1) / np.sqrt((w > .5).sum()); np.savez(sys.argv[2], A=np.einsum('kpa,pa->kpa', F.BB, W).reshape(383, -1), use=F.use)
