#!/usr/bin/env bash
# The compiled town's own checks, all of them, run here on Linux: the C# goldens (PerceptionGolden), Soak, CoreTests and
# SaveChaos from the C# source of truth, then the C++ copy compiled for the browser against the same golden table.
#   bash evening-town/check/core.sh            everything (about six minutes)
#   bash evening-town/check/core.sh quick      the C# four only (about one minute)
set -u
HERE=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd); REPO=$(cd "$HERE/../.." && pwd)
export ONE_SIM_WORK=${ONE_SIM_WORK:-/home/claude/town-work/osw}
S="$REPO/tools/lane/one-sim/one-sim.sh"; rc=0
bash "$S" reference || rc=1
export DOTNET_ROOT=$ONE_SIM_WORK/dotnet8/lib/dotnet DOTNET_CLI_HOME=$ONE_SIM_WORK/dotnet-home DOTNET_CLI_TELEMETRY_OPTOUT=1 DOTNET_NOLOGO=1
L=$ONE_SIM_WORK/logs/run-savechaos.log
if "$DOTNET_ROOT/dotnet" build "$REPO/ledger/SaveChaos/SaveChaos.csproj" -c Release -v q --artifacts-path "$ONE_SIM_WORK/sc" > "$ONE_SIM_WORK/logs/build-savechaos.log" 2>&1; then
  ( cd "$ONE_SIM_WORK" && timeout 900 "$DOTNET_ROOT/dotnet" "$ONE_SIM_WORK"/sc/bin/SaveChaos/release/SaveChaos.dll ) > "$L" 2>&1
  if [ $? -eq 0 ]; then echo "ok   SaveChaos: $(tail -n 1 "$L")"; else echo "FAIL SaveChaos (see $L): $(tail -n 2 "$L")"; rc=1; fi
else echo "FAIL SaveChaos did not build: $(tail -n 5 "$ONE_SIM_WORK/logs/build-savechaos.log")"; rc=1; fi
[ "${1:-}" = quick ] && exit $rc
bash "$S" wasm || rc=1
bash "$S" test || rc=1
bash "$S" selftest || rc=1
bash "$S" breaker --brief || rc=1
exit $rc
