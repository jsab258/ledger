# A5: the three routes as ruled (2b.7) and the written floor with the act menu (2b.8)

30 November 2026, adoption helper A5. Nothing here is applied: the main session applies the edits in part 2 in order.

## For the story lane

- S09's Wednesday job, its ghost route (a lead to write): on night 3 (Wednesday, "Wednesday, same again", data/jobs/envelope_landing.json), Frank leaves car two at the office, carries the envelope under the dark coat alone by the yards' lane behind the warehouses, slow in the dark (the back_way key), waits in a warehouse doorway until the night-beat constable's footsteps have passed along the quay, and hands it over under the overhang by the ticket window, out of the lamp, to the old firm's man, the only one who sees him; the go-between form of the same route is the lane's own row (a driver carries it; the cut comes back short; the landing men hold that he did not come).
- Note: the prompt's S09 does not name its night job. Reading it as the landing's night 3 rests on decision 15's timing (BUILD-PLAN: the span ends Wednesday night) and the job file's "nights 1, 3, 5 and 7". If the lane meant another job (Darren's tip on Iveson's hut, S12), the same shape applies: the lane, by night, unseen by the constable's beat.
- Story-lane costs listed now: (1) one authored lead per route per job and beat: 54 job files, 62 spine cards and 25 side cards, three leads each (ghost, talker, schemer): 423 leads, each a line said by a person in the town plus its traces (data); (2) a Routes field and a second fallback on each spine card (CHECK-STORY-ENGINE, SE1); (3) the written floor's lines (2b.8 below; count owed by the lane against INVENTORY).

## 1. Re-check

Opened at source this job:
- RULINGS.md on wip, fetched fresh (git show FETCH_HEAD:RULINGS.md, 30 Nov). `grep -n ghost`: no hit. The builder has not written the ghost, talker, schemer ruling there. The genre line (23 Sep; 25 Nov, advisor 386, his A) still reads "three or more routes (talk or menace, stealth or cunning, force)". The pad ruling is there as "25 Nov (advisor 399): pad players have typists' powers: each talk act (offer, threat, promise, claim, lie, rumour, bluff) reachable from suggested lines when it fits; free wording adds colour, never power." The 23 Sep offline line is there: "the authored street carries on, an in-character brush-off and a small sign; a reply later than 2 s becomes a written line (24 Nov)." The 1 Oct "Mixed" suggested lines line is there.
- The route definitions: production/lane/helper/story/STORY-ENGINE-PASS-2026-11-28.md SE1 (a beat card holds "its three routes (ghost, talker, schemer; section 7)") and section 7 ("Routes as his ruling names them: ghost (unseen: stealth, absence, a go-between), talker (talk, promise, menace in words), schemer (cunning: a setup, a plant, playing one side off). Force is always there too and is not counted."), with its 18 beat rows. CHECK-STORY-ENGINE: SE1 stands; the lane's cards lack a routes field. queue-briefs/Q02b-depth-audit.md item 2b.7 and HELPER-STATE item 7 name the ruling. JAFAR-DECISIONS and CONTRADICTIONS do not hold it. The review (STEP1-CHECK2-REVIEW, must-fix 2) says the same. So the ruling is cited where it is stored (the story lane and the brief), and the RULINGS line is a builder's job.
- Run A G3 (DEPTH-GAP-DESIGNS run A) in full, and CHECK2-DEPTH part 2 (c) row A G3 with its three fixes. Changed from G3: rule 1's definitions replaced by the story lane's (G3 put cunning and a borrowed coat in the ghost and made the schemer "through others"; the lane puts cunning in the schemer and a go-between in the ghost: must-fix 2, decision 11). Sending someone in his place is now the ghost when its point is Frank's absence; acting through a third party's own motive (a tip, a plant, setting one side on another) is the schemer.
- FOUNDATION C.3 ("Each route of G25 is a set of step states that any deed can meet, by any hand"), law 7, law 8, A.2, B.3 (rule 1: a mark only where the actor as held is Frank, or someone held to be Frank's man on Frank's business; rule 7: the ghost needs no reading) and B.5. G3 rule 4 (credit by belief) now writes through B.3 rule 1, so a third party credited for Frank's scheme gains the giver's regard (G07's ladder for anyone about anyone) and Frank gains no mark; but a go-between held to be Frank's man does mark Frank (B.3 rule 1's second clause; paper-chaos F24). CHECK2 wrote "through G4"; G4 is now B.3 (G26's reading), so the citation changed, not the substance.
- BLUEPRINT.md's binding line (line 23), BLUEPRINT-12 G25, G26, G27, G29, G07, BLUEPRINT-07 7.17 and GD-03 (already "by someone else (a crewman sent) counts as met"), BLUEPRINT-03 3.5.6. GD-03 is kept; the new part is a step met by a stranger acting on what Frank planted, and credit by belief.
- The job data: data/jobs/ (54 files, envelope_landing.json read whole) and data/schemas.json. schemas.json defines jobs under files_to_come, "jobs/<id>.json": each step's keys carry a "way" (key, back_way, force, talk, pay, threat, watch, route, choice) and no route name. So gap D4-22 gets a schema edit (edits 6 and 7), optional fields until the lane tags the jobs, then checked.
- S09: ONE-SHOT-PROMPT S09 ("follows the night's job"; "the job under watch (3 to 6 real minutes)"), STORIES-DIGEST S09, NEW-STORIES N06 (the gap "S09's job under watch names no unseen route") and gap 1, BUILD-PLAN (span to Wednesday night), ONE-SHOT-PROMPT S04 and S05 (the carry and its four branches), SPINE-CARDS S02 and S03 ("Wednesday, same again"; asks on nights 3, 5, 7), envelope_landing.json.
- Run B D5 (DEPTH-GAP-DESIGNS run B) in full, CHECK2-DEPTH row B D5 with its four fixes, and the review's should-fix 2 (scope) and its note on R01. BLUEPRINT-03 3.6.1, 3.6.3 (unprompted remarks, which do not answer Frank, so offline answers are a new line set), 3.6.5, 3.6.6, 3.6.7 (offline offered "as an equal choice"), 3.6.8; BLUEPRINT-06 6.7 and RT-14 (the ten acts); BLUEPRINT-08 8.6.1 and the 2 s part's open gap ("whether the late live reply itself is shown as the written line, or a prepared written line plays, is not said"). The floor settles that gap: a prepared written line for the same act plays (R01).
- Ledger v2 L5.2, L5.4 (the claim builder) and L7 (claims about a secret); CONTRADICTIONS X-7 (the 22:21 ruling, settled by the claim builder). RULINGS' seven talk acts all sit inside RT-14's ten: a lie and a bluff are a claim marked invented; a rumour is a claim told to a third party. So one builder over RT-14's ten covers the ruling, as CHECK2 fix 1 says.
- RULES-R01-R23: R01 (its fallback clause "a failed, late, cut or refused reply gives way at once to the written line for the same act") is absorbed into 3.6.6; the rest of R01 (law 1: talk voices the store and never writes it) stays a candidate. R20 (a typed line is at most one act, answered in character, patience by temper) is absorbed whole into 6.7.
- STAGES.csv: G25 stage 1 (S05 first carry), 7.17 stage 1, 3.6.6 stage 1, 6.7 stage 1, 8.6.1 stage 1 ("S01 talk must work with written lines"), RT-14 stage 1.
- Paper-chaos registers (PART-1 to PART-7, F01 to F40) and the blind-chaos register (BF01 to BF23): verdicts in part 3.

Changed from the accepted designs, in short: route definitions from the story lane (must-fix 2); credit written through B.3 (CHECK2 fix 1); the binding line replaced and cited (fix 2); leads listed as a story-lane cost (fix 3). D5: one builder over RT-14's ten acts (fix 1); the street's offline answers scoped by should-fix 2, not every townsperson by every act (fix 2 narrowed); a claim told to a townsperson is counted among the acts that change state, because it writes a holding (L7, B.5), which is my reading of should-fix 2's rule, not its list; line count listed now (fix 3); the floor kept if a local model ships (fix 4).

Not settled here (for the keeper or him):
- G29's style bots still name "stealth" and "pacifist talker" beside the ghost; under the ruling stealth is inside the ghost. Q10 already uses ghost, talker, schemer, brute, clean firm and a patient player. Not edited (not my part); the keeper should align G29.
- NEW-STORIES N03 ("Lee's £15 three ways") labels its branches force, talk, cunning. Under the ruling its "cunning" branch (a held fact put to Lee quietly) is the talker's menace in words; it has no ghost or schemer branch. For the build plan's owner.
- If the story lane's count of floor lines is large, the scope is his question (CLAUDE.md: ask about scope). Recommended answer is the scope written here.

## 2. Edits

<<<EDIT production/lane/blueprint/BLUEPRINT.md>>>
<<<OLD>>>
- Play styles without a skill tree (advisor 386): every job and beat has three or more routes (talk or menace, stealth or cunning, force), each leaving its own traces; the town's per-person reading of Frank (feared, trusted, quiet, cruel, generous) decides what each allows (7.17).
<<<NEW>>>
- Play styles without a skill tree: every job and beat has three routes, ghost (unseen: stealth, absence, a go-between), talker (talk, promise, menace in words) and schemer (cunning: a setup, a plant, playing one side off), each leaving its own traces; force is always open too and is not counted; a step is a state any hand can meet. His ruling as stored by the story lane (production/lane/helper/story/STORY-ENGINE-PASS-2026-11-28.md section 7 and SE1) and the depth audit's brief (production/lane/queue-briefs/Q02b-depth-audit.md, 2b.7); it replaces advisor 386's "talk or menace, stealth or cunning, force", which RULINGS on wip still carries until the builder replaces that line. The town's per-person reading of Frank (feared, trusted, quiet, cruel, generous) decides what each allows (7.17, G25).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-12-general-rules.md>>>
<<<OLD>>>
- What it says: Every job card and every spine beat names at least three routes: talk or menace, stealth or cunning, force. Each route is a set of the job's step states (GD-03 already lets any route meet a step), and each leaves its own traces: talk leaves people who heard him and what he promised; stealth leaves objects moved, doors forced and glimpses; force leaves bodies, marks and witnesses.
<<<NEW>>>
- What it says: Every job card and every spine beat names three routes, as his ruling names them (stored by the story lane, STORY-ENGINE-PASS-2026-11-28.md section 7): ghost (unseen: stealth, absence, a go-between), talker (talk, promise, menace in words) and schemer (cunning: a setup, a plant, playing one side off). Force is always open at every step by the fight model (1.3.4) and is not counted among the three. Each route is a set of the job's step states (GD-03 already lets any route meet a step), and each leaves its own traces: the ghost leaves things moved, doors forced, glimpses and a go-between who knows; the talker leaves people who heard him and what he promised or threatened; the schemer leaves a planted story or thing that can be traced back and a third party who acted and may learn who started it; force leaves bodies, marks and witnesses.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-12-general-rules.md>>>
<<<OLD>>>
- Parts that cite it (5): 3.1.4, 2.12.2, 3.5.6, RT2-04, 3.1.2
- Status: proposed; DECIDED within canon for him to overturn; working values from Monday's pass.
<<<NEW>>>
- Parts that cite it (5): 3.1.4, 2.12.2, 3.5.6, RT2-04, 3.1.2
- Depth audit (30 Nov, 2b.7): steps met by any hand. (1) A step is a state of the world, never a method ("Lee's debt settled on the book by Friday", "the Widow's boat stopped this week"); it is met by that state whoever brought it about: Frank's hand, a man he sent, or a stranger acting on a story Frank planted (FOUNDATION C.3: a set of step states any deed can meet, by any hand). (2) Credit follows belief: the giver credits whoever he holds did it (G01, G03); the step settles either way, and only regard and reading move by belief. The reading writes its marks through G26 (FOUNDATION B.3 rule 1): a mark for Frank only where the giver holds Frank, or Frank's man on Frank's business, as the actor; so a third party credited for Frank's scheme gains the giver's regard (G07's ladder, which runs for anyone about anyone) and Frank gains nothing, unless Frank tells the giver and his claim is weighed (G03, Ledger L7). A go-between held to be Frank's man carries Frank's menace and marks Frank (paper chaos F24). (3) Sending someone in his place is the ghost when its point is Frank's absence; acting through a third party's own motive (a tip, a plant, setting one side on another) is the schemer. (4) A scheme that fails (the third party does nothing, the tip is not believed) fails forward: the step stays open and the job settles by the clock (3.5.6, law 6). (5) Data per job and beat: each step's state and its "needs a face" flag; each key tagged ghost, talker, schemer or force; one authored lead per route, said by a person in the town ("You'll not get past his dog. Mind, his brother-in-law can't stand him"), with the traces it leaves (data/schemas.json, jobs). The leads reach Frank only as people's suggestions in talk and as Ledger lines naming the step as a state; nothing is listed on screen. The leads are story-lane content (cost: 54 jobs, 62 spine cards, 25 side cards, three leads each). (6) Numbers, first values to run: each route within twice the middle route's pounds an hour (G27, economy run with routes, C-549); each pure route bot reaches every ending its style allows (G29). Combination test: Ron's job, Lee Drewery's £15 by Friday. Ghost: Frank takes goods to the debt's value from Lee's shed by night, unseen, and the book takes what they fetch. Talker: terms to his face at the rank with dockers by (£5 tonight, £5 each Friday). Schemer: Frank tells Lee's brother-in-law, who holds a grudge (G08), that Lee boasts he will never pay Mickey's nephew; the brother-in-law pays it to stop the shame and tells Lee why. The step is met each time; Ron credits Frank in the first two only, unless Frank tells him; the brother-in-law gains Ron's regard; Lee's grudge falls on his brother-in-law, not Frank, until someone tells him who started it. Law 7. Rules: G25, G22, G26, G07, G03, G27, G29; R08, R09. Stage 1 for steps as states and the tags (S05's first carry); leads authored with each stage's jobs.
- Status: ruled for the route names (his ruling as the story lane stores it; the RULINGS line owed by the builder); the step and credit rule DECIDED within canon for him to overturn; working values from Monday's pass.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-07-shape.md>>>
<<<OLD>>>
- How it works: KCD2's play styles with no skill tree (his ruling of 25 Nov, advisor 386, his A): every job and every story beat has three or more routes (talk or menace, stealth or cunning, force), each leaving different traces (talk leaves people who heard him and what he promised; stealth leaves things moved, doors forced and glimpses; force leaves bodies, marks and witnesses).
<<<NEW>>>
- How it works: KCD2's play styles with no skill tree (his ruling of 25 Nov, advisor 386, his A, with the routes as he later named them, stored by the story lane: STORY-ENGINE-PASS-2026-11-28.md section 7): every job and every story beat has three routes, ghost (unseen: stealth, absence, a go-between), talker (talk, promise, menace in words) and schemer (cunning: a setup, a plant, playing one side off), and force is always open too and not counted; each leaves different traces (the ghost leaves things moved, doors forced, glimpses and a go-between who knows; the talker leaves people who heard him and what he promised or threatened; the schemer leaves a planted story or thing that can be traced back and a third party who acted; force leaves bodies, marks and witnesses). A step is a state any hand can meet, and credit follows belief (G25).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-07-shape.md>>>
<<<OLD>>>
- Whole-game pass, on paper today: the brute works end to end; the ghost, the talker, stealth, the clean firm and a second run work partly; the schemer does not (rumours, framing, planting and tips not built: G01, G13, G15).
<<<NEW>>>
- Whole-game pass, on paper today: the brute works end to end; the ghost, the talker, stealth, the clean firm and a second run work partly; the schemer does not (rumours, framing, planting and tips not built: G01, G13, G15).
- Depth audit (30 Nov, 2b.7): the routes are his three (ghost, talker, schemer; force open, not counted), as BLUEPRINT.md's binding line now says; stealth is part of the ghost. The schemer's tools are designed in the version 2 drafts but not yet adopted (orders, crew R10; plants, crew R15; tips, justice J4; planted stories, Ledger L4; the claim builder, Ledger L5.4), so the schemer stays "partly" until they are. A step met by another's deed counts the same, and credit and reading move by belief (G25's depth line; FOUNDATION C.3 and B.3). The story lane writes one lead per route per job and beat (its cost) and the missing ghost routes first, beginning with S09's Wednesday job (N06's gap). Law 7. Rules: G25, G26, G27, G29. Stage 1. RULINGS on wip still carries advisor 386's older wording; the builder replaces that line from his stored answer.
<<<END>>>

<<<EDIT production/lane/blueprint/data/schemas.json>>>
<<<OLD>>>
           "x-note-wave2": "route (a way through: road, water, foot, cab) and choice (a decision, not a lock) added by wave 2; how holds the words"
          }
         }
        },
        "x-note": "three ways to every lock"
       },
       "fail": {
        "type": [
         "string",
         "null"
        ]
       }
<<<NEW>>>
           "x-note-wave2": "route (a way through: road, water, foot, cab) and choice (a decision, not a lock) added by wave 2; how holds the words"
          },
          "style": {
           "type": "string",
           "enum": [
            "ghost",
            "talker",
            "schemer",
            "force"
           ],
           "x-note-depth-2b7": "the route this way belongs to, by his ruling as the story lane stores it (STORY-ENGINE-PASS-2026-11-28.md section 7): ghost (unseen: stealth, absence, a go-between), talker (talk, promise, menace in words), schemer (cunning: a setup, a plant, playing one side off); force always open, never counted among the three (G25)"
          }
         }
        },
        "x-note": "three ways to every lock"
       },
       "fail": {
        "type": [
         "string",
         "null"
        ]
       },
       "state": {
        "type": "string",
        "pattern": "^[a-z0-9_.:-]+$",
        "x-note-depth-2b7": "the world state that meets the step, never a method (G25; FOUNDATION C.3): any hand that brings it about meets the step"
       },
       "needs_face": {
        "type": "boolean",
        "x-note-depth-2b7": "true where the step needs Frank's face (the sit-down, the inspector, Ellis reading the line, Danny on the quay); said in the Ledger before the week (G25)"
       }
<<<END>>>

<<<EDIT production/lane/blueprint/data/schemas.json>>>
<<<OLD>>>
    "src": {
     "type": "string"
    }
   },
   "x-rules": [
    "every step \"at\" is a places.json or rooms.json id",
    "every break-in step has three keys"
   ]
<<<NEW>>>
    "src": {
     "type": "string"
    },
    "leads": {
     "type": "array",
     "items": {
      "type": "object",
      "required": [
       "style",
       "by",
       "words"
      ],
      "properties": {
       "style": {
        "type": "string",
        "enum": [
         "ghost",
         "talker",
         "schemer"
        ]
       },
       "by": {
        "type": "string",
        "pattern": "^[a-z0-9_.:-]+$",
        "x-note": "the person in the town who suggests it (a people/<id>.json id)"
       },
       "words": {
        "type": "string",
        "x-note": "the suggestion as said; TO WRITE (story lane) until written"
       },
       "traces": {
        "type": "array",
        "items": {
         "type": "string"
        }
       }
      }
     },
     "x-note-depth-2b7": "one authored lead per route, reaching Frank only as a person's suggestion in talk; story-lane content (G25)"
    }
   },
   "x-rules": [
    "every step \"at\" is a places.json or rooms.json id",
    "every break-in step has three keys",
    "depth audit 2b.7: over all its steps a job's keys carry at least one ghost, one talker and one schemer style; force is not counted; checked once the story lane has tagged the job, reported as a count until then",
    "depth audit 2b.7: every job has one lead per route (ghost, talker, schemer) and every step a state"
   ]
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-03-story.md>>>
<<<OLD>>>
- Status: ruled (his ruling or canon). Coverage row: 3.6.6.
<<<NEW>>>
- Status: ruled (his ruling or canon). Coverage row: 3.6.6.
- Depth audit (30 Nov, 2b.8), the act menu (the pad ruling): every act the reader knows is always reachable from suggested lines when it fits the moment; free wording adds colour, never power (his ruling of 25 Nov 22:21, RULINGS on wip advisor 399; FOUNDATION law 8 and A.2; CONTRADICTIONS X-7). The act menu is the Ledger's claim builder (Ledger v2 L5.4) widened to all ten of RT-14's acts: one builder, not two. Among the suggested lines, each act that fits the moment shows as a ready line where the moment gives its nouns (the person present, the debt on the book, Ledger lines that bear on the talk, L5.2), and one entry per act opens the builder for any other noun Frank holds: question (ask about a person, place, deed or thing), agree, refuse, offer (an amount he carries, for a thing or an act), threat (a deed against a person or thing, unless), promise (a deed, by when), claim (a person did a deed, marked true or invented; true only for what he holds in ink or pencil; a lie and a bluff are a claim marked invented, a rumour a claim told to a third party), insult, small talk, leave (always). "Fits the moment" uses the same conditions under which a typed line would be read, so the menu never hides an act a typist could make there. Letters, tips and the sale of a fact use the same builder (paper chaos F23; BF13). Online the "Mixed" lines of 1 Oct stand on top for colour; the menu is there whatever the model does.
- Depth audit (30 Nov, 2b.8), the written floor: when live talk is absent (offline chosen at the AI notice, 3.6.7), late (a reply later than 2 s, R10) or spent (8.6.1's spending stop), Frank's line is the act's written template filled with its nouns, and the answer is a written line chosen by the Core by act and state; a failed, late, cut or refused reply gives way at once to the written line for the same act, and what was said stays held (R01's fallback clause, absorbed; this also answers 8.12.2's open gap: a prepared written line plays). Scope, by the review's should-fix 2: (1) written answers by act and state (what the speaker holds, his reading of Frank at the 0.5 mark, B.3, and the outcome the Core decided) for every key scene, spine beat, job giver and sit-down, as the key scenes' reading variants already are (decision 36); (2) templated answers for ordinary townspeople only where an act changes state: a question answered from what he holds (slots filled from his holdings, B.5, by the one disclosure rule, paper chaos F28, so the Core decides what is told in both modes; seen said plainly, told said as "I heard"), a yes or no to an offer, an ask or a threat, and a claim heard (believed or "Who told you that?", Ledger L7); shared by role (his kind and trade: shopkeeper, landlord, docker, driver, officer, rival's man, passer) and worded by temper; (3) for the rest, his 23 Sep ruling: an in-character brush-off and a small sign. The tension between that ruling and 3.6.7's "equal choice" is settled this way within his rulings: every state change is reachable offline, colour is not. 3.6.3's street lines are unprompted remarks and answer nothing, so (1) and (2) are a new line set: its count is a story-lane cost listed now (structure: speakers x acts that fit x states for (1); roles x the four state-changing acts x outcomes x three temper bands for (2); Frank's ten act templates; first estimate, not counted: about 2,100 lines for (1) and about 500 for (2), on top of INVENTORY's 5,300 not yet written); if the lane's count is large it is a scope question for him. The floor stays even if a local model ships (8.7, re-tested every three months), because the spending stop needs it. Edges: offline the typing box is not shown, so no typed line goes unread; a spending stop mid-scene finishes the scene on the floor from the next turn; states are the only output that matters, so an offline sit-down ends in the state it would online. Bar: a pad-only bot plays the stage offline through the act menu and reaches every ending its style allows, with no beat waiting on a model (G29; the stage test of one whole run per style by pad alone). Combination tests: offline, Frank bluffs at the sit-down at Grace's about a secret he cannot source: the menu offers "claim: [person] did [deed]", marked invented; the answer comes from the sit-down's table by L7 (fit, and how Frank could know); a low-nerve hearer may yield; the outcome is the online one. Offline, Frank asks the grocer where Lee drinks his tea: the grocer, holding "Lee at the caff most mornings" told, answers from the shopkeeper template "I heard he's in the caff of a morning"; asked about the weather, the brush-off. Law 8. Rules: G24, G29, G03, G01, G02; R01 (fallback clause), R20; RT-14; Ledger L5.4, L7. Stage 1 (3.6.7 offers offline before the first talk; 8.6.1 "S01 talk must work with written lines").
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-06-interface.md>>>
<<<OLD>>>
Each typed line is read into one act (offer, threat, promise, claim and so on).
<<<NEW>>>
Each typed line is read into at most one of RT-14's ten acts (question, agree, refuse, offer, threat, promise, claim, insult, small talk, leave) with its nouns, the same shape the act menu builds, so typists and pad players make the same acts (3.6.6's act menu, the pad ruling of 25 Nov 22:21); whatever its form (repeated, very long, in another language, nonsense) it is answered in character, in English, by the speaker's temper, each person's patience runs out by temper and ends the talk, and the oddity is remembered like any act (R20, absorbed).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-06-interface.md>>>
<<<OLD>>>
- Status: decided. Coverage row: 6.7.
<<<NEW>>>
- Status: decided. Coverage row: 6.7.
- Depth audit (30 Nov, 2b.8): the talk screen carries the act menu (3.6.6): the acts that fit the moment among the suggested lines, each opening the Ledger's claim builder (Ledger v2 L5.4, widened to RT-14's ten acts) for any noun Frank holds; on a pad the menu is shown at once, on a keyboard with Tab. Offline, late or spent (3.6.7, 8.6.1), the typing box is not shown, the menu stays and the written floor answers (3.6.6); the small sign is the same as today (3.6.1). No number, meter or odds on the menu: a claim marked true is offered only where Frank holds it in ink or pencil, which is the only hint (law 1: Frank does not see minds). Free wording adds colour, never power: a typed line and a built line with the same act and nouns have the same outcome. Law 8. Rules: G24, R20, R01 (fallback clause); RT-14. Stage 1.
<<<END>>>

## 3. Changelog, status changes, fix verdicts

Changelog lines:
- 2026-11-30 depth audit 2b.7: the three routes are his (ghost, talker, schemer; force open, not counted) in BLUEPRINT.md's binding line, G25 and 7.17; steps are states met by any hand; credit follows belief and writes through B.3; schema tags (style, state, needs_face, leads) added to the job schema; S09's Wednesday ghost route named for the story lane (source: STORY-ENGINE-PASS-2026-11-28.md section 7 and SE1; run A G3 with CHECK2-DEPTH's three fixes; STEP1-CHECK2-REVIEW must-fix 2; FOUNDATION C.3, B.3; gap D4-22).
- 2026-11-30 depth audit 2b.8: the act menu (the claim builder over RT-14's ten acts, one builder) and the written floor (answers by act and state for scenes, beats, job givers and sit-downs; templated role answers only where an act changes state; the 23 Sep brush-off for the rest; kept if a local model ships) in 3.6.6 and 6.7; R01's fallback clause and R20 absorbed (source: run B D5 with CHECK2-DEPTH's four fixes; STEP1-CHECK2-REVIEW should-fix 2; RULINGS 25 Nov advisor 399 and 23 Sep; CONTRADICTIONS X-7; FOUNDATION law 8, A.2; Ledger v2 L5.4, L7).

Status changes:
- G25: proposed to ruled for the route names (the step and credit rule decided).
- 7.17: ruled, unchanged (source widened).
- 3.6.6: ruled, unchanged.
- 6.7: decided, unchanged.
- Candidate R20: absorbed into 6.7. Candidate R01: its fallback clause absorbed into 3.6.6; the rest stays a candidate (law 1).

Paper-chaos and blind-chaos fixes:
- F24 (a go-between carries the menace of the man believed behind him): adopted into G25's depth line; it is credit by belief, law 3 and B.3 rule 1.
- F15 (anything Frank can do, he can order): adopted as consistent; a sent man meeting a step already counts (GD-03), no new text beyond "a man he sent".
- F23 (letters as talk on paper): adopted into 3.6.6; letters use the same builder (law 8).
- F28 (one disclosure rule, decided by the Core in both modes): adopted into the floor's townsperson answers (law 1: the Core picks what is told, the line only voices it).
- F40 and BF15 (claims weighed by how the speaker could know): adopted by citing Ledger L7 for claim answers; no new text.
- BF13 (claim builder for pad players): adopted; it is the act menu's base.
- BF10 (contact with a plant is an act): consistent with the schemer's traces (a plant leaves a third party who acted); no edit needed, left to crew R15's adoption.
- F17 (hand acts allowed in soft-edge talk scenes): rejected for this item: hand acts stay on Frank's hands (law 8), not in the talk menu; it belongs to the soft-edge scene parts.
- F26 (talk with several people): rejected for this item: it belongs to 3.6.1's open gap on talk with several; the floor answers whoever is addressed and is unaffected.
- F01 to F14, F18 to F22, F25, F27, F29 to F39 and BF01 to BF09, BF11, BF12, BF14, BF16 to BF23: do not touch routes, the act menu or the floor.
