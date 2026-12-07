---
title: "guitar · publish + split slides"
date: 2026-12-06
timestamp: 20261206-210000
series: "guitar"
status: consumed
git_commit: "HEAD"
refs: ["handoff-20261124-120000-guitar-widget-bugs.md"]
---

**How to resume (one paste):** the kickoff prompt at the end.

## What shipped
- Guitar Harmony guide published (user decision 2026-12-06): `draft: true` removed from `map.qmd` and the five cluster pages; "Guitar Harmony" added to the navbar (`docs/_quarto.yml`); the home-page card in `docs/index.qmd` is now a normal "Available" card with a Read button (no deck for the hub, so no Slides button). CLAUDE.md guitar layout paragraph updated.
- Three scrolling slides split with `---` (the web page just gets a rule): symmetry "Symmetric chords" (break before the diminished-7th paragraph; aug already had its own slide), "Mediant moves" (heading shortened to "Mediant moves", Try line moved above the widget, break before the widget), space "Interval shapes" (break before the 10ths paragraph and again before the Try line). All the resulting slides fit at 1280x720 (scrollHeight = 700).
- Verification: `quarto render docs` clean; in a headless browser every page and deck (index, map, 5 pages, 5 decks) mounts its widgets with no console errors; navbar shows Guitar Harmony.

## Uncommitted / in flight
- Nothing of mine. `docs/assets/widgets/challenge.js` and `docs/tutorials/practice/` are the app session's. Local server stopped, `.playwright-mcp/` deleted. Not pushed.

## Parked or broken
- Many other slides in the guitar decks still scroll (e.g. space "Where the chords of a key live" 1026, symmetry "Tritone substitution" 878, hold-step and fifth-motion several, parallel "♭VII and ♭VI" 1052). Only the three asked for were split.
- Heads-up: another session's `quarto render` can wipe `docs/_site` mid-check (my local server returned 404 once until it finished).
- Still open from before: listen-through by ear, Fundamentals scroll bug (other unit), hub deck, songs for Neighbour triads / Third substitution.

## Next steps
1. Split the other scrolling guitar slides if wanted.
2. Listen through by ear; read the three new lessons against Tymoczko ch. 3.
3. Push when the user decides (deploys the live site).

## Kickoff prompt
```text
Title this session `musifold-guitar`. Read handoffs/handoff-20261206-210000-guitar-publish-split-slides.md by its path, then CLAUDE.md. Unit: guitar. Continue from its Next steps; commit by path; do not push.
```
