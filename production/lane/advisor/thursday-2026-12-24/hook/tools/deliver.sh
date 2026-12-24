#!/bin/bash
# copies what belongs to the game and to the notes; no node_modules, no font, no copy of the game
H="$(cd "$(dirname "$0")/.." && pwd)"; O=${1:-/mnt/user-data/outputs/hook}; mkdir -p "$O/src/roads" "$O/tools/view" "$O/tools/views" "$O/pictures"
cp -L "$H"/src/*.js "$O/src/"; cp -L "$H"/src/roads/*.js "$O/src/roads/"; cp "$H"/tools/*.mjs "$H"/tools/*.json "$H"/tools/*.sh "$H"/tools/*.py "$O/tools/"; cp "$H"/tools/view/* "$O/tools/view/"; cp "$H"/tools/views/* "$O/tools/views/"
for f in NOTES.md JOIN.md HOW-TO-DRESS-A-ROAD.md join.json; do [ -f "$H/$f" ] && cp "$H/$f" "$O/"; done; [ -d "$H/pictures" ] && cp "$H"/pictures/* "$O/pictures/"; du -sh "$O"; ls "$O" "$O/src"
