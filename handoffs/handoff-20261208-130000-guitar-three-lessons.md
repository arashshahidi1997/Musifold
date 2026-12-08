---
title: "guitar · three parked lessons"
date: 2026-12-08
timestamp: 20261208-130000
series: "guitar"
status: open
git_commit: "HEAD"
refs: ["handoff-20261208-120000-guitar-slides-hub-deck.md", "handoff-20261208-010000-research-songs-similar-projects.md"]
---

**How to resume (one paste):** the kickoff prompt at the end.

## What shipped
- Three short lessons (progression demos, auto-chosen fretboard voicings, page + deck, each split with `---` so no slide scrolls at 1280x720): **Common-tone diminished** (`symmetry.qmd#common-tone-diminished`, C–C°7–C, major/minor/longer presets), **Backdoor** (`fifth-motion.qmd#backdoor`, Fm7 B♭7 Cmaj7 vs front door, shell toggle), **Modal swaps** (`parallel.qmd#modal-swaps`, Dorian i–IV, Lydian I–II, Phrygian i–♭II; table of characteristic notes).
- Map (`move-graph.js`): nodes `ctdim` (symmetry), `backdoor` (fifth), `modal` (parallel), each with a lesson link and demo; edges (cadence→backdoor, iiVI~backdoor, flat7≈backdoor, dim7→ctdim, keymap→modal, flat7~modal, neapolitan≈modal); added to the Jazz, Rock & pop paths. Layout: map height 470→510, boxes lengthened, fifth column 545 compressed.
- Songs (from the research handoff, Capuzzo 2004, MTS 26/2): Creep gets node `plr` (P: C→Cm), new entries Lay Lady Lay (A C♯m G Bm, L moves) and Shake the Disease (Fm D♭ only, L). Songs widget added to Neighbour triads in `hold-step.qmd` (own slide). Labels checked against the lesson's definitions (P = 3rd drops, L = root drops a half step). No song for the three new lessons: none documented, none invented. Third substitution still has no song.
- Home page: Slides button for the hub deck on the Guitar Harmony card (`docs/index.qmd`).
- PARKED.md: removed the three lessons, the hub-deck item; third-substitution note points to the research handoff. The parked comment in `move-graph.js` and `map.qmd` is updated.
- Verification: rendered only my files; headless browser at 1280x720 on the four decks (symmetry, fifth-motion, parallel, hold-step): no scrolling slide, all widgets mount, 0 console errors; `map.html` mounts 29 nodes, the three new cards open with their lesson link and player, 0 errors.

## Uncommitted / in flight
- Nothing of mine. Not pushed. Local server stopped, `.playwright-mcp/` deleted.

## Parked or broken
- A `;` in a preset note broke two new progressions in testing (the known rule); fixed. Keep notes free of `;`.
- Listen-through by ear of the new demos (common-tone °7 voicing choice in particular) not done.
- The fourth voice of C°7 (the A) is not described in the lesson; the widget's rings show it.
- Third substitution song, pedal point / slash chords / minor circle of fifths still parked.

## Next steps
1. → meta: CLAUDE.md: hub deck `map-slides.html` exists and has a Slides button on the home card; guitar layout now has the lessons `common-tone-diminished` (symmetry), `backdoor` (fifth-motion), `modal-swaps` (parallel); `move-graph.js` NODES now has 29 nodes, map `H` = 510; `songs` widget with `data-moves="plr"` now has songs (Creep, Lay Lady Lay, Shake the Disease, source Capuzzo 2004); decks split slides before widgets/songs with `---`.
2. Listen through by ear; push when the user decides (deploys the live site).

## Kickoff prompt
```text
Title this session `musifold-guitar`. Read handoffs/handoff-20261208-130000-guitar-three-lessons.md by its path, then CLAUDE.md. Unit: guitar. Continue from its Next steps; commit by path; do not push.
```
