# C2b recovery brief: the third and last attempt

Written 22 Dec 2026 by hb-20261222-1944-verify after the second failed verification (BUILD-METHOD 4.5, the escalation). For the builder of attempt 3 and the session that writes its slice brief. Where this brief and the step block (STAGE-1-PROMPT heading 5, C2b) differ, the block wins. Read C2b's we_already_have in build/STATE.json with it.

## The two failures

- Attempt 1 (failure note e42e3480c on stage-1-wip/C2b, build 29f21cb3bebb): check 6. The prototype's unnamed loops played over the new beds, one-shots were struck over themselves, the clock was a held tone, twelve mixes were one sound, the tea stall kept the wrong hours, a name was cleared from the harness's read, and nobody said the date. Attempt 2 mended all seven.
- Attempt 2 (failure note 29c48290e, build 1cdf2853951b): check 6 alone, on how the seventh was mended. Greeted one after another, six people give two date lines between them, against 3.6.3's ruled line that no shared street line is heard twice in one real hour anywhere. And the date line reads "It is the the fifteenth today." every day.

Nothing else was found wrong but the loudness in mend 3 below. On attempt 2's build O1 to O8, as they stood before O7's amendment, passed once each on both seeds; the lints, the data validator and the read-only guard were clean. Not reached, so for the next check: the oracles' second pass, the second route, and the regression (A5 was started and stopped with no verdict; the builder's own A4 O2 passed on both seeds).

## The oracles checked against their sources

O1 to O6 and O8 rest on their source lines and are kept. O7 was blind to both faults and is amended on stage-1-build (its README says how): it now reads every day's line for a doubled word, and greets six people on 15 October and in week five. It fails attempt 2 on both seeds and passes a scratch copy with mends 1 and 2 made. Not read by any oracle: the share of Christmas lines, a shared line once a week per street, and mend 3. Check 6 reads those.

## The branch: bring attempt 2 back first

stage-1-wip/C2b holds stage-1-build's game: every file the attempts changed outside build/ was put back by one commit (08f115dbd). Start by bringing attempt 2's work back whole, in the builder's copy:

`git checkout 62f26d9f2 -- data/lines/builder-owed.json data/sounds.json data/timetables.json src/audio.js src/events.js src/game/feel.js src/game/ledgerx.js src/game/out.js src/game/pieces/life.js src/hook.js src/main.js src/sound_hook.js src/talk_lines.js src/ui.js test/builder/c2b_dates_talk.mjs`

First check with `git diff --name-only $(git merge-base 62f26d9f2 origin/stage-1-build) origin/stage-1-build -- src data` that stage-1-build has not changed one of those files since (it had not at 19:55); merge by hand any it has. Tried by this session: the build then reads 1cdf2853951b. Decision lines B-271, B-272, B-273 and B-275 stand. Do not rebuild the sound.

## What attempt 3 must mend

1. The date line's words. data/timetables.json says the token {date_said} is the date as people say it, "the sixteenth", with its "the". So the template is at fault: in data/lines/builder-owed.json make it "It is {date_said} today." (both its text and its template), and leave the token.
2. A date line is a shared street line and keeps the street's rules. In src/talk_lines.js, fb answers with the date line before it looks at what the street has already said. Before giving one, see that this very line has not been said by anybody, in either street, within one real hour (1,800 game minutes), nor on this street within the week (the memory `here` and TALKING.sharedLineAgainOnStreetAfterDays already do this for the other shared lines); when it is given, write it into that memory. When no date line is free the person gives the ordinary small talk they gave before C2b. Keep: at most one date or Christmas line a person a day, and the Christmas shares of one in four and one in two. A shared line also counts as the one shared line of that talk (FBT.shared).
   The date should not be everybody's first answer: Ron's own lines ("Thirty years on the dock...") were lost behind it on 15 October. Let the seeded draw decide, so that own lines are still heard and somebody says the date on each day talked. O7 asks for at least one among six people.
3. A placed loop follows Frank. reconcile in src/sound_hook.js starts a loop with the loudness of the place where he came into range and never changes it: the cold store plant is -45.6 dB when he walks up to it and -36.5 dB when he is put beside it. Move the loop's gain as his distance changes, without restarting it and without an audible step, and with the lowering under a spoken line kept (O5).

Seen in the code and not measured: setBedDuck cancels the envelopes of a timed loop (the clock's tick, the tea stall, the winch) and holds each layer at its level until its source stops, so a line spoken beside them may turn a tick into a short tone. Look at it when touching the gains; one gain for the whole loop, lowered under a line, would leave the layers' own shapes alone.

## Before calling it ready

Update test/builder/c2b_dates_talk.mjs: it expects a date line from each of three people in a row, which is the fault itself. Then C2b O1 to O8 on both seeds, A5 on both seeds (talk), and A4 O2 (S01's walk) on both. Two oracle runs at once are safe on this machine. Read the lines people say, as a player would, before the hand-off.

## Limits

Third and last attempt, up to four slices; this is about one. If it fails, the step is set aside in build/DECISIONS.md with what fails; if a later step depends on it (order_check.py), a block and a row to his page follow.
