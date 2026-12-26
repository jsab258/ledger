# Keeping the Meridian line current, after a job ends
1. Only tracker.json is edited: one line per job, per step, per kind of piece. Everything counted on the page is counted from it.
2. The job's line: "where" pc, mac, cloud (third account, at most two at once) or later; state running, paused (waits for his word), waiting, done or stopped; "at" is its start, or its end once done; waiting and paused need "wait" in words. "slot" is its place in the order (1, 2, 3) or its day (Mon). "news" is the last thing that happened, with its time: rewrite it whenever a job saves something he would notice. A done job goes after a day or two. This is HIS list of everything (26 December, 22:32: "Put all that and track it on the meridian line page"): whatever is planned, started, paused or dropped is changed here the same hour.
3. Its step's line: ahead, next (its job lies ready), running (a running job names it in "steps"), done. Done needs "proof": who played it, or which report shows it.
4. "parts" on that line is [in the joined game, stands elsewhere, on paper, not begun]: what a job has joined moves to the first number, the sum stays.
5. "speed": add [hours, "what it was, date"] at the end of "times". The page shows the first and the last. Only measured hours, never a guess.
6. "headline", "needs" (text, url, link_text), "coming", "play": rewrite when they are no longer true. No forecast, no percentages. Dates he has been told stand in "dates" and nowhere else: "done" true or one sentence once kept; the page marks a date that passed without it as due.
7. Run python3 push_tracker.py OUT.json. It refuses what does not add up, sets the time, renews the copy inside index.html and prints the doc_id.
8. ArtifactData set on the page's url: collection tracker, that doc_id, file_path OUT.json, no if_version. One new document; open pages change by themselves.
9. Publish index.html again (same url, capabilities left out) only when its drawing changes. It is one file and needs no tracker.json beside it.
10. make_steps.py belongs to the old 65 steps and is no longer used. Documents without "shape": 2 are ignored by the page, so the old build cannot spoil it.
