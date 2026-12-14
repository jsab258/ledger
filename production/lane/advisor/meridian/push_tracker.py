#!/usr/bin/env python3
"""Write tracker.json as a new database document in collection tracker (doc_id printed) for an ArtifactData set without if_version.
His rule, 12 Dec: one approval for the page, then updates without asking him. The page reads this document live;
a new version of the page is published only when the page itself changes. Usage: python3 push_tracker.py OUT.json"""
import json, sys, os
here = os.path.dirname(os.path.abspath(__file__))
t = json.load(open(os.path.join(here, "tracker.json"), encoding="utf-8"))
json.dump({"json": json.dumps(t, ensure_ascii=False), "updated": t.get("updated")}, open(sys.argv[1], "w", encoding="utf-8"), ensure_ascii=False)
u = str(t.get("updated") or "")
print(u)
print("doc_id: u-" + "".join(ch for ch in u[:16] if ch.isdigit()))  # write as a NEW document in collection tracker, no if_version
