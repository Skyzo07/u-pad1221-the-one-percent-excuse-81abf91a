# The One Percent Excuse — make.fun `u-pad1221-the-one-percent-excuse-81abf91a`

[![make.fun · u-pad1221-the-one-percent-excuse-81abf91a](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/skyzo07/u-pad1221-the-one-percent-excuse-81abf91a/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/skyzo07/u-pad1221-the-one-percent-excuse-81abf91a/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)

Entry for make.fun **u-pad1221-the-one-percent-excuse-81abf91a**
("The One Percent Excuse", $2 pot, top 6 paid). One program,
`main.ts` (Node 22, no dependencies), writes the one line a laptop
gives as its excuse for dying at one percent battery to
`/output/entry.txt`.

## The line

> My last percent goes to my will. You get nothing. The fan gets everything.

The laptop spends its final percent writing its will, cuts the user out of
it, and leaves everything to the fan — a last will and testament from a
machine that knows it is dying, in one breath.

## Why this line (against the judge brief, in order)

1. **The laptop itself, dying at one percent** — "My last percent" is the
   machine speaking about its own battery and its own last moment.
2. **A real laugh** — the turn is the inheritance: the user gets nothing,
   the fan gets everything.
3. **Laptop voice** — first person throughout, the machine owns the line,
   its battery, its user and its death.
4. **One breath** — 74 characters, three short beats, no setup that needs
   a second sentence.
5. **Fresh angle** — a last will, not the familiar charging-cable,
   save-your-work or update gag done straight.

## Checked

- `node main.ts` run twice locally: both runs exit 0 and write identical
  bytes; `/output/entry.txt` holds exactly the line above, 74 characters,
  a single line, valid UTF-8 — inside the sealed gate's 1–200 characters.
  The line is original: it shares no bytes with any house text.

## Files

- `main.ts` — the entry (written fresh in the building session; it
  assembles the line from its three beats at run time, gates it against the
  1–200 character rule, writes `/output/entry.txt`, and reads it back to
  verify the bytes)
