#!/usr/bin/env python3
"""A3-O2: the numbers lint clean. Source: A3 Finish "the numbers lint clean ... Both checks count from here";
STAGE-1-PROMPT heading 2 (numbers only in data files, each with its src); BUILD-METHOD 4.12. Runs the frozen
harness/numbers.mjs over the game (--root the repository) and passes only on its exit 0 with 0 numbers over."""
import json, os, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from a3lib import REPO, emit

mods = os.environ.get('LEDGER_NODE_MODULES', '/home/claude/ready-start/node_modules')
r = subprocess.run(['node', os.path.join(REPO, 'harness', 'numbers.mjs'), '--root', REPO, '--modules', mods],
                   capture_output=True, text=True)
last = (r.stdout.strip().splitlines() or [''])[-1]
emit('the numbers lint clean', r.returncode == 0, last[:300], exit=r.returncode)
