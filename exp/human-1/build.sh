#!/usr/bin/env bash
# Builds him from nothing: fetches the free parts, grows him, writes dist/ (open dist/ through any web server).
# usage: ./build.sh [sheet size, 2048]     needs: bash, git, node, python 3.13, about 3 GB of disk, no graphics card; about half an hour, most of it the quayside
set -euo pipefail
cd "$(dirname "$0")"; ROOT=$PWD; export HUMAN_WORK=${HUMAN_WORK:-$ROOT/.work} HUMAN_OUT=${HUMAN_OUT:-$ROOT/dist}; mkdir -p "$HUMAN_WORK/src/mh" "$HUMAN_OUT"
R=${1:-2048}; say() { printf '\n== %s  %s\n' "$(date -u +%H:%M:%S)" "$*"; }
if [ ! -d "$HUMAN_WORK/venv" ]; then say tools; python3.13 -m venv "$HUMAN_WORK/venv" 2>/dev/null || python3 -m venv "$HUMAN_WORK/venv"; "$HUMAN_WORK/venv/bin/pip" install -q numpy==2.5.3 scipy==1.18.1 pillow==13.0.0.post1 numba==0.68.1 embreex==4.4.0.post1 opencv-python-headless==5.1.0.95 bpy==5.3.1; fi
PY=$HUMAN_WORK/venv/bin/python
# the head model (google/GNM, Apache 2.0): its version 3.0 numbers sit in the project's own history
if [ ! -f "$HUMAN_WORK/src/expression_decoder_model.npz" ]; then
  say "the free head"; T=$(mktemp -d); GIT_LFS_SKIP_SMUDGE=1 git clone -q --filter=blob:none --no-checkout "${GNM_REPO:-https://github.com/google/GNM}" "$T/gnm"
  git -C "$T/gnm" show 62a1406:gnm/shape/data/versions/v3_0/gnm_head.npz > "$HUMAN_WORK/src/gnm_head_v3.npz"
  for f in identity expression; do git -C "$T/gnm" show bc9a190:gnm/shape/data/semantic_sampler/${f}_decoder_model.npz > "$HUMAN_WORK/src/${f}_decoder_model.npz"; done; rm -rf "$T"
fi
# the body under the wool (MakeHuman, CC0)
if [ ! -f "$HUMAN_WORK/src/mh/universal-male-old-averagemuscle-maxweight.target" ]; then
  say "the free body"; T=$(mktemp -d); C=a8bc2d54ff0ac92e78ff71431b1023eda42bf482; git init -q "$T/mh"; git -C "$T/mh" remote add origin "${MH_REPO:-https://github.com/makehumancommunity/makehuman}"; git -C "$T/mh" config remote.origin.promisor true; git -C "$T/mh" config remote.origin.partialclonefilter blob:none; GIT_LFS_SKIP_SMUDGE=1 git -C "$T/mh" fetch -q --depth 1 --filter=blob:none origin $C
  for f in 3dobjs/base.obj rigs/default.mhskel rigs/default_weights.mhw targets/macrodetails/caucasian-male-old.target targets/macrodetails/universal-male-old-{maxmuscle-maxweight,maxmuscle-averageweight,averagemuscle-maxweight}.target; do git -C "$T/mh" show "$C:makehuman/data/$f" > "$HUMAN_WORK/src/mh/$(basename "$f")"; done; rm -rf "$T"
fi
# three.js (MIT), only the parts used
if [ ! -f "$HUMAN_OUT/three.module.min.js" ]; then
  say three.js; T=$(mktemp -d); (cd "$T" && npm init -y >/dev/null && npm install --silent esbuild@latest three@0.188.0 && cp "$ROOT/build/three-entry.js" . && npx esbuild three-entry.js --bundle --format=esm --minify --outfile="$HUMAN_OUT/three.module.min.js"); rm -rf "$T"
fi
cd build
say movements; "$PY" moves.py
say jumper; "$PY" torso.py; "$PY" shell.py; "$PY" jumper.py
say "skin, mesh, light on him"; "$PY" assemble.py "$R"
say hair; "$PY" hair.py
for k in low-sun grey-shade street-lamp; do [ -f "$HUMAN_WORK/$k.npy" ] || { say "quayside, $k"; "$PY" quay.py $k; }; done
say lights; "$PY" lights.py
cp ../page/*.js ../page/*.html ../page/label-* "$HUMAN_OUT/"
# his voice for now: the stand-in line from the casting folder of this repository
cp "$ROOT/../../production/casting/voices-2026-09-26/ron-kirby/speaking-line.wav" "$HUMAN_OUT/line.wav" 2>/dev/null || echo "no voice file found: he will move his lips in silence"
say "done: $(du -cb "$HUMAN_OUT"/* | tail -1 | cut -f1) bytes in $HUMAN_OUT"
