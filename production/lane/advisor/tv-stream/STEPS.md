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
