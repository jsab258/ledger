import csv, re
prompt = open('production/lane/build-plan/STAGE-1-PROMPT.md').read().splitlines()
steps = ["C25","C26","C27","C28","C29","C30","C31","C32","C33","C34","D1","D2","D3"]
blocks = {}
cur = None
for line in prompt:
    m = re.match(r'^### (C25|C26|C27|C28|C29|C30|C31|C32|C33|C34|D1|D2|D3) ', line)
    if m:
        cur = m.group(1); blocks[cur] = []
    elif line.startswith('### ') and cur:
        cur = None
    elif cur and line.startswith('Builds:'):
        blocks[cur].append(line[len('Builds:'):].strip())
rows = list(csv.DictReader(open('production/lane/build-plan/COVERAGE-1.csv')))
allok = True
for st in steps:
    block_ids = []
    for b in blocks[st]:
        block_ids += b.rstrip('.').split()
    cov = {r['id'] for r in rows if r['built_in_step'].strip() == st}
    missing = [x for x in block_ids if x not in cov]
    extra = sorted(cov - set(block_ids))
    ok = not missing and not extra
    allok = allok and ok
    print(f"{st}: Builds={len(block_ids)} coverage_rows={len(cov)} missing_from_coverage={missing} in_coverage_not_builds={extra} {'OK' if ok else 'MISMATCH'}")
print("ALL MATCH" if allok else "MISMATCHES FOUND")
