# Stage 1 lines: the writers' shared brief (job w1, 1 December 2026)

You are writing spoken (or written) lines for LEDGER, a 1990 British port-town crime game. Stage 1 is the player's first span of play: Monday 15 October 1990 from the ferry at ten past nine in the morning, to Wednesday night of week one. Your assignment (in your prompt) says exactly which lines. This file is what every writer shares. Read it whole.

## The world in six lines
- The town is Meridian, a northern English port; the playable part is the Hook, a working quarter of docks, a fish dock, a ferry landing, the warehouse row and Quay Street. Never name a real town.
- Frank Nowak, about thirty, has come off the ferry with one suitcase to take over the cab office his dead uncle Mickey Suddaby left him: Mickey's, 1 Quay Street, two cars, a radio desk, a flat upstairs, a debt book, and an old arrangement with men at the ferry landing (an envelope carried after ten at night).
- The office: Sheila Dunn (Mickey's bookkeeper thirty-one years), Pauline Kitching (radio and phone), Ron Kirby (big ex-docker on the door, calls Frank "boss"), Kevin Needham (day driver, car one), Terry Hodgson (night driver, on the set from six).
- The debt book on Tuesday morning: Darren Milner £22, Wayne Harrison £30, Lee Drewery £15, Julie Kettlewell £9, Dennis Iveson £80 (five names, £156). Rent £18 due Friday. Fares: 60p flag fall and 80p a mile.
- In week one the town calls Frank nothing to his face, or "the new owner" behind his back (rung 1, standing "owner"); before anyone knows him he is a stranger (standing "stranger"). Nobody says "Nowak" or "Frank" as a name of standing yet in stage 1 unless they have been told it in a scene; nobody ever says Tom or Tommy; only the Widow, Danny and Ron (once, ever) say Frankie, and none of them in stage 1.
- Ten past nine Monday to Wednesday night, October, often rain, lamps at dusk (about 17:20 then). A game hour is two real minutes, so lines are short.

## The voice
- The Hook's working town: dry, understated, northern English wit; plain words; people say less than they mean. Think of the best British television drama of the period, never a comedy sketch. Light dialect only where the person's card gives it ("nowt", "summat", "aye", "love", "pet", "our Kevin", "tenfoot", "ginnel", "mardy"), never phonetic spelling beyond a dropped word.
- Never American: no "gotten", "sidewalk", "apartment", "cop", "guy" (use "lad", "feller", "bloke" if anything), "gas" for petrol, "candy", "trash", "pants" for trousers, "mom", "check" for bill, "parking lot", "truck" (use "lorry"), "buddy", "awesome", "real" as an adverb, "I guess", "you guys", "okay" (use "all right"; "OK" only in Pauline's radio talk if at all). British spelling.
- Never GTA-style satire: nobody is a joke about the world; nobody winks at the player; no brand gags; no catchphrases repeated across people. Every person sounds like one person.
- Each line in the speaker's own voice from their card (people/<id>.json: card.who, card.speak, temper dials), the story lane's CAST.md entry, and the casting sheet where one exists. Read those first. A good test: cover the name; could you tell who said it?
- Short. Street lines about 4 to 10 words; nothing over 20 words unless it is a scene line or a letter. One thought a line.
- The person never explains the game. No key names, buttons, menus, "Ledger" as a screen, "press", "quest", "objective", numbers of regard. A line that teaches does it in the world ("Look at your watch, love, it's gone ten").
- No stage directions inside the text. Text is exactly what is said aloud (or written, for a letter).
- Plain text: no em-dashes (use a comma, a full stop or "..." sparingly), no italics, no asterisks, straight apostrophes.

## The content rule (absolute)
- No alcohol and no gambling, shown or spoken of, ever: no pub as a drinking place, no pints, drink, drunk, sober, beer, bookies, betting, odds, raffles, the pools, cards for money, "I bet". People drink tea, coffee, cocoa, pop. A pub may stand as a building only.
- Tobacco is fine. Swearing of the period is allowed, used sparingly and in character. No slurs of any kind.
- No children anywhere, in speech too: nobody mentions their kids, grandchildren, a school run, a baby. People have adult sons and daughters at most, and only if their card says so.
- No sexual content (seaside-postcard innuendo at most). Drugs only as other people's off-screen business, never named as a thing anyone uses.
- Religion present, never mocked. Police corruptible as individuals only.
- Third person in anything that narrates (notes, descriptions); characters of course speak as themselves.
- Never a real brand, real company or real living person. No GTA VI story, no Mafia reference.

## The situations (use these names exactly)
Greetings: greeting.stranger (Frank unknown to the speaker), greeting.owner (the speaker knows he is Mickey's nephew, the new owner), greeting.regard.afraid, greeting.regard.angry, greeting.regard.appearance (reacting to how he looks: wet, bloodied, in Mickey's coat), greeting.regard.neutral. Everyday: everyday (a remark with no event: weather, the street, prices, work), at_work (to oneself at their work), in_rain, bumped (Frank walks into them). Deeds: after_deed (said to his face within a day of a deed of his the speaker holds), crime_face (a deed seen, his face known), crime_noise (heard, not seen). The person's own: ask (they want something of Frank, from their card), refuse (they turn him down), gossip (they pass on something they hold about someone, in their own way, at the strength they hold it), farewell (a talk ends). Story lines use situations named in your assignment.

Conditions you may attach to a line (only where they matter): "standing": ["stranger"] or ["owner"]; "regard": any of ["afraid","angry","likes","appearance","neutral"]; "time": any of ["morning","afternoon","evening","night"]; "weather": ["rain"]; "deed": a short word for the kind of deed (fight, shove, carry, search, robbery, lie, mercy, threat, payment).

Tokens: write {landmark} or {person} or {amount} only where your assignment says a line is a template.

## Output
Write one JSON file per assignment unit to production/lane/writing/stage1/drafts/ with the exact name your prompt gives. Shape:

{"unit": "<name>", "writer": "<your model>", "lines": [ {"who": "<people id or kind:...>", "situation": "<situation>", "text": "<the line>", "standing": [...], "regard": [...], "time": [...], "deed": "...", "for": "<what it answers or where it plays, a few words>"} ]}

Leave out any condition key that does not apply. Do not write anywhere else in the repository; do not commit or push. Do not use the web at all (no search, no fetch): everything you need is in the repository. When done, reply with one paragraph: how many lines per person or kind, anything you could not do and why, and any source that disagreed with another.
