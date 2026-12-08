# An acted delivery for Ron and Darren: the ways, free and within the allowlist

ACCT2-NIGHT-1, job B, step 1. Written on his work Mac on 8 December 2026 by a local Claude Code session (his second account), for the advisor. Every source below was read on 8 December 2026 unless it says otherwise. Anything not confirmed at its source is marked UNCONFIRMED.

## Why this is asked

Ron's 153 and Darren's 134 prepared lines in pc-inbox's build/pc/BRIEF.json are held. His ruling of 25 September (RULINGS.md: "Ron's and Darren's lines made in advance use an acted reference") wants an acted reference. Their Pocket TTS voices come from VCTK reference recordings (Ron p227; Darren p286, Newcastle, 23, since 26 October), and VCTK is read speech, so a generated line carries the reference's flat reading. Pocket's terms forbid cloning a voice without the speaker's explicit and lawful consent (THIRD-PARTY.md, "The live voice", Pocket TTS row). Together these 287 lines are about 18 minutes of speech (Ron 1,502 words, about 10.0 minutes; Darren 1,213 words, about 8.1 minutes, by the brief's own length ranges).

What the casting sheets ask (production/casting/*/SHEET.md on stage-1-build): Ron, 58, a former docker, "low, worn, tired; decency without softness"; Darren, 25, "quick, ingratiating, never still", a young northern Englishman's voice.

## The questions, written first

1. Is there an acted or dramatic recording of a British adult man, under an open licence that covers reuse in speech synthesis, whose speaker has released it for that use (Pocket's consent term), in an accent near Ron's or Darren's?
2. If not acted, is there any open recording whose speaker explicitly consented to voice cloning, and does it hold British men of the right age and region?
3. Which local tools can add feeling to a line from today's VCTK references, and does each one's licence pass the allowlist (ledger-v2/research/license-allowlist.md, which is law)?
4. Can Pocket itself carry feeling, given only a reference?
5. Can Pocket and the references be fetched and run on this Mac without a sign-in, to make samples tonight?
6. What would each way cost in PC hours for all 287 lines?

## What was found

### 1. Acted recordings under an open licence (option a)

None passes. Every acted English corpus found is either non-commercial, research-only, not British, or not a man.

| Source | What it is | Licence line, as read | Consent to cloning | Fits Ron or Darren? |
|---|---|---|---|---|
| EmoV-DB (https://www.openslr.org/115/, licence at https://github.com/numediart/EmoV-DB/blob/master/LICENSE.md) | Emotional speech, 2 men and 2 women, English | "you are agreeing to the 'Non-commercial Purposes' condition"; commercial use by contacting the authors | Not stated | No: non-commercial; accent not British (UNCONFIRMED, the README names the speakers only) |
| EARS, via Kyutai's voice list (https://huggingface.co/kyutai/tts-voices, README) | 107 speakers with emotion takes | "Attribution-NonCommercial 4.0 International. Non-commercial use only." | Not stated | No: non-commercial (allowlist never-ship 1 refuses non-commercial voice outputs in kind) |
| Expresso, the same README | Expressive conversational speech | "Attribution-NonCommercial 4.0 International. Non-commercial use only." | Not stated | No |
| EU-Emotion Voice Database (https://www.repository.cam.ac.uk/items/e5988693-2863-41dd-bc76-63d517b53f68; the article, doi 10.3758/s13428-018-1048-1) | 54 actors, 20 emotions, a British English set | The repository's CC BY 4.0 is the article's; the database is "available for scientific use" (its abstract) | Not stated | No: scientific use only. Ages and sexes of the British set UNCONFIRMED |
| EMNS (https://www.openslr.org/136/; https://arxiv.org/abs/2305.13137) | Acted British English storytelling, eight emotions | OpenSLR lists "Apache 2.0" | Not stated | No: one speaker, a woman (the paper's abstract) |
| Alba MacKenna, in Kyutai's voice list (README above) | Characters voice-acted by the performer herself | "Released under the CC BY 4.0 licence" | The kind that would pass: a performer releasing her own acted takes | No: a woman. It shows the shape a passing source would have, and none for a British man was found |

One web search (8 Dec 2026, "emotional acted speech dataset British English male actors licence CC BY commercial use") found nothing better. A search is not proof of absence: UNCONFIRMED that no such source exists.

### 2. Open recordings with consent to cloning (not acted)

| Source | Licence line, as read | Consent position | Fits? |
|---|---|---|---|
| Kyutai's Unmute Voice Donation Project, voice-donations/ in https://huggingface.co/kyutai/tts-voices | "Voices of volunteers submitted through our Unmute Voice Donation Project, licensed as CC0"; 228 voices, June 2025 to February 2026 | Donors gave their voices for this purpose, which is the closest to Pocket's "explicit and lawful consent" of anything found. The donation page's own terms (https://unmute.sh/voice-donation) returned "Bad Gateway" on 8 Dec, so what donors agreed to is UNCONFIRMED | Unknown: the 228 files are named by code only (for example 0a67.wav), with no sex, age or accent, and they are read, not acted. Finding a British man of 58 or a Geordie of 25 among them means listening to all of them |
| Voice-Zero (https://github.com/OwenTyme/voice-zero, README) | Its voices directory is "CC0-licensed samples" from LibriVox and Archive.org; a second directory holds emotional variants made with Chatterbox | LibriVox readers released their readings to the public domain, which is not consent to cloning. They are named, identifiable people, which the allowlist's never-ship 5 ("cloned real voices ... identifiable real people") reads as out; the ruling of 24 September covers only anonymous research volunteers | No |
| VCTK, today's references (credited in THIRD-PARTY.md) | CC BY 4.0 | Volunteers consented to speech research, not to game characters; he accepted that risk in writing (allowlist entry 16, his pick of 19 November) | Yes, as now: but read speech |

### 3. Tools that add feeling from today's references (option b)

| Tool | Licence, as read | On the allowlist? | How it adds feeling | Evidence |
|---|---|---|---|---|
| Chatterbox, Resemble AI (https://huggingface.co/ResembleAI/chatterbox, model record and README) | "license: mit" | Yes, entry 1: "Chatterbox (MIT, keep watermark)" | "emotion exaggeration control": an exaggeration value (default 0.5; about 0.7 and up for drama) and a cfg value for pace | Every output carries Resemble's Perth watermark (README), which meets D50. Not yet tried on Ron's or Darren's references. 500M parameters: its files are over this job's 1 GB limit on the Mac, so it was not fetched tonight |
| Chatterbox's output as Pocket's reference (a hybrid) | MIT, then CC BY 4.0 | Both tools allowlisted | Chatterbox speaks a short line in Ron's or Darren's VCTK voice with each feeling; that clip becomes Pocket's reference for the lines of that feeling. Voice-Zero's README describes the same move ("emotional variations" made with Chatterbox from plain samples) | UNTRIED for these voices: whether Pocket carries the feeling, rather than only the timbre, is the open question |
| VoxCPM2, OpenBMB | Apache-2.0 (the repository's own record of 29 Sep: production/casting/acting-2026-09-29/README.md, read on stage-1-build) | No: needs his yes for an entry | Acting direction in brackets before the line | Measured on his PC on 29 Sep: all four of Ron's directed takes passed the accent and word gate (likeness 0.64 to 0.76); Darren's came out English but not his then-Scottish voice (Darren is now p286, Newcastle, so that result no longer settles him); about 25 times real time on the processor; 4.7 GB |
| Zonos v0.1, Zyphra (https://huggingface.co/Zyphra/Zonos-v0.1-transformer, model record) | "license: apache-2.0" | No: needs his yes | An emotion vector input (UNCONFIRMED at its README tonight: only the record was read) | None in this repository |

Not considered: XTTS-v2 and F5-TTS official weights (never-ship 1, non-commercial); any paid service or hiring (the brief, and 5.6.2's "No paid voice service and no hiring, ever").

### 4. Pocket's own control

Pocket takes a reference and a text; this session found no emotion or style control in its record. UNCONFIRMED: its README was not read in full tonight. Feeling can only come in through the reference.

### 5. Can samples be made on this Mac tonight?

No. Pocket's weights (https://huggingface.co/api/models/kyutai/pocket-tts, read 8 Dec) are "gated": "auto": a download needs a signed-in Hugging Face account that has accepted the access terms. The brief forbids signing in, so the condition "each reference downloads freely" fails at the model itself. The ungated twin, kyutai/pocket-tts-without-voice-cloning (record read 8 Dec: not gated, CC BY 4.0), cannot take a reference, so it cannot speak in Ron's or Darren's voice. The VCTK references would download freely (Kyutai's list holds p227's and p286's sentence 23 under vctk/, CC BY 4.0), but without Pocket there is nothing to render them with here. Samples are left for his PC, which already has Pocket and both references.

### 6. Cost in PC hours

Written in RON-DARREN-VOICE-OPTIONS.md (production/lane/build-plan/), from the 18 minutes of speech above and the speeds this repository has measured.

## Sources (all read 8 December 2026 unless stated)

- https://huggingface.co/api/models/kyutai/pocket-tts (gated: auto; cc-by-4.0)
- https://huggingface.co/api/models/kyutai/pocket-tts-without-voice-cloning (not gated; cc-by-4.0)
- https://huggingface.co/kyutai/tts-voices (README, file list)
- https://huggingface.co/ResembleAI/chatterbox (README, model record)
- https://huggingface.co/Zyphra/Zonos-v0.1-transformer (model record only)
- https://www.openslr.org/115/ and https://github.com/numediart/EmoV-DB/blob/master/LICENSE.md
- https://www.openslr.org/136/ and https://arxiv.org/abs/2305.13137 (abstract)
- https://www.repository.cam.ac.uk/items/e5988693-2863-41dd-bc76-63d517b53f68 (record page)
- https://github.com/OwenTyme/voice-zero (README)
- https://unmute.sh/voice-donation (Bad Gateway: not read)
- In the repository (stage-1-build, read 8 Dec): THIRD-PARTY.md, ledger-v2/research/license-allowlist.md, RULINGS.md, production/casting/ron-kirby/SHEET.md, production/casting/darren-milner/SHEET.md and voice-2026-10-26/REVIEW.md, production/casting/acting-2026-09-29/README.md
