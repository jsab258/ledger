#!/usr/bin/env bash
# The first command of every firing (BUILD-METHOD 4.6): kill leftover browsers and the build's node processes,
# free the test ports, and prune /tmp, screen logs and keyframes older than the last two runs.
#   tools/lane/build/cleanup.sh [REPO]        REPO: the build's folder (default the current one)
#   tools/lane/build/cleanup.sh selftest
# Node processes are the build's only when their command line names the repository, harness/, test/ or a
# Playwright driver, so the session's own tools are never touched. Runs live in REPO/build/artifacts/runs/<run>
# (screen logs, keyframes, recordings; outside git); the newest two are kept. LEDGER_TEST_PORTS lists the ports
# the harness serves on (default 8765 8766 9222). /tmp: the harness's scratch folders (det-lint-*, dead-rules-*,
# data-val-*, ro-guard-*, lease-*, ledger-*) older than 60 minutes.
set -u
clean() {
  local repo=${1:-$PWD} killed=0 freed=0 pruned=0 p
  for pat in 'chrom(e|ium).*(--headless|--remote-debugging)' 'headless_shell' "node .*($repo|/harness/|/test/oracles/|/test/drivers/|playwright)"; do
    for pid in $(pgrep -f "$pat" 2>/dev/null); do
      [ "$pid" = "$$" ] && continue
      kill "$pid" 2>/dev/null && killed=$((killed+1))
    done
  done
  for port in ${LEDGER_TEST_PORTS:-8765 8766 9222}; do
    if fuser -s "$port/tcp" 2>/dev/null; then fuser -k -s "$port/tcp" 2>/dev/null; freed=$((freed+1)); fi
  done
  local runs="$repo/build/artifacts/runs"
  if [ -d "$runs" ]; then
    for d in $(ls -1t "$runs" | tail -n +3); do rm -rf "${runs:?}/$d"; pruned=$((pruned+1)); done
  fi
  find /tmp -maxdepth 1 \( -name 'det-lint-*' -o -name 'det-empty-*' -o -name 'dead-rules-*' -o -name 'data-val-*' -o -name 'ro-guard-*' -o -name 'lease-*' -o -name 'ledger-*' \) -mmin +60 -exec rm -rf {} + 2>/dev/null
  echo "CLEANUP: $killed processes stopped, $freed ports freed, $pruned old runs pruned"
}
selftest() {
  local t ok=0 bad=0; t=$(mktemp -d)
  mkdir -p "$t/repo/build/artifacts/runs"
  for n in 1 2 3 4; do mkdir -p "$t/repo/build/artifacts/runs/run-$n"; echo k > "$t/repo/build/artifacts/runs/run-$n/screen.jsonl"; touch -d "-$((10 - n)) minutes" "$t/repo/build/artifacts/runs/run-$n"; done
  (exec -a "chromium --headless=new --planted" sleep 120) & local b=$!
  (exec -a "node $t/repo/test/drivers/S01/run.mjs" sleep 120) & local n=$!
  (exec -a "node /opt/some-session-tool/server.js" sleep 120) & local keep=$!
  python3 -m http.server 8766 --bind 127.0.0.1 >/dev/null 2>&1 & local srv=$!
  mkdir -p /tmp/ledger-planted-old && touch -d '-2 hours' /tmp/ledger-planted-old
  sleep 1
  LEDGER_TEST_PORTS="8766" clean "$t/repo" >/dev/null
  sleep 0.5
  chk() { if [ "$1" = 0 ]; then echo "ok   $2"; ok=$((ok+1)); else echo "FAIL $2"; bad=$((bad+1)); fi; }
  ! kill -0 $b 2>/dev/null; chk $? "a leftover headless browser stopped"
  ! kill -0 $n 2>/dev/null; chk $? "a leftover node driver of the build stopped"
  kill -0 $keep 2>/dev/null; chk $? "a node process that is not the build's left alone"
  ! fuser -s 8766/tcp 2>/dev/null; chk $? "the test port freed"
  [ "$(ls "$t/repo/build/artifacts/runs" | sort | tr '\n' ' ')" = "run-3 run-4 " ]; chk $? "runs older than the last two pruned (run-3 and run-4 kept)"
  [ ! -d /tmp/ledger-planted-old ]; chk $? "an old scratch folder in /tmp pruned"
  kill $keep $srv 2>/dev/null; rm -rf "$t"
  echo "$ok of $((ok+bad)) hold"; [ $bad = 0 ]
}
case "${1:-}" in
  selftest) selftest ;;
  *) clean "${1:-$PWD}" ;;
esac
