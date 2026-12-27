#!/usr/bin/env bash
# Everything again from nothing, by one command:   bash build.sh [work folder]
# Needs Linux, python 3.13, node, g++, git, 15 GB of memory, 25 GB of disk; no graphics card. About three hours on four slow cores.
# Ends with the finished page in <work folder>/site (open it through any web server, e.g. python3 -m http.server).
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd); export HUMAN_WORK=$(realpath -m "${1:-$here/.work}"); export HUMAN_OUT=$HUMAN_WORK/dist PYTHONPATH=$here/build PYTHONUNBUFFERED=1 OMP_NUM_THREADS=${THREADS:-4}
mkdir -p "$HUMAN_WORK/src/mhr" "$HUMAN_WORK/src/bvh" "$HUMAN_OUT"; cd "$HUMAN_WORK"; say() { echo "== $* ($(date -u +%T))"; }
say tools
[ -d venv ] || { python3 -m venv venv; venv/bin/pip -q install bpy==5.3.1 numba==0.68.1 embreex==4.4.0.post1 numpy==2.5.5 opencv-python-headless==5.1.0.95 pillow==13.0.0 scipy==1.18.1; }
export PATH=$HUMAN_WORK/venv/bin:$PATH
[ -f dist/three.module.min.js ] || { mkdir -p js; cp "$here/build/three-entry.js" js/; (cd js && npm init -y >/dev/null && npm i --silent three@0.188.0 esbuild@0.28.2 && npx esbuild three-entry.js --bundle --minify --format=esm --outfile=../dist/three.module.min.js); }
say sources
for f in common lod1; do [ -f src/$f.done ] || { curl -fsSL -o src/$f.zip https://github.com/facebookresearch/MHR/releases/latest/download/mhr-assets-v1-$f.zip; python3 -m zipfile -e src/$f.zip src/mhr; touch src/$f.done; }; done
for f in $(python "$here/build/moves.py" list); do [ -f src/bvh/$f ] || curl -fsSL -o src/bvh/$f https://raw.githubusercontent.com/una-dinosauria/cmu-mocap/master/data/$(printf %03d "$((10#${f%%_*}))")/$f; done
say "the head of the other session"
[ -d head-src ] || { git clone -q --filter=blob:none --no-checkout --single-branch -b exp/human-1 https://github.com/jsab258/ledger head-src; (cd head-src && git sparse-checkout set exp/human-1 && git checkout -q f9d27385); }
[ -f head-out/man.bin ] || { mkdir -p head-work head-out; ln -sfn "$HUMAN_WORK/venv" head-work/venv; (cd head-src/exp/human-1 && python3 - <<'P'
s = open('build.sh').read(); a = s.index('for k in low-sun grey-shade'); b = s.index('cp ../page/*.js'); open('build-nolight.sh', 'w').write(s[:a] + s[b:])
P
HUMAN_WORK=$HUMAN_WORK/head-work HUMAN_OUT=$HUMAN_WORK/head-out bash build-nolight.sh 2048); }
cd "$here/build"; python head.py "$HUMAN_WORK/head-out"
say movement; python moves.py; python -c "import moves, numpy as np, os; p = os.path.join(moves.body.WORK, 'moves.npz'); F = moves.Fit(); d = dict(np.load(p)); d['wear_th'], d['wear_go'] = moves.worn_in(F, d); np.savez(p, **d)"
say boots; python boots.py
say cloth; g++ -O3 -march=native -ffast-math -fopenmp -o "$HUMAN_WORK/cloth" cloth.cpp; W=$HUMAN_WORK
FOLD=0 HEAVY=0 BEND=1.05e-4 YOKE=1.8 DBL=2.6 NET=.0065 SUB=24 LAPS=1 CREEP=2 python sim.py jacket wear        # the creases of wear, set in stiffer cloth
SWING=3 CLING=2 IDAMP=.018 BEND=4.2e-5 DBL=.7 FACE=.8 HEAVY=1.3 CORNER=3 COMP=4 WORN=$W/jacket-worn-wear.npy NET=.0065 SUB=24 LAPS=1 python sim.py jacket walk sit reach wait        # loose, the hem soft, the swing left in
FOLD=0 UP=0 BEND=4.2e-5 NET=.0075 SUB=20 LAPS=1 CREEP=1.5 python sim.py trousers sit; WORN=$W/trousers-worn-sit.npy NET=.0075 SUB=20 LAPS=1 python sim.py trousers walk wait reach sit
say packing; python cook.py jacket walk sit reach wait; python cook.py trousers walk sit reach wait; python limbs.py
say "surfaces and the quay"; python paint.py tiles jacket trousers; cp "$W"/tiles/*.png "$W"/sheets/*.png "$HUMAN_OUT"/
PANO=4096 GROUND=2048 SPP=16 GSPP=12 KSPP=12 VIEW=0 python place.py grey-shade street-lamp low-sun; VIEW=0 python -c "import place; place.distance(4096)"; python lights.py
say page; python web.py "$HUMAN_WORK/site"; say done
