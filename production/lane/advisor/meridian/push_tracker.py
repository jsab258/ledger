#!/usr/bin/env python3
"""Write tracker.json as the page's database document (tracker/current) for an ArtifactData set.
His rule, 12 Dec: one approval for the page, then updates without asking him. The page reads this document live;
a new version of the page is published only when the page itself changes. Usage: python3 push_tracker.py OUT.json"""
import json, sys, os
here = os.path.dirname(os.path.abspath(__file__))
t = json.load(open(os.path.join(here, "tracker.json"), encoding="utf-8"))
json.dump({"json": json.dumps(t, ensure_ascii=False), "updated": t.get("updated")}, open(sys.argv[1], "w", encoding="utf-8"), ensure_ascii=False)
print(t.get("updated"))
