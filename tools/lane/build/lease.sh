#!/usr/bin/env bash
# The lease's keeper (BUILD-METHOD 4.6). A shell loop that lives and dies with the session's container, never
# the model remembering: it refreshes build/STAMP every 5 minutes; at the hard limit (80 minutes after the
# claim; 50 until 8 Dec 2026) it stops refreshing and stops the session's browsers and test runs; during a build slice it also
# checkpoints the builder's own paths to stage-1-wip/STEP every 10 minutes.
#   tools/lane/build/lease.sh claim RUN ROLE STEP     claim (exit 1: live, or another session claimed first)
#   tools/lane/build/lease.sh keep RUN [STEP]         the loop (start it in the background); STEP: checkpoint it
#   tools/lane/build/lease.sh stop RUN                write the stamp as stopped
#   tools/lane/build/lease.sh selftest                the lease's planted faults, then the loop's
# LEASE_REFRESH_S, LEASE_CHECKPOINT_S and LEASE_HARD_S shorten the times for tests. LEDGER_LEASE_REF and
# LEDGER_WIP_PREFIX point the lease and the checkpoints at a trial's refs (lease.py).
set -u
HERE=$(cd "$(dirname "$0")" && pwd)
PY="python3 $HERE/lease.py"
REFRESH_S=${LEASE_REFRESH_S:-300}
CHECKPOINT_S=${LEASE_CHECKPOINT_S:-600}
HARD_S=${LEASE_HARD_S:-4800}
# A build slice whose session has not started its builder 25 minutes after the keeper started stops being kept alive
# (advisor, 16 Dec 2026: on the night of 15 to 16 Dec four sessions held the lease for 76 minutes each, waiting on a
# call before their builder, and the build lost two hours a time). The session writes its stage to the stage file
# (build.md); with no "4" or later there by then, refreshing stops, the stamp goes dead 12 minutes later and the next
# hourly start takes over and records the stop with its stage.
NOBUILDER_S=${LEASE_NOBUILDER_S:-1500}
STAGE_FILE=${LEDGER_STAGE_FILE:-/home/claude/stage}

stop_runs() {  # the browsers and test runs this session started
  pkill -f 'chrom(e|ium).*--headless' 2>/dev/null; pkill -f headless_shell 2>/dev/null
  pkill -f 'node .*(test/oracles|test/drivers|harness/)' 2>/dev/null
  return 0
}

keep() {
  local run=$1 step=${2:-} start now last_cp
  local REFRESH_S=${LEASE_REFRESH_S:-$REFRESH_S} HARD_S=${LEASE_HARD_S:-$HARD_S} CHECKPOINT_S=${LEASE_CHECKPOINT_S:-$CHECKPOINT_S}
  local NOBUILDER_S=${LEASE_NOBUILDER_S:-$NOBUILDER_S} STAGE_FILE=${LEDGER_STAGE_FILE:-$STAGE_FILE}
  start=$(date +%s); last_cp=$start
  while :; do
    sleep "$REFRESH_S"
    now=$(date +%s)
    if [ $((now - start)) -ge "$HARD_S" ]; then
      echo "lease.sh: the hard limit; refreshing stops and the session's runs are stopped"
      stop_runs
      exit 0
    fi
    if [ -n "$step" ] && [ $((now - start)) -ge "$NOBUILDER_S" ]; then
      local stg; stg=$(head -c 1 "$STAGE_FILE" 2>/dev/null)
      case "$stg" in [4-9]) ;; *)
        echo "lease.sh: no builder $(( (now - start) / 60 )) minutes after the keeper started (stage: $(head -n 1 "$STAGE_FILE" 2>/dev/null || echo none)); refreshing stops so the next start can take over"
        exit 3 ;;
      esac
    fi
    $PY refresh "$run" >/dev/null || { echo "lease.sh: the lease is no longer this run's; stopping"; stop_runs; exit 1; }
    if [ -n "$step" ] && [ $((now - last_cp)) -ge "$CHECKPOINT_S" ]; then
      $PY checkpoint "$step" "$run"; last_cp=$now
    fi
  done
}

selftest() {
  unset LEDGER_LEASE_REF LEDGER_BUILD_REF LEDGER_WIP_PREFIX
  $PY selftest || return 1
  # the loop: a hard limit of 3 s with a 1 s refresh must stop refreshing and stop a planted browser
  local t; t=$(mktemp -d)
  git init -q --bare -b main "$t/o.git"; git clone -q "$t/o.git" "$t/c" 2>/dev/null
  cd "$t/c" && git config user.email t@example.invalid && git config user.name t
  echo x > R && git add R && git commit -q -m base && git push -q origin HEAD:main 2>/dev/null
  $PY claim run-loop build A1 >/dev/null || { echo "FAIL loop: claim"; return 1; }
  (exec -a "chromium --headless=new planted" sleep 60) & local fake=$!
  ( LEASE_REFRESH_S=1 LEASE_HARD_S=3 keep run-loop ) > "$t/out" 2>&1
  local refreshed alive=0
  refreshed=$(git log --oneline origin/stage-1-lease 2>/dev/null | grep -c alive)
  kill -0 $fake 2>/dev/null && alive=1
  cd / && rm -rf "$t"
  if [ "$refreshed" -ge 1 ] && [ "$alive" = 0 ]; then echo "ok   the loop refreshed ($refreshed) and at the hard limit stopped refreshing and stopped the planted browser"; else
    echo "FAIL the loop: refreshed $refreshed, planted browser still alive: $alive"; kill $fake 2>/dev/null; return 1; fi
  # 16 Dec 2026: a build keeper whose session never reaches its builder stops refreshing; one that does keeps going
  local t2 sf rc1 rc2; t2=$(mktemp -d); sf="$t2/stage"
  git init -q --bare -b main "$t2/o.git"; git clone -q "$t2/o.git" "$t2/c" 2>/dev/null
  cd "$t2/c" && git config user.email t@example.invalid && git config user.name t
  echo x > R && git add R && git commit -q -m base && git push -q origin HEAD:main 2>/dev/null
  $PY claim run-nb build A1 >/dev/null
  echo "3 slice brief" > "$sf"
  ( LEASE_REFRESH_S=1 LEASE_HARD_S=8 LEASE_NOBUILDER_S=2 LEASE_CHECKPOINT_S=600 LEDGER_STAGE_FILE="$sf" keep run-nb A1 ) > "$t2/o1" 2>&1; rc1=$?
  $PY stop run-nb >/dev/null; $PY claim run-nb2 build A1 >/dev/null
  echo "4 builder running" > "$sf"
  ( LEASE_REFRESH_S=1 LEASE_HARD_S=4 LEASE_NOBUILDER_S=2 LEASE_CHECKPOINT_S=600 LEDGER_STAGE_FILE="$sf" keep run-nb2 A1 ) > "$t2/o2" 2>&1; rc2=$?
  local said said2; said=$(cat "$t2/o1"); said2=$(cat "$t2/o2")
  cd / && rm -rf "$t2"
  # the second keeper ends at the (test) hard limit, exit 0, or when lease.py's own hard limit refuses a refresh, exit 1;
  # never by the no-builder rule
  if [ "$rc1" = 3 ] && echo "$said" | grep -q "no builder" && [ "$rc2" != 3 ] && ! echo "$said2" | grep -q "no builder"; then
    echo "ok   a build keeper with no builder stage stops refreshing (exit 3); with stage 4 it keeps going to the hard limit"; return 0; fi
  echo "FAIL no-builder rule: first exit $rc1 ($said), second exit $rc2 ($said2)"; return 1
}

case "${1:-}" in
  claim) shift; exec $PY claim "$@" ;;
  keep) shift; keep "$@" ;;
  stop) shift; exec $PY stop "$@" ;;
  status) exec $PY status ;;
  selftest) selftest ;;
  *) sed -n '2,12p' "$0"; exit 2 ;;
esac
