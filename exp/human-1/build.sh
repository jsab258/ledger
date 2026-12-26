#!/usr/bin/env bash
# Builds him from nothing: fetches the free parts, grows him, writes dist/. usage: ./build.sh [sheet size, 4096]
set -euo pipefail
cd "$(dirname "$0")"; ROOT=$PWD; export HUMAN_WORK=${HUMAN_WORK:-$ROOT/.work} HUMAN_OUT=${HUMAN_OUT:-$ROOT/dist}; mkdir -p "$HUMAN_WORK/src" "$HUMAN_OUT"
R=${1:-4096}
if [ ! -d "$HUMAN_WORK/venv" ]; then python3.13 -m venv "$HUMAN_WORK/venv" 2>/dev/null || python3 -m venv "$HUMAN_WORK/venv"; "$HUMAN_WORK/venv/bin/pip" install -q numpy pillow bpy==5.3.1 embreex numba opencv-python-headless scipy; fi
PY=$HUMAN_WORK/venv/bin/python
# the head model (google/GNM, Apache 2.0): its version 3.0 numbers sit in the project's own history
if [ ! -f "$HUMAN_WORK/src/gnm_head_v3.npz" ]; then
  T=$(mktemp -d); git clone -q --filter=blob:none --no-checkout https://github.com/google/GNM "$T/gnm"
  git -C "$T/gnm" show 62a1406:gnm/shape/data/versions/v3_0/gnm_head.npz > "$HUMAN_WORK/src/gnm_head_v3.npz"
  for f in identity expression; do git -C "$T/gnm" show bc9a190:gnm/shape/data/semantic_sampler/${f}_decoder_model.npz > "$HUMAN_WORK/src/${f}_decoder_model.npz"; done; rm -rf "$T"
fi
# three.js (MIT), only the parts used
if [ ! -f "$HUMAN_OUT/three.module.min.js" ]; then
  T=$(mktemp -d); (cd "$T" && npm init -y >/dev/null && npm install --silent esbuild@latest three@0.188.0 && cp "$ROOT/build/three-entry.js" . && npx esbuild three-entry.js --bundle --format=esm --minify --outfile="$HUMAN_OUT/three.module.min.js"); rm -rf "$T"
fi
cd build; "$PY" assemble.py "$R"; "$PY" lights.py; cp ../page/*.js ../page/*.html "$HUMAN_OUT/"
