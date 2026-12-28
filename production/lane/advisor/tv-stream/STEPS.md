# LEDGER on his television (asked 27 December 2026, "not doing it now but maybe next week")

What he wants: LEDGER from the PC on the Android TV box (or the Samsung), with the controller. They tried Sunshine and Moonlight before; it stopped at finding the PC, the home address by hand was tried too. He says: Tailscale is needed. So start with Tailscale, do not ask again.
On his PC there are folders for Sunshine, Tailscale and Parsec (seen by name on 27 December, not started). The make of the box is not known.

1. PC: Tailscale, sign in with his private account (not 2BCS); its address starts with 100. Sunshine on, page https://localhost:47990 open.
2. Box: Tailscale from the Play store, Log in, QR code with the phone, same account, allow the VPN.
3. Box: Moonlight, delete the old entry, add the PC by hand with the 100 address, PIN into the Sunshine page. Start "Desktop".
4. PC: `tailscale ping NAME-OF-THE-BOX`. A home address in the answer: direct, good. "DERP" for good: too slow for a game, find the cause (guest wifi, isolation in the router).
5. LEDGER: add PLAY.bat as a program in Sunshine; "Optimize game settings" in Moonlight and dd_resolution_option = auto, so that the PC changes to the television's size (3440 x 1440 is wider; our 16:9 start was never tested). Pad: gamepad_driver = vigembus (free), gamepad = ds4. The virtual hid driver costs money: no.
6. TV on game mode, PC by cable, box by cable or 5 GHz. The feel (steering, aiming) is judged at the PC only.

Not while jobs measure (Mon 28 Dec 13:10 to 18:00, nights 23 to 7 up to Fri 1 Jan); no restart of the PC while jobs run. Bring it up ONCE: in the morning summary of Saturday 2 January, when he plays anyway.
Sources: https://github.com/moonlight-stream/moonlight-docs/wiki/Setup-Guide , https://docs.lizardbyte.dev/projects/sunshine/master/md_docs_2configuration.html , https://tailscale.com/docs/install/android

## Every day, once it stands (his question, 27 December 23:44: "or whatever we have ready to test at any point in time")

Box on, Moonlight, his PC, one of two tiles, play, quit the session. Nothing to change on the PC when a new build lands:
- Tile LEDGER = C:\Users\Jafar\ledger-work\evening\PLAY.bat; it always starts the newest build (the jobs keep it so).
- Tile TESTS = TO BUILD at the setup, a small job: one page for the controller that lists what waits for him (from the tracker's "play" and the jobs' own start files), newest first, one line each on what to look for, one button starts it. We keep the list.
To check at the setup: the PC locked or the monitor off (black picture?), sound moves to the television, a game started over the stream counts as "visible window of the owner" for the jobs, the start file closes the game when he quits, a keyboard at the box for typed talk, buttons shown as PlayStation.

## Friends (his words, 28 December, 23:21 to 23:25)

They have weak PCs, so they would play over a stream from his PC, one at a time. "Cant expect them to install tailscale. Anyway, not urgent. My tv first." So: look for a way without Tailscale on their side (Parsec, whose folder is on his PC; whether its browser version takes a controller is not checked), only when he brings friends up again. PS5 as the receiver: no official way (looked up 28 December).
