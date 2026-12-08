# Ron's and Darren's acted voice: the options

ACCT2-NIGHT-1, job B, step 3. Written 8 December 2026 on his work Mac, for the advisor, who puts the choice to him on a listening page. The research behind it, with every source and its date: production/research/lane/ACTED-REFERENCE-2026-12-08.md. The choice is his.

## Shortfalls first

1. No acted recording of a British man was found under an open licence that covers synthesis, with the speaker's consent to cloning. Every acted English corpus found is non-commercial, research-only or a woman's voice (EmoV-DB, EARS, Expresso, EU-Emotion, EMNS). So option (a) of the brief has no source today.
2. No samples were made tonight. Pocket's weights on Hugging Face are gated (a signed-in account must accept the terms), the brief forbids signing in, and the ungated Pocket cannot take a reference. Chatterbox's weight files (1.06 GB and 2.13 GB) are over the 1 GB limit for this Mac. His PC, which has Pocket and both references, renders the samples.
3. Every option that voices the lines still uses the VCTK speakers p227 (Ron) and p286 (Darren). Their consent covers speech research, not game characters: a risk he accepted in writing (allowlist entry 16). Adding feeling to their voices moves further from what they recorded; it is the same risk, larger, and stays his.
4. Nothing here has been heard. Every figure for feeling, accent drift and speed below is untried for these two voices unless it says measured.
5. The lines carry no feeling label. Options 1 to 3 need one per line (calm, threat, joke, upset and so on); that is a short writing-lane job in the cloud, not PC time, and is not done.

## The options

| | Way | Allowlist | Keeps Pocket as the voice (5.6.1) | Watermark (D50) | PC hours for all 287 lines, two takes each and the gate | Shortfalls |
|---|---|---|---|---|---|---|
| 1 | Hybrid: Chatterbox speaks a short clip in each VCTK voice with each feeling (its exaggeration control); that clip becomes Pocket's reference for the lines of that feeling | Yes (entries 1 and 16) | Yes | Pocket's outputs have none yet (open since D50) | About 2.5 to 4: Chatterbox installed and about 40 short reference clips (under 0.5 h); Pocket over about 18 minutes of speech twice (under 1 h, UNCONFIRMED speed for whole lines: the measured figure is 0.3 s to first sound); the take gate over 574 takes (about 1.3 h at about 8 s a take, an estimate) | Untried whether Pocket carries feeling from a reference, rather than only the timbre; may come out as flat as today |
| 2 | Chatterbox speaks the prepared lines itself, from the VCTK references, exaggeration set per line | Yes (entry 1) | No: prepared lines in Chatterbox, live talk in Pocket, so a character may sound a little different between the two; his yes needed because 5.6.1 casts on Pocket | Yes, built in (Perth) | About 2 to 8: on his graphics card about 0.5 to 1 h of rendering, on the processor about 2 to 6 h (both estimates, unmeasured), plus the gate (about 1.3 h) and the install | Accent drift unmeasured (Pocket drifted American on Darren's old voice); live and prepared voices may not match |
| 3 | VoxCPM2 with acting direction in brackets per line | No: needs his yes for a new entry (Apache-2.0, which would pass) | No, as option 2 | None | About 16 to 17: measured on his PC on 29 September at about 25 times real time on the processor, so about 7.5 h a take, two takes, plus the gate; two nights unattended | Ron's four directed takes passed the gate on 29 Sep; Darren's present voice (p286) untried; 4.7 GB; no watermark |
| 4 | Leave the 287 lines as subtitles | Nothing to add | Not voiced | Not needed | None | His ruling of 25 September (an acted reference) stays unmet; the game is whole without them (BUILD-METHOD 4.13: a line shows its subtitle until a file arrives) |
| baseline | Today's flat VCTK reference in Pocket, for comparison on the page | Yes | Yes | None yet | About 2 to 3 for all lines (render and gate) | Carries no feeling: the reason for this job |

Also seen, not an option yet: Kyutai's 228 CC0 donated voices (consent given for this use, but the donation terms were unreachable tonight, the files carry no sex, age or accent, and they are read, not acted), and Zonos v0.1 (Apache-2.0, an emotion input; not on the allowlist, untried). Either could come back if options 1 and 2 fail.

## The listening page: what his PC renders

The same four lines per character, one for each feeling, chosen from BRIEF.json:

| Feeling | Ron | Darren |
|---|---|---|
| calm | ron.greet-frank.07: "Afternoon, Frank. Tea's on, if you want it." | darren.in-rain.05: "Look at the road. It's a mirror." |
| threat | ron.crime-face.01: "I saw the face. I'll not forget it." | darren.crime-face.02: "Oi, you! Nice face. I'll remember it!" |
| joke | ron.bumped.07: "Watch the kerb, boss. It's still there." | darren.rain-starts.03: "Rain. Great. My hair will never recover." |
| upset | s1.l02.ron_kirby.02: "It's not your name he's after. It's whether Mickey's is still Mickey's. That were mine to put to you, and I were late." | darren.in-rain.04: "My pager's wet. I'm wet. We're both useless." |

For each option that is on the allowlist (1, 2 and the baseline; 3 only after his yes), dry 16-bit mono WAV under 500 KB, into media/pc/samples/ron_darren/OPTION/<line id>.wav on pc-results, each through tools/voice-live/take_gate.py (accent over the take and in 2.5 s windows, the words heard back, likeness to the reference) before it goes on the page. Heard blind, as the October recasting page was.

## Recommendation

Render options 1, 2 and the baseline for the eight lines above first: about an hour of his PC's time once Chatterbox is installed. If option 1 carries the feeling and passes the gate, it is the way: it stays on the allowlist, keeps Pocket as the one voice for live and prepared lines, and costs about 2.5 to 4 PC hours for all 287 lines. If it comes out flat, option 2 is next (on the allowlist, watermarked, about 2 to 8 hours), at the price of prepared lines that may sound a little different from live talk. Option 3 only if both fail and he adds VoxCPM2 to the allowlist. Until a file passes, the lines stay subtitles (option 4), which costs nothing and breaks nothing.

Owed before any of it: the feeling label for each of the 287 lines (a cloud writing job), and his yes to the listening page's winner.
