#!/usr/bin/env bash
# The stage 1 launch commit (BUILD-METHOD 4.6, "Launch"; brief production/lane/advisor/jobs/LAUNCH-PREP-1.md item 2).
# The advisor runs it once, in daytime, right after pasting HEARTBEAT-PROMPT-STAGE1.md into the heartbeat task:
#   bash production/lane/build-plan/launch.sh --dry      compose and check everything and print what it would do;
#                                                        pushes and deletes nothing (it makes local git objects only)
#   bash production/lane/build-plan/launch.sh            do it
#   add --asked-only to bring up only canon.md and RULINGS.md (see BRING_UP_DESIGN below)
# From any clone of jsab258/ledger (blob-filtered is fine); it fetches each branch on its own. It never forces a
# push, never writes main, wip, lane-2026-11, stage-1-phase0 or the calibration branches, and changes no
# scheduled task.
#
# What it does:
#  1. Refuses if stage-1-build or stage-1-lease already exists on origin, or if stage-1-phase0's head lacks the
#     dry run's tool commits and the launch prep's (REQUIRED_COMMITS).
#  2. Composes stage-1-build's first commit on stage-1-phase0's head:
#     - the paths in LAUNCH-EXCLUDE.txt (lane-2026-11's copy) left out;
#     - test/oracles/ empty; harness/ exactly as stage-1-phase0 has it, frozen (STATE.json records its tree);
#     - brought up from lane-2026-11: canon.md and RULINGS.md (STAGE-1-PROMPT heading 3), and the build's design
#       inputs, which stage-1-phase0 holds only in older copies (BRING_UP_DESIGN);
#     - the four role briefs, production/lane/build-plan/roles/*.md, as build/briefs/ (STAGE-1-PROMPT heading 0);
#     - build/STATE.json by heartbeat.py --new-state: every step of STAGE-1-PROMPT heading 5 as todo, checked to be
#       BUILD-METHOD section 5's order and COVERAGE-1.csv's steps;
#     - build/.gitignore keeping build/artifacts/ out of git (4.6).
#  3. Checks the composition; any failure and nothing is pushed.
#  4. Makes stage-1-lease holding build/STAMP, stopped.
#  5. Deletes every trial ref (stage-1-trial, stage-1-trial-lease, stage-1-trial-wip/*). The calibration branches
#     stay: BUILD-METHOD does not say to delete them, and the checkers' verdicts on them are owed before A1.
set -euo pipefail

REQUIRED_COMMITS=(e3eaa0709 81474f91c a7ac355a7 70556e76e)  # dry run: trial refs, the checkpoint; launch prep: hand-off schema and unclean stops, harness pieces just in time
BRING_UP_ASKED=(canon.md RULINGS.md)
BRING_UP_DESIGN=(production/lane/build-plan/BUILD-METHOD.md production/lane/build-plan/STAGE-1-PROMPT.md
                 production/lane/build-plan/FINISH-1.md production/lane/build-plan/COVERAGE-1.csv
                 production/lane/build-plan/STAGES.csv production/lane/build-plan/LAUNCH-EXCLUDE.txt
                 production/lane/blueprint)
ROLES=(build verify review gate)

DRY=0; ASKED_ONLY=0
for a in "$@"; do
  case "$a" in
    --dry) DRY=1 ;;
    --asked-only) ASKED_ONLY=1 ;;
    *) sed -n '2,8p' "$0"; exit 2 ;;
  esac
done
BRING_UP=("${BRING_UP_ASKED[@]}")
[ "$ASKED_ONLY" = 1 ] || BRING_UP+=("${BRING_UP_DESIGN[@]}")

REPO=$(git rev-parse --show-toplevel)
cd "$REPO"
SCR=$(mktemp -d "${TMPDIR:-/tmp}/ledger-launch-XXXXXX")
trap 'rm -rf "$SCR"' EXIT
say() { printf '%s\n' "$*"; }
fail() { say "LAUNCH REFUSED: $*"; exit 1; }
FAILS=0
check() { if [ "$1" = ok ]; then say "  ok    $2"; else say "  FAIL  $2"; FAILS=$((FAILS + 1)); fi; }

say "== Fetching each branch on its own"
for b in lane-2026-11 stage-1-phase0; do
  git fetch -q origin "+refs/heads/$b:refs/remotes/origin/$b" || fail "could not fetch $b"
done
REMOTE=$(git ls-remote origin 'refs/heads/stage-1-*')
for b in stage-1-build stage-1-lease; do
  if printf '%s\n' "$REMOTE" | grep -q "refs/heads/$b\$"; then fail "$b already exists on origin; the launch runs once"; fi
done
PHASE0=$(git rev-parse origin/stage-1-phase0)
LANE=$(git rev-parse origin/lane-2026-11)
say "  stage-1-phase0 $PHASE0"
say "  lane-2026-11   $LANE"
for c in "${REQUIRED_COMMITS[@]}"; do
  git merge-base --is-ancestor "$c" "$PHASE0" 2>/dev/null || fail "stage-1-phase0 lacks commit $c"
done
say "  stage-1-phase0 holds ${REQUIRED_COMMITS[*]}"

say "== Composing stage-1-build's first commit"
export GIT_INDEX_FILE="$SCR/index"
git read-tree "$PHASE0"
drop() { git ls-files -z -- "$1" | git update-index -z --force-remove --stdin; }
git show "$LANE:production/lane/build-plan/LAUNCH-EXCLUDE.txt" > "$SCR/exclude.txt"
EXCLUDE=()
while IFS= read -r line; do
  p=${line%% # *}; p=${p%%[[:space:]]}
  case "$p" in ""|"#"*) continue ;; esac
  EXCLUDE+=("$p")
done < "$SCR/exclude.txt"
for p in "${EXCLUDE[@]}"; do drop "$p"; done
say "  left out (LAUNCH-EXCLUDE.txt): ${EXCLUDE[*]}"
drop test/oracles
for p in "${BRING_UP[@]}"; do
  git rev-parse -q --verify "$LANE:$p" >/dev/null || fail "lane-2026-11 has no $p"
  drop "$p"
  git ls-tree -r -z "$LANE" -- "$p" | git update-index -z --index-info
done
say "  brought up from lane-2026-11: ${BRING_UP[*]}"
for r in "${ROLES[@]}"; do
  blob=$(git rev-parse "$LANE:production/lane/build-plan/roles/$r.md" 2>/dev/null) || fail "lane-2026-11 has no roles/$r.md"
  git update-index --add --cacheinfo "100644,$blob,build/briefs/$r.md"
done
say "  role briefs: build/briefs/{build,verify,review,gate}.md"
blob=$(printf 'artifacts/\n' | git hash-object -w --stdin)
git update-index --add --cacheinfo "100644,$blob,build/.gitignore"

mkdir -p "$SCR/hb"
git show "$PHASE0:tools/lane/build/heartbeat.py" > "$SCR/hb/heartbeat.py"
git show "$PHASE0:tools/lane/build/readings.py" > "$SCR/hb/readings.py"
git show "$LANE:production/lane/build-plan/STAGE-1-PROMPT.md" > "$SCR/prompt.md"
git show "$LANE:production/lane/build-plan/BUILD-METHOD.md" > "$SCR/method.md"
git show "$LANE:production/lane/build-plan/COVERAGE-1.csv" > "$SCR/coverage.csv"
python3 "$SCR/hb/heartbeat.py" --new-state "$SCR/prompt.md" > "$SCR/state-new.json"
NOW=$(TZ=Europe/Zurich date -Iseconds)
HARNESS_TREE=$(git rev-parse "$PHASE0:harness")
EXCL_JSON=$(printf '%s\n' "${EXCLUDE[@]}" | python3 -c 'import json,sys;print(json.dumps([l.strip() for l in sys.stdin if l.strip()]))')
BRING_JSON=$(printf '%s\n' "${BRING_UP[@]}" | python3 -c 'import json,sys;print(json.dumps([l.strip() for l in sys.stdin if l.strip()]))')
python3 - "$SCR" "$NOW" "$PHASE0" "$LANE" "$HARNESS_TREE" "$EXCL_JSON" "$BRING_JSON" <<'PY'
import csv, json, re, sys
scr, now, phase0, lane, htree, excl, bring = sys.argv[1:8]
st = json.load(open(scr + "/state-new.json"))
st["launch"] = {"at": now, "by": "advisor, production/lane/build-plan/launch.sh", "from_phase0": phase0,
                "brought_up_from_lane": lane, "brought_up": json.loads(bring), "left_out": json.loads(excl),
                "note": "BUILD-METHOD 4.6 launch: every step todo; the first firing opens A1."}
st["harness_frozen"] = {"tree": htree, "from": phase0, "rule": "only a verifier amends harness/, with an audit line (4.12)"}
json.dump(st, open(scr + "/state.json", "w"), indent=1)
open(scr + "/state.json", "a").write("\n")
ids = [s["id"] for s in st["steps"]]
method = open(scr + "/method.md", encoding="utf-8").read()
sec5 = method[method.index("## 5. The prompt skeleton"):]
sec5 = sec5[:sec5.index("\n## 6.")] if "\n## 6." in sec5 else sec5
order = re.findall(r"^\| ([A-D]\d+[a-z]?) ", sec5, re.M)
cov = {r["built_in_step"] for r in csv.DictReader(open(scr + "/coverage.csv", encoding="utf-8"))} - {"P0"}
res = {"n": len(ids), "first": ids[0] if ids else None, "shares": st.get("shares_sum"),
       "all_todo": all(s["status"] == "todo" for s in st["steps"]),
       "method_order": ids == order, "coverage_steps": set(ids) == cov,
       "missing_in_coverage": sorted(set(ids) - cov), "coverage_not_in_prompt": sorted(cov - set(ids))}
json.dump(res, open(scr + "/state-check.json", "w"))
PY
blob=$(git hash-object -w "$SCR/state.json")
git update-index --add --cacheinfo "100644,$blob,build/STATE.json"
TREE=$(git write-tree --missing-ok)  # --missing-ok: a blob-filtered clone keeps its blobs on origin; without it git fetches all 2.4 GB
unset GIT_INDEX_FILE

MSG="$SCR/msg.txt"
{
  say "Stage 1 launch: stage-1-build from stage-1-phase0, every step todo"
  say ""
  say "BUILD-METHOD 4.6's launch commit, made by production/lane/build-plan/launch.sh (LAUNCH-PREP-1) at $NOW."
  say "From stage-1-phase0 at $PHASE0, which holds the dry run's tool commits (e3eaa0709 trial refs and"
  say "per-ref fetch, 81474f91c the checkpoint) and the launch prep's (a7ac355a7 HANDOFF.json's schema and"
  say "unclean stops in heartbeat.py, 70556e76e harness pieces just in time)."
  say "harness/ frozen as stage-1-phase0 has it (tree $HARNESS_TREE); test/oracles/ empty; build/STATE.json lists"
  say "every step of STAGE-1-PROMPT heading 5 as todo in BUILD-METHOD section 5's order; the first firing opens A1."
  say "Left out (LAUNCH-EXCLUDE.txt): ${EXCLUDE[*]}."
  say "Brought up from lane-2026-11 at $LANE: ${BRING_UP[*]}."
  say "Role briefs: build/briefs/build.md, verify.md, review.md and gate.md, from production/lane/build-plan/roles/."
  say "build/.gitignore keeps build/artifacts/ (screen logs, keyframes, recordings) out of git."
} > "$MSG"
COMMIT=$(git commit-tree "$TREE" -p "$PHASE0" -F "$MSG")
STAMP_NOW=$(date -u +%Y-%m-%dT%H:%M:%S+00:00)
RUN="launch-$(TZ=Europe/Zurich date +%Y%m%d-%H%M)"
printf '{\n "run": "%s",\n "role": "advisor",\n "step": "-",\n "claimed": "%s",\n "refreshed": "%s",\n "state": "stopped"\n}\n' "$RUN" "$STAMP_NOW" "$STAMP_NOW" > "$SCR/STAMP"
sb=$(git hash-object -w "$SCR/STAMP")
st=$(printf '100644 blob %s\tSTAMP\n' "$sb" | git mktree)
lt=$(printf '040000 tree %s\tbuild\n' "$st" | git mktree)
LEASE=$(git commit-tree "$lt" -m "Lease: stopped at the stage 1 launch ($RUN)")
say "  launch commit $COMMIT (local)"
say "  lease commit  $LEASE (local; build/STAMP stopped)"

say "== Checks"
c=$(python3 -c 'import json,sys;r=json.load(open(sys.argv[1]));print("ok" if r["n"]==60 and r["shares"]==100.0 and r["all_todo"] and r["first"]=="A1" else "x")' "$SCR/state-check.json")
check "$c" "STATE.json: $(python3 -c 'import json,sys;r=json.load(open(sys.argv[1]));print("%d steps, shares %s, all todo: %s, first %s" % (r["n"], r["shares"], r["all_todo"], r["first"]))' "$SCR/state-check.json")"
c=$(python3 -c 'import json,sys;print("ok" if json.load(open(sys.argv[1]))["method_order"] else "x")' "$SCR/state-check.json")
check "$c" "the steps in BUILD-METHOD section 5's order"
c=$(python3 -c 'import json,sys;r=json.load(open(sys.argv[1]));print("ok" if r["coverage_steps"] else "x")' "$SCR/state-check.json")
check "$c" "the same steps as COVERAGE-1.csv's built_in_step (P0 aside) $(python3 -c 'import json,sys;r=json.load(open(sys.argv[1]));print("" if r["coverage_steps"] else "missing %s, extra %s" % (r["missing_in_coverage"], r["coverage_not_in_prompt"]))' "$SCR/state-check.json")"
[ "$(git rev-parse "$TREE:harness")" = "$HARNESS_TREE" ] && c=ok || c=x
check "$c" "harness/ exactly as stage-1-phase0 has it"
[ -z "$(git ls-tree -r --name-only "$TREE" -- test/oracles)" ] && c=ok || c=x
check "$c" "test/oracles/ empty"
c=ok; for p in "${EXCLUDE[@]}"; do [ -z "$(git ls-tree -r --name-only "$TREE" -- "$p")" ] || c=x; done
check "$c" "every LAUNCH-EXCLUDE.txt path left out (${#EXCLUDE[@]})"
c=ok; for p in "${BRING_UP[@]}"; do [ "$(git rev-parse "$TREE:$p")" = "$(git rev-parse "$LANE:$p")" ] || c=x; done
check "$c" "every brought-up path identical to lane-2026-11's (${#BRING_UP[@]})"
c=ok; for r in "${ROLES[@]}"; do [ "$(git rev-parse "$TREE:build/briefs/$r.md")" = "$(git rev-parse "$LANE:production/lane/build-plan/roles/$r.md")" ] || c=x; done
check "$c" "the four role briefs in build/briefs/"
BUILD_FILES=$(git ls-tree -r --name-only "$TREE" -- build | tr '\n' ' ')
[ "$BUILD_FILES" = "build/.gitignore build/STATE.json build/briefs/build.md build/briefs/gate.md build/briefs/review.md build/briefs/verify.md " ] && c=ok || c=x
check "$c" "build/ holds only .gitignore, STATE.json and the briefs ($BUILD_FILES)"
HASHED_ON=$(git show "$TREE:harness/ready-start.json" | python3 -c 'import json,sys;print(json.load(sys.stdin)["hashed_on"])')
c=ok; for p in tools/lane/one-sim tools/lane/prototype/project/package-lock.json; do [ "$(git rev-parse "$HASHED_ON:$p" 2>/dev/null)" = "$(git rev-parse "$TREE:$p" 2>/dev/null)" ] || c=x; done
check "$c" "the ready-made start's inputs (the town's source, the lock file) unchanged since it was hashed on ${HASHED_ON:0:9}"
# the folders the checks read, written into a scratch folder: first one batched fetch of the blobs this clone lacks
# (a blob-filtered clone fetches them one by one otherwise, and git archive fetched every blob of the tree, 2.4 GB)
X="$SCR/tree"; mkdir -p "$X"
XPATHS=(harness build tools/lane/build tools/lane/build-plan tools/lane/blueprint tools/lane/checkers
        production/lane/blueprint production/lane/build-plan content canon.md RULINGS.md)
git cat-file --batch-check='%(objectname)' --batch-all-objects --buffer 2>/dev/null | sort > "$SCR/have.txt"
git ls-tree -r "$TREE" -- "${XPATHS[@]}" | awk '$2 == "blob" {print $3}' | sort -u | comm -23 - "$SCR/have.txt" > "$SCR/want.txt"
if [ -s "$SCR/want.txt" ]; then
  git -c fetch.negotiationAlgorithm=noop fetch -q origin --no-tags --no-write-fetch-head --recurse-submodules=no \
    --filter=blob:none --stdin < "$SCR/want.txt" || fail "could not fetch the blobs the checks read"
fi
GIT_INDEX_FILE="$SCR/x-index" git --work-tree="$X" checkout -q "$TREE" -- "${XPATHS[@]}"
run_tool() {  # name, command...: ok on exit 0
  local name=$1; shift
  if out=$("$@" 2>&1); then check ok "$name"; else check x "$name"; printf '%s\n' "$out" | tail -n 8 | sed 's/^/        /'; fi
}
run_tool "harness/make_frozen.py check: the whitelist and the scans match the brought-up data" python3 "$X/harness/make_frozen.py" check
run_tool "cover_check.py on the launch tree" python3 "$X/tools/lane/build/cover_check.py"
run_tool "order_check.py on the launch tree" python3 "$X/tools/lane/build/order_check.py"
run_tool "handoff_check.py --selftest" python3 "$X/harness/handoff_check.py" --selftest
run_tool "leak_scan.py over the launch tree's harness, build, tools and design folders" python3 "$X/tools/lane/build/leak_scan.py" --tree "$X"
# the commit guard over the launch's changes; a file already over 500 KB on stage-1-phase0 (a long blueprint chapter
# brought up in a newer copy) is named, not refused: the launch makes no file oversize that was not so already
GUARD=$(bash "$X/tools/lane/build/commit_guard.sh" "$PHASE0" "$COMMIT" 2>&1) && c=ok || c=x
KNOWN=""
if [ "$c" = x ]; then
  c=ok
  while IFS= read -r line; do
    case "$line" in
      "REFUSED "*)
        p=${line#REFUSED }; p=${p%%: *}
        size=$(git cat-file -s "$PHASE0:$p" 2>/dev/null || echo 0)
        if [ "$size" -gt 512000 ] && [[ "$line" == *"over 500 KB"* ]]; then KNOWN="$KNOWN $p"; else c=x; say "        $line"; fi ;;
    esac
  done <<< "$GUARD"
fi
check "$c" "commit_guard.sh over the launch commit's changes${KNOWN:+ (already over 500 KB on stage-1-phase0, so not new:$KNOWN)}"
printf '[]\n' > "$SCR/norows.json"
HB=$(python3 "$X/tools/lane/build/heartbeat.py" --state "$X/build/STATE.json" --stamp "$SCR/STAMP" --readings "$SCR/norows.json" --now "$NOW" | head -n 3 | tr '\n' ' ')
case "$HB" in "verify why: A1 needs opening step: A1 "*) c=ok ;; *) c=x ;; esac
check "$c" "heartbeat.py on the launch state and stopped lease: $HB"

TRIAL=$(printf '%s\n' "$REMOTE" | awk '{print $2}' | grep -E '^refs/heads/stage-1-trial($|-lease$|-wip/)' || true)
CALIB=$(printf '%s\n' "$REMOTE" | awk '{print $2}' | grep -E '^refs/heads/stage-1-calibration/' | sed 's#refs/heads/##' | tr '\n' ' ' || true)

say "== The plan"
say "  push stage-1-build  = $COMMIT (new branch, parent stage-1-phase0 ${PHASE0:0:9})"
say "  push stage-1-lease  = $LEASE (new branch, build/STAMP stopped, run $RUN)"
for r in $TRIAL; do say "  delete ${r#refs/heads/}"; done
say "  keep ${CALIB:-no calibration branches}(BUILD-METHOD does not say to delete them; their verdicts are owed before A1)"

if [ "$FAILS" -gt 0 ]; then fail "$FAILS check(s) failed; nothing pushed or deleted"; fi
if [ "$DRY" = 1 ]; then say "== Dry run: nothing pushed or deleted"; exit 0; fi

say "== Launching"
git push -q origin "$COMMIT:refs/heads/stage-1-build" || fail "the push of stage-1-build was refused"
git push -q origin "$LEASE:refs/heads/stage-1-lease" || fail "the push of stage-1-lease was refused (stage-1-build is up; heartbeat.py waits until the lease exists)"
for r in $TRIAL; do git push -q origin --delete "$r" && say "  deleted ${r#refs/heads/}"; done
say "  stage-1-build and stage-1-lease are on origin; the next firing opens A1."
say "== Next, the advisor: the start row and the row asking for gate 1's twins on his page (4.7)"
