---
title: "app · interval challenge prototype"
date: 2026-12-06
timestamp: 20261206-210000
series: "app"
status: open
git_commit: "d5104bb"
refs: []
---

**How to resume (one paste):** the kickoff prompt at the end.

## What shipped
- `docs/assets/widgets/challenge.js`: a generic challenge shell (round state, score, progress bar, feedback, replay, missed-list summary, settings that restart the round) exposed as `Musifold.challenge.define(name, type)`, plus the first type `intervals` (easy 5 / medium 8 / all 12 intervals; sound mixed / melodic / harmonic; keyboard shown after answering). Place it with `data-widget="challenge" data-type="intervals" data-length="10"`.
- `docs/tutorials/practice/intervals.qmd`: draft page + deck (`intervals-slides.html`).
- PARKED.md App item updated. `musifold.js`/`musifold.css` untouched (the widget injects its own small style block).
- Checked in headless Chrome (CDP): page and deck mount, no console errors or warnings, a full 10-question round plays to the result screen and Play again resets; slide fits 1280x720 without scroll; phone width (390) has no horizontal overflow.

## Uncommitted / in flight
- Nothing of mine. Other sessions' changes (guitar pages, `_quarto.yml`, `index.qmd`, `CLAUDE.md`, stray `docs/site_libs`, `docs/tutorials/guitar-harmony/*.html`, `.playwright-mcp/`) were in the tree and are not mine.
- A late `quarto render docs` collided with the guitar session's render (rename error on fifth-motion.html); my earlier render was clean. Re-run when the tree is quiet.

## Parked or broken
- Sound was **not heard**, only checked by measurement of code paths: that the notes' pitches are right (midiToHz of the shown keys), the melodic 0.75 s gap and 1.0 s notes, harmonic 1.8 s, the loudness balance (gain 0.2 sequence vs 0.3 chord), and that no autoplay is blocked (first sound follows the Start click) need a listen.
- Parked: progress storage, streaks, spaced review, descending intervals, other challenge types, nav/index links, CLAUDE.md note on challenge.js (meta unit).

## Next steps
1. Listen through the round on the page and deck; tune gains and timing.
2. Meta: add `challenge.js` and the practice folder to CLAUDE.md; decide whether to publish (drop `draft: true`, link from nav/index).
3. Second challenge type on the same shell (e.g. name the chord quality) once the user picks it.

## Kickoff prompt
```text
Title this session `musifold-app · <topic>`. Read handoffs/handoff-20261206-210000-app-interval-challenge.md and PARKED.md (App), then extend docs/assets/widgets/challenge.js with the next challenge type via Musifold.challenge.define. New files under docs/tutorials/practice/ only; do not edit _quarto.yml or index.qmd without the manager. Commit by path; never push.
```
