"""Job 2 of CREDIT-PLAN-2026-11-30.md, step 1: one Haiku request per saved details list.

    python production/research/bulk-api/details-rows/make_requests.py   # writes requests.jsonl beside itself

Each list text (production/research/lane/details-catalogue/text/*.txt) becomes one request asking for every
small detail the article names as one JSON line: what it is, the game system it belongs to, what triggers it.
Ranking by the catalogue's four tests is step 2 (Sonnet), after the rows are merged across games.
"""
import glob, json, os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", "..", ".."))
TEXT = os.path.join(ROOT, "production", "research", "lane", "details-catalogue", "text")

SYSTEM = (
    "You extract rows from an article listing small details in a video game. Output only JSON lines, one per "
    "detail the article itself names, in the article's order, nothing else. Each line: "
    '{"n": <order>, "detail": "<what happens, under 25 words, plain English>", '
    '"system": "<one of: people, crime-and-law, talk, animals, vehicles, weather-and-time, physics, '
    'body-and-clothes, home-and-shops, money, world-props, interface, audio, other>", '
    '"trigger": "<what the player does or what condition sets it off, under 15 words, or none>"}. '
    "Skip adverts, navigation, author notes and other articles' titles. If the text is not in English, "
    "write the rows in English. Never invent a detail the text does not state."
)


def main():
    out = os.path.join(HERE, "requests.jsonl")
    n = 0
    with open(out, "w", encoding="utf-8", newline="\n") as f:
        for p in sorted(glob.glob(os.path.join(TEXT, "*.txt"))):
            body = open(p, encoding="utf-8").read()
            rid = os.path.splitext(os.path.basename(p))[0][:64]
            game = rid.split("-")[0]
            req = {"id": rid, "model": "claude-haiku-5-5", "system": SYSTEM, "max_tokens": 6000,
                   "messages": [{"role": "user", "content": f"Game: {game}\n\nArticle:\n{body}"}]}
            f.write(json.dumps(req, ensure_ascii=False) + "\n")
            n += 1
    print(f"requests={n} file={out}")


if __name__ == "__main__":
    main()
