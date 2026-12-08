---
title: "research · genre sources"
date: 2026-12-08
timestamp: 20261208-021408
series: "research"
status: open
git_commit: "b07665d"
refs: ["handoff-20261208-013641-genres-design-jazz-draft", "handoff-20261208-010000-research-songs-similar-projects"]
---

**How to resume (one paste):** the kickoff prompt at the end.

## What shipped
Nothing under `docs/`; nothing of mine is committed except this handoff (and the `consumed` flag on the previous research handoff). All source material is private and gitignored.

1. **Tymoczko ch. 6–8 converted** (no blocker). `papers/tymoczko_2011_geometry_ch06-08.pdf` (PDF pages 214–325 of the full-book PDF = printed pp. 195–306; offset 19) → lab docling on gamma2 → `papers/tymoczko_2011_geometry_ch06-08/tymoczko_2011_geometry_ch06-08.md` (38,971 words, 124 figure PNGs in `_artifacts/`, `.json`). Converted from the user's own PDF, not from the lab collection. Temp files on gamma2 removed. Figures and tables (progression maps, Fig. 7.1.6 probabilities, sequence tables) are images or garbled tables in the text; docling ligatures ("fi  rst") split some words.
2. **Claims digest**: `answers/tymoczko_2011-ch06-08-classical-baroque.md`, 26 quotes, all verbatim (checker: 26 verbatim, 0 missing). Read in full: §6.3–6.4, §7.1–7.3, start of §7.5, §8.1–8.2, §8.4. Skimmed only: §6.1–6.2, §6.5–6.8, §7.4, §7.6, §8.3, §8.5–8.8 (Chopin is there: §6.5, §8.5).
3. **Blues and jazz-blues sources**: `answers/blues-and-jazz-blues-sources.md`, 32 quotes, all verbatim. Read as raw text (curl, not a summarising fetch): Open Music Theory "The blues progression", Hutchinson §12.4, §31.8, §31.9, plus Tymoczko ch. 10. Raw copies in `papers/web_blues_sources/` (also the Wikipedia wikitext I read for the medium rows; the books Wikipedia cites were **not** opened).

## Key findings
- **The rule is hard on Wikipedia.** Every blues form variant (quick change, minor, bebop, eight-bar) sits in an article whose sentence cites a book none of us has: Spitzer 2001, McCumber 2006, Hal Leonard 1995, Rubin 1998. Under "cited source actually read", they stay in the design doc. Only OMT, Hutchinson and Tymoczko were read as sources.
- **Citable now**: the 12-bar form and its three phrases (OMT), Hound Dog / Don't Be Cruel / Surfin' USA (OMT), Johnny B. Goode's table (Hutchinson §12.4), the blues scale and blue notes (Hutchinson §31.9, Tymoczko §10.6), jazz blues tunes (Tymoczko §10.1: Au Privave, Blue Monk, Collard Greens and Black-Eyed Peas are variants of the standard blues; Oleo, Anthropology, Rhythm-a-ning use the I Got Rhythm changes), the So What chord (Tymoczko §10.2), ii–V–I tunes and the turnaround (Hutchinson §31.8).
- **Not found in any source read**: the quick change, the minor blues, the bebop blues, the eight-bar blues as stated forms; chords for any of the recorded songs; "the tonic 7th does not resolve"; shuffle feel.
- Two corrections the Wikipedia pages suggest for the README: "Key to the Highway": Segar's original was a mid-tempo 12-bar; the 8-bar form is Gillum's (with Broonzy) recording. "Hound Dog": Presley's is the straight 12-bar (OMT); Big Mama Thornton's recording has some 13-bar choruses. Both medium (Wikipedia only).

## Blues rows: passage, chords, source, confidence
"Read" = the source named was actually read. **bold** = upgraded or new now that a source was read.

| Row | Passage / chords | Source | Confidence |
|---|---|---|---|
| Chuck Berry, "Johnny B. Goode" | the whole form: I I I I / IV IV I I / V IV I I (Table 12.4.1) | Hutchinson §12.4 (read) | **high** (form only) |
| Elvis Presley, "Hound Dog" | straight 12-bar: same three phrases | OMT (read); Hutchinson §12.4 lists it (read) | **high** (Presley's version) |
| **Elvis Presley, "Don't Be Cruel"** (new) | 12-bar with II–V–I in the last phrase instead of V–IV–I | OMT (read) | **high** |
| **Beach Boys, "Surfin' USA"** (new) | 16-bar blues; the first two phrases begin on V (V / I /) | OMT (read) | **high** |
| B.B. King, "The Thrill Is Gone" | slow 12-bar in B minor (King's version); no chart | Wikipedia (cites Hal Leonard 1995, unread) | medium |
| Bobby Bland, "Stormy Monday" | Wikipedia table: bars 5–6 IV9; bar 7 I7–ii7; bar 8 iii7–♭iii7; bar 9 ii7; bar 10 V9; bar 11 I7–IV9; bar 12 I7–V9; bar 2 is IV9 too (a quick change) | Wikipedia (cites Rubin 1998, unread) | medium |
| "Key to the Highway" | Gillum/Broonzy: eight bars, I V7 / IV IV / I V7 / I–IV I–V7 | Wikipedia (cites Hal Leonard 1995 and a record, unread) | medium |
| Parker, "Billie's Bounce", "Now's the Time" | F blues; bebop blues: bars 9–10 ii7–V7, bar 8 V/ii♭9, bars 11–12 I7 V/ii♭9 / ii7 V7, bar 6 ♯IV°7 | Wikipedia "Twelve-bar blues" (cites Spitzer 2001 p. 62, unread) | medium |
| **Au Privave, Blue Monk, Collard Greens and Black-Eyed Peas** (new) | "variants on the standard blues progression"; no chords | Tymoczko §10.1 (read) | **high** (that they are blues variants) |
| Coltrane, "Mr. P.C." / "Equinox" (new) | minor blues (Mr. P.C.): Cm7 Cm7 Cm7 B♭/C Cm7 (C7) / Fm7 Fm7 Cm7 B♭/C Cm7 / A♭7 G9 Cm7 B♭/C Cm7 | Wikipedia (chart from a web page; Spitzer 2001 for the form, unread) | medium |
| Quick change (IV in bar 2) | I IV I I / IV IV I I / V IV I I | Wikipedia (McCumber 2006, unread) | medium |
| Blues scale and blue notes | 1 ♭3 4 ♭5 5 ♭7; ♭3 and ♭5 are not chord tones; Cream, "Sunshine of Your Love" as the example | Hutchinson §31.9.1 (read); Tymoczko §10.6 (read) | **high** |
| Not to use | "Cross Road Blues" (14–15-bar verses, Headlam 1997 via Wikipedia); "Sweet Home Chicago" (no source) | — | unchanged |

## Medium rows re-checked (blues and jazz): what can go on the site
**Can go on a page now (source read)**: Johnny B. Goode, Hound Dog, Don't Be Cruel, Surfin' USA; the 12-bar form and phrases; Au Privave / Blue Monk / Collard Greens as blues variants (text mention); Oleo, Anthropology, Rhythm-a-ning on the I Got Rhythm changes (Tymoczko §10.1; Oleo as AABA, 32 bars, §10.7); the So What chord (three perfect fourths and a major third, from Evans's playing on the Miles Davis tune, §10.2); Autumn Leaves and Tune-Up as ii–V–I tunes and the turnaround with tritone substitutes (Hutchinson §31.8); blues scale and blue notes.

**Stay in the design doc (cited book unread)**: The Thrill Is Gone, Stormy Monday chords (and its quick change), Key to the Highway, Billie's Bounce / Now's the Time bebop pattern, minor blues (Mr. P.C., Equinox), the quick change, the eight-bar form; for jazz: "Autumn Leaves is a circle of fifths made of ii–V units in G minor" (Kostka, Payne & Almén), "Tune Up" in D then C then B♭ (Hellmer & Lawn), "So What" 16/8/8 bars on D and E♭ Dorian (Khan), "I Got Rhythm" A section as I–vi–ii–V (Ellis, Spitzer), "Giant Steps" keys (Whaley), "The Girl from Ipanema" (medium already), "All the Things You Are" (no source). **Flag**: Autumn Leaves, April in Paris, Sweet Georgia Brown, My Funny Valentine and Ipanema are already encoded in `SONGS` with chords; the chord data's source was not re-checked here, and only the "ii–V–I tune" fact for Autumn Leaves is now backed by a read source.
- Baroque/classical README rows rely on Hutchinson pages read earlier through a summarising fetch; I did not re-read them raw (out of scope for this session). They are small pages and can be re-read the same way as the blues pages (curl, strip, quote-check).

## Parked or broken
- Tymoczko ch. 6–8: figures not read (the converted text carries only captions and some garbled tables). Figure 10.7.1 (Oleo's changes, image) would give the I Got Rhythm chords, and Fig. 7.3.1 the sequence list (the minor circle of fifths is not stated in prose): both are PNGs in the `_artifacts/` folders and could be read by eye.
- Chopin (§6.5, §8.5) and key distance (§7.4) not read; needed if the classical page uses them.

## Needs from the user (to lift the medium rows)
Any one of these as PDF, saved in the repo's `papers/` folder, would let me quote-check the blues and jazz-blues forms: Peter Spitzer, *Jazz Theory Handbook* (2001), pp. 62–63 (bebop blues, minor blues, I Got Rhythm); McCumber, *The Total Blues Guitarist* (2006), p. 25 (quick change); Dave Rubin, *Guitar Player Sessions* (1998), pp. 12–14 (Bland's Stormy Monday). Or decide that Wikipedia text read raw counts as read (then the medium rows above become high for the forms).

## → meta (CLAUDE.md should say)
- Research unit holds `papers/tymoczko_2011_geometry_ch06-08/` (printed pp. 195–306) and `papers/web_blues_sources/` (raw copies of the open-textbook pages and Wikipedia wikitext read on 2026-12-08), both gitignored; the digests are `answers/tymoczko_2011-ch06-08-classical-baroque.md` and `answers/blues-and-jazz-blues-sources.md`.
- The genres source rule needs one line: a Wikipedia sentence counts as read only when its cited book was opened; open textbooks (Hutchinson, Open Music Theory) and Tymoczko count when read as text, not via a summary.
- The "Private material" bullet: also covers `papers/web_blues_sources/`.

## → genres
Use the "can go on a page now" list above for the blues page; keep the form variants as unsourced presets only if the page says nothing about who plays them, or wait for Spitzer. README: add the new high rows (Don't Be Cruel, Surfin' USA, Au Privave / Blue Monk / Collard Greens), correct the Key to the Highway and Hound Dog notes (medium), and downgrade the Wikipedia-only "high" rows in 2.3 and 2.4 to medium as listed above.

## → guitar
`SONGS` candidates with a read source: Johnny B. Goode (I7 I7 I7 I7 / IV7 IV7 I7 I7 / V7 IV7 I7 I7: Hutchinson gives plain Roman numerals, the sevenths are not in the source), Hound Dog, Don't Be Cruel (altered last phrase). Add them only as plain-triad or as-in-source forms.

## Next steps
1. User: send or point to a book PDF for the blues forms, or decide that raw Wikipedia text counts (see above).
2. Optional: read Fig. 10.7.1 and Fig. 7.3.1 (PNGs) to get the Rhythm changes and the sequence list as readable claims.
3. Re-read the Hutchinson baroque/classical pages raw (§9.1, §10.9, §13.3, §14.3.2, §16.3, §20.2, §21.5) and quote-check, then update the README table's confidence.
4. Skim §7.4, §6.5, §8.3, §8.5 for the Schubert/Chopin side.

## Kickoff prompt
```text
Title this session `musifold-research · genre sources 2`.
agent: claude
Read handoffs/handoff-20261208-021408-research-genre-sources.md, answers/tymoczko_2011-ch06-08-classical-baroque.md, answers/blues-and-jazz-blues-sources.md, docs/tutorials/genres/README.md (sections 2.1, 2.2 and 6) and CLAUDE.md (papers/ and answers/ are private: never commit, never quote at length on the site). Unit: research (papers/, answers/, your own handoff). Do not edit docs/.
Task: (1) re-read the Hutchinson pages behind the baroque and classical rows (§9.1, §10.9, §13.3, §14.3.2, §16.3, §20.2, §21.5) as raw text, copy them to papers/, write quote-checked claims into answers/, and list the confidence per README row; (2) read Fig. 10.7.1 and Fig. 7.3.1 from the ch10 and ch06-08 _artifacts PNGs and add the Rhythm changes and the sequence list as claims; (3) if the user supplied a book PDF for the blues forms, convert it (lab docling on gamma2, paper-text) and quote-check the form variants.
Done when each README baroque/classical row has a read-source verdict in the handoff. At wrap: commit by path, write a handoff (series research), send the three-line report to musifold-manager. Never commit papers/ or answers/. Do not push.
```
