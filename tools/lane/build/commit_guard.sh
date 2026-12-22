#!/usr/bin/env bash
# The commit guard (BUILD-METHOD 4.6): a pre-commit hook and part of every verification. It refuses any file
# over 500 KB, and any image outside the finish pictures (build/FINISH/) and the diagnostics (build/diag/),
# where each image must also be under 500 KB. Screen logs, keyframes and recordings stay outside git.
#   tools/lane/build/commit_guard.sh                 the staged files (the pre-commit hook)
#   tools/lane/build/commit_guard.sh BASE [HEAD]     every file added or changed between two commits
#   tools/lane/build/commit_guard.sh --selftest      planted faults in a scratch repository
# Exit 0 clean; 1 a refused file (each named); 3 not a repository.
set -u
CAP=512000   # 500 KB
IMG='\.(png|jpe?g|gif|webp|bmp|tga|tiff?|exr|hdr|psd|ktx2?|dds|avif|heic)$'

check() {  # $1: mode (staged or range); $2 base; $3 head
  local bad=0 list p size
  if [ "$1" = staged ]; then
    list=$(git diff --cached --name-only --diff-filter=ACMR) || return 3
  else
    list=$(git diff --name-only --diff-filter=ACMR "$2" "$3") || return 3
  fi
  while IFS= read -r p; do
    [ -z "$p" ] && continue
    if [ "$1" = staged ]; then size=$(git cat-file -s ":$p" 2>/dev/null || echo 0); else size=$(git cat-file -s "$3:$p" 2>/dev/null || echo 0); fi
    if [ "$size" -gt "$CAP" ]; then echo "REFUSED $p: $size bytes, over 500 KB"; bad=1
      case "$p" in data/*.json) echo "  its layout may be all it needs: python3 tools/lane/build/row_layout.py write $p lays it out one row a line, content the same" ;; esac
    fi
    if echo "$p" | grep -Eiq "$IMG"; then
      case "$p" in
        build/FINISH/*|build/diag/*) ;;
        *) echo "REFUSED $p: an image outside build/FINISH/ and build/diag/"; bad=1 ;;
      esac
    fi
  done <<< "$list"
  return $bad
}

selftest() {
  local t r ok=0 fail=0
  t=$(mktemp -d); r="$t/repo"; mkdir -p "$r"; cd "$r" || return 1
  git init -q -b main; git config user.email t@example.invalid; git config user.name t
  mkdir -p src build/diag build/FINISH; echo base > src/a.js; git add -A; git commit -q -m base
  base=$(git rev-parse HEAD)
  try() {  # $1 name, $2 want (0 pass / 1 refuse), then the setup command
    local name="$1" want="$2"; shift 2
    git reset -q --hard "$base"; git clean -qfdx; mkdir -p build/diag build/FINISH
    eval "$@"; git add -A
    [ -z "$(git diff --cached --name-only)" ] && { echo "FAIL $name (nothing staged)"; fail=$((fail+1)); return; }
    check staged; local got=$?
    [ "$got" -gt 1 ] && got=1
    if [ "$got" = "$want" ]; then echo "ok   $name"; ok=$((ok+1)); else echo "FAIL $name (exit $got)"; fail=$((fail+1)); fi
  }
  try "clean: a small code change" 0 'echo more >> src/a.js'
  try "clean: a 100 KB diagnostic picture in build/diag/" 0 'head -c 102400 /dev/urandom > build/diag/fail-1.jpg'
  try "clean: a finish picture in build/FINISH/" 0 'head -c 204800 /dev/urandom > build/FINISH/day.jpg'
  try "planted: a 600 KB data file" 1 'head -c 614400 /dev/urandom | base64 > src/big.json'
  try "planted: a picture in src/" 1 'head -c 1024 /dev/urandom > src/face.png'
  try "planted: a 600 KB picture in build/diag/" 1 'head -c 614400 /dev/urandom > build/diag/huge.jpg'
  try "planted: a keyframe in build/artifacts/" 1 'mkdir -p build/artifacts && head -c 2048 /dev/urandom > build/artifacts/k1.webp'
  # range form, as the verifier runs it
  git reset -q --hard "$base"; head -c 1024 /dev/urandom > src/shot.jpg; git add -A; git commit -q -m pic
  if check range "$base" HEAD >/dev/null; then echo "FAIL range: a committed picture"; fail=$((fail+1)); else echo "ok   range: a committed picture between two commits refused"; ok=$((ok+1)); fi
  cd / && rm -rf "$t"
  echo "$ok of $((ok+fail)) hold"
  [ "$fail" = 0 ]
}

if [ "${1:-}" = "--selftest" ]; then selftest; exit $?; fi
git rev-parse --git-dir >/dev/null 2>&1 || { echo "COMMIT GUARD: not a repository"; exit 3; }
if [ $# -ge 1 ]; then check range "$1" "${2:-HEAD}"; rc=$?; else check staged; rc=$?; fi
[ $rc -gt 1 ] && { echo "COMMIT GUARD: nothing compared"; exit 3; }
[ $rc = 0 ] && echo "COMMIT GUARD: clean" || echo "COMMIT GUARD: refused"
exit $rc
