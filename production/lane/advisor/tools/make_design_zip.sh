#!/bin/bash
# Builds the design zip for account 2 judges from the last commit (no questions folder: it holds earlier verdicts).
# usage: make_design_zip.sh OUT.zip
set -e
OUT=$(realpath -m "$1"); cd /home/claude/lane
rm -f "$OUT"
B=production/lane/blueprint; S=production/lane/story
git archive --format=zip -o "$OUT" HEAD canon.md RULINGS.md \
  $B/BLUEPRINT.md $B/BLUEPRINT-0*.md $B/BLUEPRINT-1*.md $B/foundation/FOUNDATION.md $B/data \
  $B/combat/COMBAT-SYSTEM.md $B/combat/GUNFIGHT-RULES-2026-12.md $B/combat/COVER-PENETRATION-2026-12.md \
  $B/economy/ECONOMY-PASS-2026-12.md $B/economy/ECONOMY-DESIGN-2026-11-26.md $B/economy/PRICES-WAGES-1990.md \
  $B/experience $B/story-engine $B/system-passes/adopt \
  $S/paper/SPINE-CARDS.md $S/paper/SIDE-CARDS.md $S/paper/CAST.md $S/paper/CAST-CHANGES.md \
  $S/paper/scenes $S/frame/STORY-FRAME-2026-11-26.md \
  ':(exclude)'$B/data/tools
unzip -l "$OUT" | tail -1; du -h "$OUT"
