---
title: "guitar · extended chords"
date: 2026-12-08
timestamp: 20261208-150000
series: "guitar"
status: open
git_commit: "HEAD"
refs: ["handoff-20261208-013641-genres-design-jazz-draft.md"]
---

**How to resume (one paste):** the kickoff prompt at the end.

## What shipped
- `guitar-chords.js`: new qualities maj9, m9, 9, m11, 11, 13, m13, 6/9, 7♯9, 7♭9, 7♯11, maj7♯11 (aliases with ♯/♭, `69`, `6add9`, `M9`), spelled by the letter rule, each with an E-string and an A-string shape (4–5 notes, the 5th mostly left out). `chord-shapes` labels added (`data-qualities="maj9,13,…"` now works).
- `parseChord`: a `/` is a bass only when a note name follows, so `C6/9` parses.
- Slash chords: `candidates` now makes the bass the lowest note (E-string or A-string shapes, bass moved onto the low E within 3 frets, then 5); shapes that cannot are dropped. Checked: C/E, G7/B, Am7/G, D/F♯, E♭maj9/G.
- `DEG_COLOR`: the 13 was coloured as a 3rd; fixed (only 3/♭3/♯3 are green).
- Jazz draft labels (step 3): So What chords are Em11/Dm11 (note says "9th left out"), G13, C6/9.
- Checked in a browser: all 6 guitar pages + decks and jazz page + deck mount, no console errors; the jazz readouts read right. All chord candidates were checked by pitch class (no stray notes).

## Uncommitted / in flight
- None.

## Parked or broken
- Sound not heard by ear; shapes checked by note arithmetic only.
- Readout lists all chord tones (Em11 shows F♯, not played): the fretboard shows what is played.
- Jazz page "What this page leaves out" still says the figures stop at 7th chords and lists 9/11/13: now partly out of date (genres unit to reword).
- No lesson uses the new qualities in `chord-shapes` yet; no `genre` tag on SONGS.
- 11 on the E string has no 3rd (standard sus-like voicing).
- → meta: CLAUDE.md should say: guitar-chords.js supports 9/11/13 qualities (list above) and slash chords with the bass as lowest note; `C6/9` parses; progression-token `@` still overrides.

## Next steps
1. Genres unit: reword the jazz "leaves out" section; use the new qualities (e.g. 9ths in blues).
2. Optional: a chord-shapes figure with extended qualities in a guitar lesson.

## Kickoff prompt
Unit guitar. Read this handoff and CLAUDE.md, then add an extended-chords chord-shapes figure to the Space or Fifth-motion lesson (page and deck, no slide scrolls at 1280x720).
