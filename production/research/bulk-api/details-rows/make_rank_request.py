"""Job 2 of CREDIT-PLAN-2026-11-30.md, step 2: merge and rank the rows by the catalogue's four tests (Sonnet 5.5).

    python production/research/bulk-api/details-rows/make_rank_request.py   # writes rank-request.jsonl beside itself

Input: rows.json (step 1, 599 rows from 22 lists over seven games) and the catalogue's current twenty
(production/research/lane/details-catalogue/CATALOGUE.md). Output asked for: merged details seen in several
games, ranked, each marked as already in the twenty or new.
"""
import json, os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", "..", ".."))
CAT = os.path.join(ROOT, "production", "research", "lane", "details-catalogue", "CATALOGUE.md")

SYSTEM = (
    "You rank small open-world game details for a game in development: LEDGER, set in a British harbour town in "
    "1990, one dense street on foot, a town that perceives, remembers and gossips about the player. Ranking tests, "
    "in order: (1) it serves what LEDGER is for (the town knows the player; position, not numbers); (2) players "
    "mention it across games or lists (count distinct games); (3) it fits one street in 1990 Britain; (4) cost, "
    "cheaper first when equal. LEDGER shows no alcohol, no gambling and no children; skip details that need them. "
    "Work only from the rows given; never invent a detail or a source."
)


def main():
    rows = json.load(open(os.path.join(HERE, "rows.json"), encoding="utf-8"))
    lines = [f"{i}|{r['game']}|{r.get('system','')}|{r.get('detail','')}|{r.get('trigger','')}" for i, r in enumerate(rows)]
    cat = open(CAT, encoding="utf-8").read()
    start = cat.find("| Rank |")
    end = cat.find("## Next tier")
    twenty = cat[start:end] if start >= 0 else ""
    user = (
        "THE CATALOGUE'S CURRENT TWENTY (from an earlier pass):\n" + twenty +
        "\n\nROWS (index|game|system|detail|trigger), 599 rows from 22 written lists over seven games:\n" + "\n".join(lines) +
        "\n\nTASK: (a) merge rows that describe the same kind of detail across games into one merged detail; "
        "(b) list the 40 best merged details for LEDGER by the four tests, best first, as a Markdown table with "
        "columns: rank | merged detail (under 25 words) | games (distinct, count) | row indexes | in the twenty? "
        "(its rank, or NEW) | LEDGER form in 1990 (under 20 words); (c) after the table, at most 10 lines: which of "
        "the current twenty these rows do not support at all, and which NEW details should enter the twenty, each "
        "with its reason in one line."
    )
    req = {"id": "details-rank", "model": "claude-sonnet-5-5", "system": SYSTEM, "max_tokens": 24000,
           "messages": [{"role": "user", "content": user}]}
    with open(os.path.join(HERE, "rank-request.jsonl"), "w", encoding="utf-8", newline="\n") as f:
        f.write(json.dumps(req, ensure_ascii=False) + "\n")
    print("rank request written, rows", len(rows))


if __name__ == "__main__":
    main()
