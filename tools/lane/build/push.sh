#!/usr/bin/env bash
# Every push of the build goes through here (BUILD-METHOD 4.6): it refuses if the lease is not this run's or its
# hard limit has passed, refuses main, wip and lane-2026-11, and never forces.
#   tools/lane/build/push.sh RUN BRANCH        push HEAD to origin's BRANCH (a fast-forward only)
#   tools/lane/build/push.sh selftest
set -u
HERE=$(cd "$(dirname "$0")" && pwd)
push() {
  local run=$1 branch=$2
  case "$branch" in
    main|wip|lane-2026-11|refs/heads/main|refs/heads/wip|refs/heads/lane-2026-11) echo "PUSH REFUSED: $branch is never pushed by the build"; return 1 ;;
    stage-1-lease) echo "PUSH REFUSED: the lease branch is written only by lease.py"; return 1 ;;
  esac
  case "$*" in *--force*|*-f\ *|*+*) echo "PUSH REFUSED: never forced"; return 1 ;; esac
  python3 "$HERE/lease.py" own "$run" || { echo "PUSH REFUSED: the lease is not $run's, or its hard limit has passed"; return 1; }
  git push -q origin "HEAD:refs/heads/$branch"
}
selftest() {
  local t ok=0 bad=0; t=$(mktemp -d)
  git init -q --bare -b main "$t/o.git"; git clone -q "$t/o.git" "$t/c" 2>/dev/null; cd "$t/c" || return 1
  git config user.email t@example.invalid; git config user.name t
  echo x > R; git add R; git commit -q -m base; git push -q origin HEAD:main 2>/dev/null
  python3 "$HERE/lease.py" claim run-p build A1 >/dev/null
  echo y >> R; git commit -qam work
  chk() { if [ "$1" = "$2" ]; then echo "ok   $3"; ok=$((ok+1)); else echo "FAIL $3 (exit $1)"; bad=$((bad+1)); fi; }
  push run-p stage-1-wip/A1 >/dev/null 2>&1; chk $? 0 "clean: a push under this run's live lease"
  push run-other stage-1-wip/A1 >/dev/null 2>&1; [ $? -ne 0 ]; chk $? 0 "planted: a push under another run's lease refused"
  LEASE_HARD_S=0 push run-p stage-1-wip/A1 >/dev/null 2>&1; [ $? -ne 0 ]; chk $? 0 "planted: a push past the hard limit refused"
  push run-p main >/dev/null 2>&1; [ $? -ne 0 ]; chk $? 0 "planted: a push to main refused"
  push run-p wip >/dev/null 2>&1; [ $? -ne 0 ]; chk $? 0 "planted: a push to wip refused"
  python3 "$HERE/lease.py" stop run-p >/dev/null
  push run-p stage-1-wip/A1 >/dev/null 2>&1; [ $? -ne 0 ]; chk $? 0 "planted: a push after the lease was stopped refused"
  cd / && rm -rf "$t"
  echo "$ok of $((ok+bad)) hold"; [ $bad = 0 ]
}
case "${1:-}" in
  selftest) selftest ;;
  "") sed -n '2,6p' "$0"; exit 2 ;;
  *) push "$@" ;;
esac
