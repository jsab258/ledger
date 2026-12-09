# Custody durations in 1990: research point 4 of stage 2's gap 9

Second account, 9 December 2026 (ACCT2-WEEK-1, job S2), branch pc2/stage2-design. The gap: BLUEPRINT-11 line 1138 says that the custody hours of 2.6.x, 4.3.7 and 7.9 (6, 8, 12 and 22) are play numbers inside PACE 1984's limits and that "typical 1990 durations not reached". AUDIT-1-DEEP-stage2-schedule.md gap 9 and STAGE2-READINESS-1 point 9 name this as research.

## Shortfalls first

1. Brown's Home Office Research Study 104 (1989), the main source for typical durations, could not be read from the cloud today. The Wisconsin repository's copy is password-protected and NCJRS refused (403). Its figures below come from the project's earlier note, production/research/police-response-1990/CUSTODY-2026-09-29.md, which cites HORS 104 pp. 68 to 71 and 77, read on 29 Sep 2026. That note was a reading of the report, not a summary of one, but this session could not check its page numbers again. They are marked "HORS 104 via the 29 Sep note".
2. The 1990 national counts (542 held over 24 hours, 401 warrants) come from Statewatch's record of the Home Office Statistical Bulletin of 15 July 1991, as CLOUD-FIGURES-2026-11-21.md B2 has it. The bulletin itself was not reached today (the NCJRS abstract page loaded with no text; the Statewatch page now gives 404). Unverified at source.
3. Brown's fieldwork predates 1990 (custody records from the first years of PACE). No source gives durations for 1990 alone.

## Questions, written first

1. What were the legal limits on detention without charge in 1990: review times, the 24-hour limit and when it runs, the 36-hour extension, warrants and the 96-hour maximum?
2. How long were people typically held: mean, median, the share over 6 and over 24 hours?
3. How long by offence: criminal damage, violence, robbery, very serious offences?
4. How often were the long routes used (superintendent's extension, warrants), and how did they end?
5. How long were people held after charge before court?

## Sources read today (9 Dec 2026)

- Police and Criminal Evidence Act 1984, ss.40 to 44 as enacted, legislation.gov.uk:
  - https://www.legislation.gov.uk/ukpga/1984/60/section/40/enacted
  - https://www.legislation.gov.uk/ukpga/1984/60/section/41/enacted
  - https://www.legislation.gov.uk/ukpga/1984/60/section/42/enacted
  - https://www.legislation.gov.uk/ukpga/1984/60/section/43/enacted
  - https://www.legislation.gov.uk/ukpga/1984/60/section/44/enacted
- Hansard written answers:
  - 8 Jul 1987, Douglas Hogg: https://api.parliament.uk/historic-hansard/written-answers/1987/jul/08/police-and-criminal-evidence-act-1984
  - 28 Oct 1986, Douglas Hogg: https://api.parliament.uk/historic-hansard/written_answers/1986/oct/28/detained-persons
  - 20 Mar 1990, David Mellor: https://api.parliament.uk/historic-hansard/written-answers/1990/mar/20/uncharged-prisoners
  - 4 Feb 1991, Angela Rumbold: https://api.parliament.uk/historic-hansard/written_answers/1991/feb/04/police-cells

## Answers

1. The limits (PACE as enacted, read today):
   - Reviews: the first not later than six hours after detention was first authorised, the second not later than nine hours after the first, then at most every nine hours (s.40). An inspector or above, not on the case, reviews an uncharged man.
   - The limit: no more than 24 hours without charge (s.41), counted from the "relevant time", in general arrival at the first police station after arrest (s.41(2)(d)).
   - To 36 hours: a superintendent or above, only for a "serious arrestable offence", where detention is needed to secure, keep or get evidence by questioning and the inquiry is "diligently and expeditiously" run (s.42(1)). Not before the second review, not after 24 hours (s.42(4)).
   - Beyond 36: a magistrates' warrant of further detention, at most 36 hours each (s.43(12)), and never ending more than 96 hours after the relevant time (s.44(3)). The 20 Mar 1990 answer restates "an upper limit of 96 hours".
   - s.116 (what a serious arrestable offence is) was not read today. The 29 Sep note gives it from the Act: murder always, others causing death, serious injury, substantial gain or serious loss.
2. Typical length (HORS 104 via the 29 Sep note): mean just over 5 hours, median 3 h 19 min; 1% still held at 24 hours. CLOUD-FIGURES B2 adds that about three quarters (73%) were held under six hours in 1984 to 1987 (Bottomley and others 1991, second hand).
3. By offence (HORS 104 via the 29 Sep note):

   | Offence | Mean hours, all | Charged | Cautioned |
   |---|---|---|---|
   | Criminal damage | 4.9 | 5.9 | 2.0 |
   | Violence | 6.7 | 8.2 | |
   | Robbery | 10.3 | 12.3 | |
   | Very serious offences (1993 to 94, HORS 185) | about 22 | | |

4. The long routes, 1990 (Statewatch citing the Home Office bulletin of 15 Jul 1991, unverified at source): 542 people held over 24 hours (465 released without charge), 401 held over 36 hours under warrant. Hansard of 4 Feb 1991: 604 prisoners were held in police cells on 1 Feb 1991, most in Greater Manchester (252); this was overcrowding from the prisons, not suspects, and time in cells was "not available centrally".
5. After charge (HORS 104 via the 29 Sep note): a man kept for court waited on average nearly 16 hours after charge; weekend arrests waited for Monday's court.

## What this settles for the blueprint

- 2.6.4 Custody as hours: the rows' hours stand as sourced, not play numbers.
  - 6 for a window: criminal damage charged, 5.9.
  - 2 and a caution: criminal damage cautioned, 2.0.
  - 8 for a wounding: violence charged, 8.2.
  - 12 for a robbery: robbery charged, 12.3.
  - 22 for a killing: very serious offences, about 22, from HORS 185 (1993 to 94), a later study.
  - "Assault 6" in police.json (no source, "chosen"): violence's 6.7 mean or 8.2 charged sits closest. The data's 6 is under both; 7 would match the all-outcomes mean. A value for the advisor to choose; the source does not split assault from wounding.
  - The gun row's 12 has no offence row in Brown; it stays a chosen value.
- 2.6.4's "held for questioning up to 36" for a killing, and LH-06: the 36-hour rule is s.42 as read, with its conditions. A longer hold needs magistrates and a warrant (s.43), up to 96 hours. If the remand road or the manhunt ever holds Frank past 36 hours, the station must be shown going to the magistrates for the warrant.
- 4.3.7 The police station and 7.9 Failure without reload: no change. The reviews at 6 and then 9 hours (s.40) give a beat for a long hold: an inspector looks in. A choice for the station's design (S4), not a ruling.
- BLUEPRINT-11 line 1138 can close: the typical durations are sourced by offence (HORS 104 via the 29 Sep note), with the 1990 bulletin's counts unverified at source.

## Not reached

- HORS 104's own pages (password-protected PDF; NCJRS 403).
- Home Office Statistical Bulletin of 15 Jul 1991 (no readable copy).
- Nottingham repository (Kemp and others) and the Cardiff paper (403).

## Story choices made here

None. The hours already in the data are compared with their sources; the "assault 6" value is left for the advisor.
