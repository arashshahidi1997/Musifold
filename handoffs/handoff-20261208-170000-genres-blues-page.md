---
title: "genres · blues page"
date: 2026-12-08
timestamp: 20261208-170000
series: "genres"
status: open
git_commit: "see git log (Genres: draft Blues page)"
refs: ["handoff-20261208-013641-genres-design-jazz-draft", "handoff-20261208-021408-research-genre-sources"]
---

**How to resume (one paste):** the kickoff prompt at the end.

## What shipped
- `docs/tutorials/genres/blues.qmd` (`draft: true`, html + `blues-slides.html`): overview, signature table, the 12-bar form (three phrases), heard in (Johnny B. Goode via `songs`; Hound Dog, Don't Be Cruel, Surfin' USA as text), few chords / one type (flagged as Musifold's lesson, not a source claim), blue notes (♭3 and ♭5 per Hutchinson §31.9.1, Tymoczko §10.6), the blues in jazz (Tymoczko §10.1, Hutchinson §31.8.3, no chords), leaves-out, sources. Only read sources.
- `docs/assets/widgets/genres.js`: `form-grid` (twelve bar boxes, loop, key A/E/C/B♭, triads or sevenths, click a bar to hear it; presets via `data-presets` in Roman numerals; the page has one preset, the standard 12-bar, because no other form is sourced) and `blues-scale` (six notes, chord tones green, blue notes red, play alone or over the I7 chord).
- `jazz.qmd`: "What this page leaves out" updated for 9/11/13 and slash chords.
- README: blues rows re-graded per the research handoff, Key to the Highway / Hound Dog corrected, blue notes corrected to ♭3 and ♭5, jazz 2.3 Wikipedia-only rows downgraded to medium (rule); source rule stated. PARKED.md Genres item updated.
- Checked (Playwright, 1280x720): page mounts 4 widgets, 0 console errors/warnings, no horizontal overflow, grid/key/sevenths/play/scale buttons exercised. Deck: no content slide scrolls; only the three section title slides read 126/120 (known artifact); only console message is Quarto's deprecated apple-mobile-web-app meta. `quarto render` of blues and jazz: no warnings.

## Uncommitted / in flight
Nothing. Not pushed.

## Parked or broken
- Sound not heard by ear (as on jazz). Phone width not checked.
- `jazz.qmd` "Forms that repeat" still says the bebop blues puts a ii–V in bars 9 and 10, and its Sources cite Wikipedia articles whose books were unread (Khan, Hellmer & Lawn, Spitzer, Boyd, Whaley). Under the source rule these are medium; left (outside the asked scope). Decide: cut those claims.
- Jazz forced voicings (`Dm7@…`, `G13@…`, `Em11@…`) could now use real 9/11/13 chords.

## → guitar
`SONGS` candidates with a read source (move-graph.js not touched): Hound Dog (straight 12-bar, plain I IV V; sevenths not in the source) and Don't Be Cruel (altered last phrase II–V–I; exact bars 9–12 not stated). Johnny B. Goode already exists. Surfin' USA (16-bar) fits no 12-box preset.

## → meta
- CLAUDE.md Genres bullet: blues draft exists (`blues.qmd`, `blues-slides.html`); `genres.js` holds `form-grid` and `blues-scale` (load after guitar-chords.js; `data-presets="Name = I I I I … | note ; …"`, Roman numerals, no `;` in a note); a Wikipedia sentence counts as read only when its cited book was opened (open textbooks and Tymoczko count when read as text).
- From the research handoff: `papers/web_blues_sources/` and `papers/tymoczko_2011_geometry_ch06-08/` are private too.

## Next steps
1. User: listen through the blues page and deck; decide on the jazz medium claims; optionally supply Spitzer/McCumber/Rubin PDFs for variant presets.
2. Scale boxes on the fretboard; then classical (inversions, phrase timeline); hub once a second page is published.

## Kickoff prompt
```text
Title this session `musifold-genres · next page`.
agent: claude
Read handoffs/handoff-20261208-170000-genres-blues-page.md, docs/tutorials/genres/README.md, docs/tutorials/genres/blues.qmd (page pattern) and CLAUDE.md. Unit: genres. papers/ and answers/ are private. Ask the manager which the user chose: blues variant presets (if a book was supplied), fretboard scale boxes, or the classical page. Source rule: only claims whose cited source was read.
Done when pages render clean and no slide scrolls at 1280x720. At wrap: commit by path, handoff, three-line report to musifold-manager. Do not push.
```
