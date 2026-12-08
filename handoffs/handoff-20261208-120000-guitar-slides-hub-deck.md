---
title: "guitar · slides + hub deck"
date: 2026-12-08
timestamp: 20261208-120000
series: "guitar"
status: consumed
git_commit: "HEAD"
refs: ["handoff-20261206-210000-guitar-publish-split-slides.md"]
---

**How to resume (one paste):** the kickoff prompt at the end.

## What shipped
- No guitar slide scrolls at 1280x720. Measured every slide of the five decks (Reveal `scrollHeight` vs `clientHeight`) and split the 19 that did with `---` (the web pages just get a rule): before the first widget in space (Strings are a fourth apart, Where the chords of a key live, One note three roles), hold-step (Neighbour triads, Third substitution, Borrowed iv, Line clichés, Suspended chords, Pop axis loop), fifth-motion (8 lessons), symmetry (Tritone substitution), parallel (♭VII and ♭VI, Andalusian cadence); plus before the songs block for fifth-motion "Shells and guide tones" and "ii – V – I". Split slides carry no heading (precedent from the last session).
- Hub deck: `map.qmd` now has a `revealjs` format (`map-slides.html`, same scripts as the clusters). Slides: title, intro, move map (wrapped in a `max-width: 82%` div so it fits), cluster table, diagram key, drills. Quarto links it under "Other Formats". No guitar slide scrolls, including these.
- Verification: rendered only my own files; headless browser on all six decks and `map.html`: widgets mount, 0 console errors. Older guitar handoffs are consumed.

## Uncommitted / in flight
- Nothing of mine. Other sessions' changes (PARKED.md, challenge.js, practice/) are not mine and not committed. Not pushed. Local server stopped, `.playwright-mcp/` deleted.

## Parked or broken
- The section title slide "Lessons" (h1) measures 126 vs 120 px in every cluster deck: a stack-parent artifact, not a scrolling content slide.
- Still open: listen-through by ear; read the three newer lessons against Tymoczko ch. 3; songs for Neighbour triads / Third substitution.
- Hub deck is not on the home card (index.qmd): no Slides button yet.

## Next steps
1. → meta: CLAUDE.md says "The hub has no deck of its own" and lists three split slides; update: hub deck `map-slides.html` exists, and decks split slides before widgets/songs with `---`.
2. → manager: ask the user whether the home-page guitar card should get a Slides button (index.qmd is not my file).
3. Listen through by ear; push when the user decides (deploys the live site).

## Kickoff prompt
```text
Title this session `musifold-guitar`. Read handoffs/handoff-20261208-120000-guitar-slides-hub-deck.md by its path, then CLAUDE.md. Unit: guitar. Continue from its Next steps; commit by path; do not push.
```
