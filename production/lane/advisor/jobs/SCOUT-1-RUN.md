You are a scout: one short one-shot of a single capability, so a later builder can learn how it is done. Write only in /home/claude/lane/production/lane/scouts/fight-ring/. Search nothing on the web. Do not commit or push. Start no subagents.

1. Build it: the task is the text between the two lines below, exactly as written. Load three.js only from https://cdnjs.cloudflare.com (pin an exact version you know, for example r128) so the file runs in a sandboxed preview. Save it as fight-ring.html. Open nothing else in the repository while you build it: the point is what a fresh build makes of this text alone.

----
Make a browser game in a single HTML file (three.js from a CDN is fine): a third-person bare-knuckle fight in a back yard in a northern English port town, autumn 1990, at night after rain, under one sodium street lamp. Everything is made in code: no downloaded models, textures or sounds.

The point is the feel of the fight. Two men of ordinary build, made and animated in code, with weight: feet planted, hips turning into a punch, a stagger that moves the feet. A jab lands in about 0.3 seconds, a heavy punch in about 0.7, with a brief freeze on contact. Guard, slip, and a short window to counter just after a good guard or slip. Grabs and shoves. Tiredness that slows the punches and comes back over a few seconds of rest. No health bars, meters, numbers or lock-on: the player reads the fight from the bodies (breathing, a dropped guard, a wobble). A man can be knocked down and knocked out, never killed. A good read beats button mashing.

A small menu of drills: one on one; two on one; two on two with a friend fighting beside you; an opponent with a knife; taking a man down from behind. Each opponent is either careful (waits, guards, counters) or wild (rushes, swings big, tires fast). In two on one the second man circles and waits for an opening rather than queuing up.

Keyboard and mouse, and a game pad (strike, grab, guard, back off). A camera that stays close behind and never goes through walls. A restart key. Make it look and feel as good as you can.
----

2. Check it runs: load it headless with Playwright (installed; require('playwright'), chromium.launch() needs no options), let it run 10 seconds, press a few keys, and fix any console error. Take two screenshots (the menu and a fight) as menu.png and fight.png.

3. Then write NOTE.md for the builder, at most 600 words, plain words, no em dashes or italics: how it does each part, in setting-free words (the bodies and their animation, weight and the stagger, the timing of blows and the freeze, guard, slip and the counter window, tiredness, how the player reads the fight without meters, the two temperaments and the circling second man, the camera that avoids walls, pad input); the numbers it uses; what works best; what it could not do well and why; the file's size. Your last message: the file names, the size of fight-ring.html, and three lines on what works and what does not.
