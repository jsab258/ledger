#!/usr/bin/env bash
# Every push of the build goes through here (BUILD-METHOD 4.6): it refuses if the lease is not this run's or its
# hard limit has passed, refuses main, wip and lane-2026-11, and never forces.
#   tools/lane/build/push.sh RUN BRANCH        push HEAD to origin's BRANCH (a fast-forward only)
#   tools/lane/build/push.sh selftest
# Trial refs (the dry run): with LEDGER_LEASE_REF naming a trial lease, the trial's lease branch is refused like the
# real one, and stage-1-build, stage-1-lease and stage-1-wip/* are refused, so a trial never touches the real build.
set -u
HERE=$(cd "$(dirname "$0")" && pwd)
push() {
  local run=$1 branch=$2
  case "$branch" in
    main|wip|lane-2026-11|refs/heads/main|refs/heads/wip|refs/heads/lane-2026-11) echo "PUSH REFUSED: $branch is never pushed by the build"; return 1 ;;
    stage-1-lease|"${LEDGER_LEASE_REF:-stage-1-lease}") echo "PUSH REFUSED: the lease branch is written only by lease.py"; return 1 ;;
  esac
  if [ "${LEDGER_LEASE_REF:-stage-1-lease}" != stage-1-lease ]; then
    case "$branch" in
      stage-1-build|stage-1-wip/*) echo "PUSH REFUSED: a trial (lease ${LEDGER_LEASE_REF}) never pushes the real build's branches"; return 1 ;;
    esac
  fi
  case "$*" in *--force*|*-f\ *|*+*) echo "PUSH REFUSED: never forced"; return 1 ;; esac
  python3 "$HERE/lease.py" own "$run" || { echo "PUSH REFUSED: the lease is not $run's, or its hard limit has passed"; return 1; }
  # REVIEW-LANDING-1 finding 4: a build session (hb-...) never changes his ceiling or his DeepSeek cap
  case "$run" in hb-*)
    if [ "$branch" = "${LEDGER_BUILD_REF:-stage-1-build}" ]; then
      git fetch -q origin "$branch" 2>/dev/null
      python3 "$HERE/state_guard.py" check "origin/$branch" || { echo "PUSH REFUSED: STATE.json's guarded fields are the advisor's"; return 1; }
    fi ;;
  esac
  git push -q origin "HEAD:refs/heads/$branch"
}
selftest() {
  unset LEDGER_LEASE_REF LEDGER_BUILD_REF LEDGER_WIP_PREFIX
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
  mkdir -p build; echo '{"flash": {"cap_dollars": 15, "cap_words": "US$15 a week"}, "steps": []}' > build/STATE.json; git add build; git commit -qm state
  export LEDGER_BUILD_REF=stage-1-guard
  python3 "$HERE/lease.py" claim advisor-g advisor A1 >/dev/null
  push advisor-g stage-1-guard >/dev/null 2>&1; chk $? 0 "clean: the advisor's push sets the cap on the build branch (a test name)"
  python3 "$HERE/lease.py" stop advisor-g >/dev/null
  python3 "$HERE/lease.py" claim hb-g build A1 >/dev/null
  echo '{"flash": {"cap_dollars": 15, "cap_words": "US$15 a week", "slices": [{"run": "hb-g"}]}, "steps": []}' > build/STATE.json; git commit -qam slice
  push hb-g stage-1-guard >/dev/null 2>&1; chk $? 0 "clean: a session's push that adds a slice, cap unchanged"
  echo '{"flash": {"cap_dollars": 50, "cap_words": "US$15 a week", "slices": [{"run": "hb-g"}]}, "steps": []}' > build/STATE.json; git commit -qam raise
  push hb-g stage-1-guard >/dev/null 2>&1; [ $? -ne 0 ]; chk $? 0 "planted: a session's push that raises the DeepSeek cap refused"
  git reset -q --hard HEAD~1
  python3 "$HERE/lease.py" stop hb-g >/dev/null; unset LEDGER_BUILD_REF
  export LEDGER_LEASE_REF=stage-1-trial-lease
  python3 "$HERE/lease.py" claim run-t build T0 >/dev/null
  push run-t stage-1-trial-wip/T0 >/dev/null 2>&1; chk $? 0 "trial: a push to the trial's wip branch under the trial lease"
  push run-t stage-1-build >/dev/null 2>&1; [ $? -ne 0 ]; chk $? 0 "trial planted: a push to stage-1-build refused"
  push run-t stage-1-wip/T0 >/dev/null 2>&1; [ $? -ne 0 ]; chk $? 0 "trial planted: a push to stage-1-wip/T0 refused"
  push run-t stage-1-trial-lease >/dev/null 2>&1; [ $? -ne 0 ]; chk $? 0 "trial planted: a push to the trial lease branch refused"
  [ -z "$(git ls-remote origin refs/heads/stage-1-build 'refs/heads/stage-1-wip/T0')" ]; chk $? 0 "trial: the real refs were never written"
  python3 "$HERE/lease.py" stop run-t >/dev/null; unset LEDGER_LEASE_REF
  cd / && rm -rf "$t"
  echo "$ok of $((ok+bad)) hold"; [ $bad = 0 ]
}
case "${1:-}" in
  selftest) selftest ;;
  "") sed -n '2,6p' "$0"; exit 2 ;;
  *) push "$@" ;;
esac
