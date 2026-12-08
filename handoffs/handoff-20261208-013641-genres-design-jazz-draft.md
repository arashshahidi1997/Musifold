---
title: "genres · unit design + first page (jazz)"
date: 2026-12-08
timestamp: 20261208-013641
series: "genres"
status: open
git_commit: "9a65efc"
refs: []
---

**How to resume (one paste):** the kickoff prompt at the end.

## What shipped
- `docs/tutorials/genres/README.md`: the design (not rendered). A five-line genre profile (chord, motion, line, scale, form); for baroque, classical, jazz and blues: the signature in Musifold's terms, what is reused, what would be needed, and a table of listening examples with source and confidence; structure (one page + deck per genre, hub once a second page exists); order jazz → blues → classical → baroque (least new code first); the genre lens in two forms; ten open questions; the source list.
- `docs/tutorials/genres/jazz.qmd`: the first genre page, `draft: true`, html + revealjs (`jazz-slides.html`). Existing widgets only, no new JS and no CSS change: 5 `progression` blocks (the lens "Jazz it up" = I–vi–ii–V in four stages; ii–V–I with shells, added notes and the opening of "Tune Up"; front door / tritone sub / backdoor; the fourth-built "So What" chord with forced voicings; dominant chain), 3 `songs` blocks (`guide`, `tritone`, `chain`), a Tonnetz walk, and `mode-window` for Dorian. It ends with "What this page leaves out" and "Sources".
- Why jazz first: the map already has a Jazz path of twelve moves with lessons, five jazz tunes are already encoded, the private source (Tymoczko ch. 10) is on jazz, and the page needed no new code.
- `PARKED.md`: the Genres item now links the design and the draft, and lists what stays parked.
- Checked in a browser (Playwright, 1280x720): the page mounts all 10 widgets, every preset and song button was clicked, no console errors or warnings on the page. The deck has 22 slides, none scrolls (scrollHeight = clientHeight = 700 on every content slide, also after clicking every preset; the three section title slides read 126/120, the known stack-parent artifact). The deck's only console message is Quarto's own deprecated `apple-mobile-web-app-capable` meta. `quarto render` of the file gives no warnings.

## Uncommitted / in flight
- Nothing of mine. Not pushed.

## Parked or broken
- **Sound not heard**: voicings were checked by note arithmetic and on one screenshot, not by ear.
- Phone width not checked for the page (no horizontal overflow at 1280).
- Forced voicings show the parsed chord's name and tones: the fourth chord reads "Em7 (+4th): E G B D" while the fretboard shows E A D G B, and G13 / C6/9 read "G7" / "C6". Real fix: 9th/11th/13th qualities in `guitar-chords.js` (guitar unit).
- The `songs` block for `tritone` also prints the site's Schubert mention. It fits the text (tritone substitution has classical roots), so it was kept.
- Web sources were read through a fetch tool that summarises pages; the books Wikipedia cites were not opened. Medium rows (Pachelbel's chord table, The Girl from Ipanema, All the Things You Are) must not go on a page as they are.
- Failed candidates, recorded in the design: Cross Road Blues is not 12-bar; no source for Sweet Home Chicago; the iii–♭iii–ii walk in Stormy Monday is Bobby Bland's version, not T-Bone Walker's; no sourced chord chart for The Thrill Is Gone or Giant Steps; the whole-step move of the "So What" chords with exact pitches is not sourced (the page shows the chord on E and on D without claiming it is the recorded figure).
- → meta: CLAUDE.md has no Genres bullet yet (the README, the jazz draft and its deck, drafts stay unlinked, song and style claims need a source row in the README).
- → guitar: possible "Blues" and "Baroque" paths in `move-graph.js` PATHS, and a `genre` tag on SONGS (open question 8).

## Open questions for the user
1. Structure: one page + deck per genre, hub later. Agreed, or a hub first?
2. Order: blues next (least new code), or classical/baroque first?
3. "Classical": the Classical era only, or common practice including Schubert and Chopin?
4. Instrument: do baroque and classical pages stay on the fretboard, or get a keyboard/staff view?
5. New code: may the chord engine (guitar unit) gain 9ths, 13ths and inversions, or do genre needs stay in a separate `genres.js`?
6. Rhythm and texture (swing, shuffle, Alberti, walking bass): in scope, or harmony only?
7. Sources: convert more of Tymoczko (ch. 6–8)? A blues and a baroque/classical source? Is Wikipedia-with-citation enough for the site, or must the cited book be read?
8. Songs: genre examples as text mentions, or encoded with playback in `SONGS`?
9. Publishing: when jazz drops `draft: true`, a "Genres" navbar entry and home card, or under Guitar Harmony?
10. Jazz page: are forced voicings labelled "Em7 +4th" good enough for the fourth chord, or wait for real m11 chords?

## Next steps
1. User: listen through the jazz page and deck, answer the questions above.
2. Blues page (if order is confirmed): needs the 12-bar form grid as the first widget in `docs/assets/widgets/genres.js`; listening rows are ready in the README.
3. Hub `genres/index.qmd` with the cross-genre lens once two pages exist.

## Kickoff prompt
```text
Title this session `musifold-genres · blues page`.
agent: claude
Read handoffs/handoff-20261208-013641-genres-design-jazz-draft.md, docs/tutorials/genres/README.md (sections 2.4, 3, 4), docs/tutorials/genres/jazz.qmd (the page pattern) and CLAUDE.md. Unit: genres (docs/tutorials/genres/, new widget code only in docs/assets/widgets/genres.js; ask musifold-manager before touching musifold.js/musifold.css; do not edit existing pages, other widgets, _quarto.yml, index.qmd or CLAUDE.md). Apply the user's answers to the open questions in the handoff first; if the order was not confirmed, ask the manager.
Task: draft docs/tutorials/genres/blues.qmd (draft: true, html + revealjs blues-slides.html) on the jazz page's section pattern, with a 12-bar form grid widget (`form-grid` in genres.js: twelve boxes that follow a looping progression; presets standard, quick change, minor, bebop) and only the high-confidence listening rows from the README. Song and style claims must be sourced, never invented.
Done when the page and deck render with no warnings, mount with no console errors, and no slide scrolls at 1280x720. At wrap: commit by path, write a handoff (series genres), send the three-line report to musifold-manager. Do not push. Delete .playwright-mcp/ and stop any local server you start.
```
