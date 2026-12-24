#!/bin/bash
# every check once: bash test/all.sh > data/final-tests.txt   (half an hour on a quiet machine)
cd "$(dirname "$0")/.."; bad=0; for t in "course.mjs" "misuse.mjs" "out.mjs 6" "break.mjs quarter" "monkey.mjs 1 8 quarter 200 12" "monkey.mjs 21 30 block 200 12" "fair.mjs 31 44 quarter 20" "fair.mjs 1 10 block 14" "fair.mjs 51 60 quarter 14" "saves.mjs 220 1 20 1" "slip.mjs" "onfoot.mjs 8" "blocked.mjs 4" "folly.mjs"; do echo "== test/$t"; node test/$t || { bad=$((bad+1)); echo "   (failed)"; }; done; echo "$bad of the checks failed"
