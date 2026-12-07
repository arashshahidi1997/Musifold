---
title: "app · Tonnetz move challenge"
date: 2026-12-08
timestamp: 20261208-120000
series: "app"
status: open
git_commit: ""
refs: ["handoff-20261206-210000-app-interval-challenge.md"]
---

**How to resume (one paste):** the kickoff prompt at the end.

## What shipped
- `challenge.js`: second type `tonnetz-moves` (`data-type="tonnetz-moves"`) on the same shell. Two triads play (the first is named, the learner picks the move); levels easy P/L/R, medium + LR/RL, hard all two-step moves; sound block or broken chords. The second chord is voiced by smallest motion from the first so the common tones stay put. Triads are spelled correctly by following the root letter through the moves (L/R letter rule as in `tonnetz.js`; starts needing a double accidental are re-drawn). After answering, a small Tonnetz patch shows the triads with the shared edge(s) thick; the explanation names the notes that stay and the one that moves. The shell got a small optional `type.tall` flag (taller stage) and two CSS rules.
- `docs/tutorials/practice/tonnetz-moves.qmd`: draft page + deck (`tonnetz-moves-slides.html`). The interval page now ends with a "Next challenge" link to it.
- PARKED.md App item updated.
- Checked in headless Chrome (CDP): page and deck mount with no console errors or warnings of mine (only Quarto's own deprecated apple-mobile-web-app meta), full 10-question rounds on Easy and Hard reach the result screen and Play again resets, the deck slide fits 1280x720 with no scroll (widget bottom ~520px), no horizontal overflow at 1000 wide.

## Uncommitted / in flight
- Nothing of mine. Guitar-harmony files and a guitar handoff were modified by other sessions and left alone.

## Parked or broken
- Sound **not heard**, only checked by code path: voicing/pitches, block timing (chord 1.2 s, second at 1.4 s), broken timing (0.22 s step, second at 1.3 s), loudness balance (gain 0.3 chord / 0.2 sequence), and no autoplay block (first sound follows the Start click) all need a listen. Same for the interval challenge.
- Patch layout was checked on screenshots at 1000 and 1280 wide only; phone width not measured for this type.
- Patch nodes outside the chords use sharp-only names (`pcName`).
- → meta: CLAUDE.md "Practice" bullet could add `tonnetz-moves.qmd` (+ deck), the type `tonnetz-moves` (levels easy/medium/hard, sound block/broken), the optional `type.tall` flag, and that the Tonnetz math (spelling, neighbours, lattice) is duplicated in small form inside `challenge.js`, not imported from `tonnetz.js`.
- Not linked from nav/index (draft); only the interval page links to it.

## Next steps
1. Listen through both challenges (page and deck); tune gains and timing.
2. Meta: the CLAUDE.md note above; decide whether to publish the practice pages.
3. Next type (chord quality, scales, descending intervals) once the user picks it.

## Kickoff prompt
```text
Title this session `musifold-app · <topic>`. Read handoffs/handoff-20261208-120000-app-tonnetz-moves.md and PARKED.md (App), then add the next challenge type to docs/assets/widgets/challenge.js via Musifold.challenge.define, with a new page under docs/tutorials/practice/. Do not edit _quarto.yml or index.qmd without the manager. Commit by path; never push.
```
