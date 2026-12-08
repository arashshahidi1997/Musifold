---
title: "genres · jazz sources + blues songs"
date: 2026-12-08
timestamp: 20261208-190000
series: "genres"
status: open
git_commit: "see git log (Genres: jazz source-rule cleanup)"
refs: ["handoff-20261208-170000-genres-blues-page", "handoff-20261208-021408-research-genre-sources"]
---

## What shipped
- `jazz.qmd`: removed every claim resting on Wikipedia alone: the A section of "I Got Rhythm" as I–vi–ii–V (the loop is now "close to the turnaround", cited to Hutchinson §31.8), "Tune Up" keys (the preset says only "three keys"), "So What" 16/8/8 bars and E♭ Dorian (the Dorian slide is now generic), the home-note claim, the bebop-blues ii–V, the Giant Steps keys. "What this page leaves out" lists the unsourced items. Sources list trimmed to Tymoczko ch. 10 and Hutchinson §31.8.
- README rows (So What, Tune Up, I Got Rhythm, Giant Steps, bebop blues, Hound Dog, Don't Be Cruel) marked "removed from jazz.qmd" / "not on jazz.qmd"; the Wikipedia list says design-only.
- `move-graph.js`: `SONGS` gains **Hound Dog** (plain I–IV–V 12-bar, shown in A; the key is arbitrary, the source has no key or sevenths; high for the form). `MENTIONS.blues`: Hound Dog out, Don't Be Cruel in as text. `blues.qmd` noscript text updated.
- **Don't Be Cruel is not in `SONGS`**: the brief said plain I–IV–V, but the source (Open Music Theory) says its last phrase is II–V–I and does not give bars 9–12, so a plain entry would be wrong.
- Checked headless Chrome 1280x720 (Playwright MCP was locked by another session): jazz and blues pages and decks 0 console errors (only Quarto's deprecated apple-mobile-web-app meta); no content slide scrolls (only the three section-title slides, 126/120, the known artifact); blues page shows ▶ Johnny B. Goode and ▶ Hound Dog; guitar map mounts.

## Uncommitted / in flight
Nothing after commit. Not pushed.

## Parked or broken
- "Rock Around the Clock" mention (pre-existing in `MENTIONS.blues`) has no read source; decide keep or drop.
- Songs on the jazz page (April in Paris, Ipanema, Sweet Georgia Brown, Autumn Leaves) still use `SONGS` chords whose sources were not re-checked.
- Sound not heard by ear; phone width not checked.

## → meta
- CLAUDE.md Genres: blues draft exists (`blues.qmd`, `blues-slides.html`); `genres.js` has `form-grid` and `blues-scale` (load after guitar-chords.js; Roman-numeral `data-presets`, no `;` in notes); source rule: a Wikipedia sentence counts only if its cited book was opened (open textbooks and Tymoczko count when read as text); `papers/web_blues_sources/` and `papers/tymoczko_2011_geometry_ch06-08/` are private; jazz.qmd was cleaned to this rule on 2026-12-08; Hound Dog is in `SONGS`.
- Tooling note: when the Playwright MCP is locked by another session, a node CDP script against google-chrome headless works.

## Next steps
1. User: decide Rock Around the Clock; supply Spitzer/McCumber/Rubin PDFs for the variants.
2. Blues scale boxes on the fretboard; then classical.

## Kickoff prompt
```text
Title this session `musifold-genres · next page`.
agent: claude
Read handoffs/handoff-20261208-190000-genres-jazz-sources.md, docs/tutorials/genres/README.md, blues.qmd and CLAUDE.md. Unit: genres. papers/ and answers/ are private. Ask the manager which to do: scale boxes, classical page, or blues variants (if a book was supplied). Source rule: only claims whose cited source was read.
Done when pages render clean and no slide scrolls at 1280x720. At wrap: commit by path, handoff, three-line report to musifold-manager. Do not push.
```
