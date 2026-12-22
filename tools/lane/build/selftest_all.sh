#!/usr/bin/env bash
# Every build tool's planted faults and clean run, one after another (phase 0, P8). Exit 0 only if all hold.
H=$(cd "$(dirname "$0")" && pwd)
rc=0
run() { echo "== $1"; shift; "$@" 2>&1 | grep -v "acknowledgments\|negotiation" | tail -n 60 || true; [ "${PIPESTATUS[0]}" = 0 ] || rc=1; }
run heartbeat.py python3 "$H/heartbeat.py" --selftest
run lease python3 "$H/lease.py" selftest
run lease.sh bash "$H/lease.sh" selftest
run push.sh bash "$H/push.sh" selftest
run cleanup.sh bash "$H/cleanup.sh" selftest
run part.py python3 "$H/part.py" --selftest
run codebase_map.py python3 "$H/codebase_map.py" --selftest
run cover_check.py python3 "$H/cover_check.py" --selftest
run order_check.py python3 "$H/order_check.py" --selftest
run leak_scan.py python3 "$H/leak_scan.py" --selftest
run commit_guard.sh bash "$H/commit_guard.sh" --selftest
run readings.py python3 "$H/readings.py" --selftest
run flash_cost.py python3 "$H/flash_cost.py" --selftest
run handoff_check.py python3 "$H/../../../harness/handoff_check.py" --selftest
run preflight.py python3 "$H/preflight.py" --selftest
run token_split.py python3 "$H/token_split.py" --selftest
run state_guard.py python3 "$H/state_guard.py" selftest
run state_split.py python3 "$H/state_split.py" selftest
run row_layout.py python3 "$H/row_layout.py" selftest
run appendlog_merge.py python3 "$H/appendlog_merge.py" selftest
run blind_judge.py python3 "$H/blind_judge.py" selftest
echo "== all: $([ $rc = 0 ] && echo hold || echo FAIL)"
exit $rc
