---
title: "research · songs + similar projects"
date: 2026-12-08
timestamp: 20261208-010000
series: "research"
status: consumed
git_commit: "b6c075c"
refs: []
---

**How to resume (one paste):** the kickoff prompt at the end.

## What shipped
Research only; no tracked file except this handoff was touched. Two lists, with sources.

### 1. Songs for the two moves without one

Both moves as the site defines them (`move-graph.js` NODES, `hold-step.qmd`): **Neighbour triads** (`plr`) = P/L/R, two notes hold and one moves by a step (C–Cm, C–Am, C–Em). **Third substitution** (`thirdsub`) = a chord swapped for the one a third away that shares two notes (vi for I, iii for I, ii for IV).

Main source for neighbour triads: Guy Capuzzo, "Neo-Riemannian Theory and the Analysis of Pop-Rock Music", *Music Theory Spectrum* 26/2 (Fall 2004), pp. 177–200, doi 10.1525/mts.2004.26.2.177. I read the full text (JSTOR copy on docdrop; UCI copy fails TLS). It is a published analysis with harmonic reductions, not a transcription, so the chords are "as Capuzzo gives them". Not quoted; paraphrased.

**Neighbour triads: proposed (high)**

| Song / artist | Passage | Chords | Move | Source | Confidence |
|---|---|---|---|---|---|
| Creep, Radiohead | guitar ostinato, verse | G B C Cm (I III IV iv in G) | **C → Cm is P** (the 3rd drops a half step). Capuzzo names it: "P maps C+ onto C−" | Capuzzo 2004, Ex. 7(a)–(b), pp. 186–187 | **High** |
| Lay, Lady, Lay, Bob Dylan | verse | A C♯m G Bm | **A → C♯m and G → Bm are L** (leading-tone exchange: A→G♯, G→F♯, two notes hold). The chords are Capuzzo's; the L labels are mine, from the standard definition (they match the site's C→Em) | Capuzzo 2004, Ex. 7(e), p. 188 | **High** (chords documented; operation derived) |
| Shake the Disease, Depeche Mode | chorus | Dm Fm D♭ B♭ | **Fm → D♭ is L** (F and A♭ hold, C falls to D♭). Capuzzo labels it L. The other links (Dm→Fm, D♭→B♭) are compound RP, so use only the one pair | Capuzzo 2004, Ex. 2(a)/(f), pp. 178–180 | **High** for the pair; it is a modal, synth-based loop, so it plays poorly as a guitar example |

Notes for the lesson author:
- Creep is already on the site for the borrowed iv (`SONGS`, nodes secdom/mediant/iv). Reusing it for `plr` is free: add `"plr"` to its `nodes`, and tell the reader that C → Cm is the parallel move.
- No **relative (R, C → Am)** example is proposed. "Stand By Me" (I–vi–IV–V) is the obvious one, but the only source I reached is Wikipedia's "50s progression", which gives no key and cites Allan Moore (*Popular Music*, 1995) only through a summary I could not verify. That is **medium**; do not propose. A fix is to read Moore 1995 or a published songbook page. Same for Every Breath You Take, Blue Moon, Earth Angel (listed there without a usable citation).
- Capuzzo's "Morning Bell" (Radiohead, A− C♯− G+ D+) and Ex. 5/6 (Ozzy, Zappa) use compound ops (PL, RPR, RP) and are not single neighbour moves; skip for this move.

**Third substitution: nothing reaches high.** Documented candidates, none proposed for the site:

| Song / artist | Passage | Chords | Move | Source | Confidence |
|---|---|---|---|---|---|
| Mexico, Jump, Little Children | last two phrases of each verse | IV–I–V–vi (Roman numerals only, no key) | V → vi: **vi for I** after V, the deceptive cadence | Open Music Theory, "Harmony: the Singer-Songwriter Chord Progression" (human.libretexts.org, Open_Music_Theory_1e, 8.1.4.01); no transcription cited | **Medium** (analysis, no key, no recording or transcription cited) |
| True Colors, Kelly & Steinberg | deceptive-cadence example | chords only in a figure I did not see | V–vi | Hutchinson, *Music Theory for the 21st-Century Classroom*, §7.4 Cadences, Fig. 7.4.7 (musictheory.pugetsound.edu/mt21c/cadences.html) | **Low** until the figure is read |
| Reelin' in the Years, Steely Dan (writers Becker & Fagen) | bars 5–8, after ♭VII–I in bars 1–4 | …→ vi (symbols only in a figure) | vi as deceptive resolution | Hutchinson, §9.6 Subtonic VII in popular music, Fig. 9.6.5 | **Low** until the figure is read |
| With or Without You, U2 | loop | D A Bm G (I V vi IV) | V → vi inside a loop | already on the site (`popaxis`); Open Music Theory lists it in the same progression | not a deceptive cadence in the source; skip |

- Lay, Lady, Lay (above) also holds an **I → iii** (A → C♯m), which is the site's "iii for I". It is documented as an L move, not as a substitution for I, so it would need careful wording.
- **ii for IV**: no documented pop song found. Wikipedia's "Chord substitution" and Open Music Theory give it only as a generic C-major example, no song. I did not find a source in the time spent.
- Tried and failed: Open Music Theory "4 Chord Schemas" (HTTP 403), Wikipedia "Deceptive cadence" ("Bring the Boys Back Home", Pink Floyd, no chords, [citation needed]), Hutchinson 19.4 (♭VI, anthem only).
- Practical next step: open the Hutchinson figures (Fig. 7.4.7, 9.6.5) in a browser, or read a published score or songbook for "Mexico" / a Beatles song (e.g. a published Beatles chord book) and re-grade. Until then **keep the parked note**: no documented song for *Third substitution*.

### 2. Similar projects

"Fetched" means I opened the page this session; "unverified" means I know it from memory or a search snippet only and did not open it (check before outreach).

**Interactive Tonnetz / neo-Riemannian tools**
- **Neo-Riemannian Harmony** (Oliver Steele). https://viz.osteele.com/neo-riemannian. Fetched. Tonnetz lattice with P/L/R moves, a "voice ribbon" showing which notes hold and which move, a PLR decision trace, a walk generator with guitar/violin audio. Audience: people who already know what P/L/R is. Differs: one concept, one page; no lessons, no guitar fretboard, no move map beyond PLR. The closest match to the `plr` widget.
- **TonnetzViz** (Ondřej Cífka, 2016). https://cifkao.github.io/tonnetz-viz. Fetched. Real-time MIDI input drawn on the Tonnetz; synth, keyboard input. Audience: musicians with a MIDI controller. Differs: a performance/visualiser tool, no teaching. Last date shown: 2016.
- **Neo-Riemannian Theory Explained** (author not named). https://tonnetz.pages.dev/explain-music. Fetched (explainer page only; its Visualization page not opened). Text explanation of P/L/R, Nebenverwandt, Slide, Hexatonic Pole plus a visualisation. Differs: theory-first and neo-Riemannian only.
- **The Tonnetz Environment** (Guichaoua, Besada, Bisesi, Andreatta; CSEDU 2021, doi 10.5220/0010532606800689). Platform: https://guichaoua.gitlab.io/web-hexachord/ (from the paper's footnote; platform page not opened). Fetched paper. Web platform for "mathemusical" learning: pitch circles, Tonnetz and dual tilings, Babbitt hexachord theorem. Audience: students and researchers of mathematical music theory (IRCAM/Andreatta circle). Differs: algebraic and research-oriented; no songs, no guitar.
- **ChordGeometries 1.1** (Dmitri Tymoczko). https://dmitri.mycpanel.princeton.edu/ChordGeometries.html. Fetched. Free desktop software for chords and voice leadings in geometric spaces (Möbius strip, 4-D space); companion to the 2006 *Science* paper. The page says the standalone apps are no longer supported; only the Max/MSP source is. Differs: it is the source of Musifold's geometric view, but a Max patch, not a web lesson. Musifold's own theory source is Tymoczko's *A Geometry of Music* (OUP 2011).
- **Touch Tonnetz** (iOS app), **Tonnetz Pro** (https://cyberchriz.github.io/musictools/), **Tonnetzophone** (https://codeberg.org/vpratz/tonnetzophone, just-intonation instrument), **Transformational Tonnetz** (a portfolio project). Search results only, unverified: small instruments and viewers.
- **Walker & Don, "A Geometric Analysis of the Harmonic Structure of In My Life"** (arXiv 2008.11749). Fetched, read. Authors James S. Walker and Gary W. Don, companion to their book *Mathematics and Music: Composition, Perception, and Performance* (CRC, 2013). Tonnetz analysis of the song, whose chord changes are all single Tonnetz moves. Useful: "In My Life" is already in Musifold's `SONGS`; this paper is a documented source for it and a possible citation.
- **Others I know but did not fetch (unverified):** Moreno Andreatta's HexaChord / OpenMusic work (IRCAM) and *Mathemusical Conversations*; Simon Holland's **Harmony Space** (Open University, a spatial interface for harmony and chord sequences); Julian Hook, *Exploring Musical Spaces* (OUP 2023); Google **Chrome Music Lab**.

**Interactive theory courses and databases**
- **Ableton, Learning Music**. https://learningmusic.ableton.com. Fetched. Free browser course for beginners: beats, notes, scales, chords, basslines, song structure; interactive and playable; many languages. Differs: beginner-first and DAW-minded; no geometry, no instrument-specific harmony.
- **Open Music Theory**. https://openmusictheory.github.io. Fetched. Open-source interactive college theory textbook (Shaffer, Hughes, Moseley; ed. Shaffer and Wharton; CC BY-SA 4.0; © 2022). Differs: conventional curriculum, notation-based, classical and pop analysis; not geometric. Also a citable source for pop-song claims.
- **musictheory.net** (Ricci Adams). https://www.musictheory.net. Fetched, but only a thin shell (apps Lessons and Tenuto, © 2000–2025). The long-running lessons/exercises/tools site, from memory. Differs: lessons plus drills in the conventional way; the model for the `practice/` challenges.
- **Hooktheory TheoryTab**. https://www.hooktheory.com/theorytab. Fetched. Crowd-sourced database of 80k+ songs as chords and melody in Roman numerals, with playback, trends and progression search; actively maintained (© 2026). Differs: data and songwriting tool, not teaching; a place to find candidate songs, but crowd-sourced, so not a "documented source" in Musifold's sense.

**YouTube / video** (not checked, from memory; verify before use): 12tone, Adam Neely, Nahre Sol, David Bruce, Rick Beato. General theory explainers; none I know of builds interactive widgets or covers guitar-voicing moves as a connected map.

### Observations (input for a later outreach decision; no outreach done)
1. **Distinctive: the move map.** The tools above each take one space (the Tonnetz, a chord-geometry torus, a MIDI lattice). Musifold's five clusters tie voice-leading moves (hold/step, fifth motion, symmetry, parallel, space) into one map, with songs on each move. I found nothing else that organises guitar harmony this way.
2. **Distinctive: the fretboard.** The Tonnetz tools I opened are keyboard-agnostic or MIDI/lattice based; the neo-Riemannian page by Steele plays guitar sound but draws no fretboard. Musifold shows one-finger-moves voicings on a fretboard with E/A-string barre and shell voicings chosen by nearest voice leading.
3. **Overlap: the neo-Riemannian core.** The `plr` / Tonnetz widgets duplicate what Steele's page, TonnetzViz and the Tonnetz Environment already do well. Musifold's difference is only context (lessons, songs, guitar), not the visualisation itself. If outreach happens, Steele's tool is the natural neighbour and a link target.
4. **Overlap: the course shape.** Ableton, musictheory.net and Open Music Theory already own "interactive beginner theory". The `practice/` challenges would compete there; Musifold's niche is the harmonic part, not the basics.
5. **Weak point and opportunity: documented songs.** Open Music Theory and Hooktheory offer song analysis but without quote-checked claims; Musifold's rule (every song documented) is a differentiator but is also why *Third substitution* is empty. Capuzzo 2004 and Walker & Don are good citations to build on.
6. The geometric-music-theory community around Tymoczko, Hook and Andreatta/IRCAM is academic and tool-poor on the web (ChordGeometries unsupported, HexaChord research-grade). A free, browser-based lesson layer is an open gap, not a crowded one. Whether to contact them is a later decision.

## Uncommitted / in flight
- Nothing of mine except this handoff. Other sessions' changes are in the tree (PARKED.md, hold-step.qmd and the other guitar pages, challenge.js, intervals.qmd, a new `practice/tonnetz-moves.qmd`, an edited guitar handoff) and are not mine; I committed only this file by path.
- Scratch copies of Capuzzo and Walker–Don text live only in the session scratchpad (outside the repo). Not committed, not quoted at length.

## Parked or broken
- Third substitution still has no documented song (see list). Not added to `move-graph.js`; I was told not to edit tracked files.
- The unverified links above (Harmony Space, HexaChord, Hook, YouTube channels, Touch Tonnetz, Tonnetz Pro) need a check before anyone cites them.
- Wikipedia "50s progression" row for Stand By Me: citation details unverified (only seen in a model summary).

## Next steps
1. Guitar unit: add `"plr"` to Creep's `nodes`; optionally add "Lay, Lady, Lay" (Dylan; `A C♯m G Bm`, `I iii ♭VII ii` in A, note: Capuzzo 2004 p. 188; the L moves A→C♯m and G→Bm) as a new `SONGS` entry for `plr`. Shake the Disease only as a `MENTIONS` text line, if at all. Capuzzo 2004 should be cited in the note.
2. Research unit: close the Third substitution gap: read Hutchinson Fig. 7.4.7 (True Colors) and Fig. 9.6.5 (Reelin' in the Years), and look for a published source for I–vi–IV–V / "Stand By Me" (Allan Moore 1995 or a songbook), then re-grade.
3. Before outreach: verify the unverified links and read Steele's visualiser more closely (credit/licence of its audio, MusyngKite CC BY-SA 3.0).

## Kickoff prompt
```text
Title this session `musifold-research · third-substitution source`.
agent: claude
Read handoffs/handoff-20261208-010000-research-songs-similar-projects.md, PARKED.md and CLAUDE.md (song claims must be documented, never invented; papers/ and answers/ are private, never committed). Unit: research. Do not edit docs/ or any tracked file except your own handoff in handoffs/.
Task: find a documented song for the move "Third substitution" (hold-step.qmd, #third-substitution): read Hutchinson's figures (musictheory.pugetsound.edu/mt21c/cadences.html Fig. 7.4.7 True Colors; SubtonicVIIinPopMusic.html Fig. 9.6.5 Reelin' in the Years) and look for a published source for Stand By Me (Allan Moore, Popular Music 1995, or a songbook). For each: song, artist, passage, chords, source, confidence. Only high-confidence, sourced ones may go on the site.
Done when the list is in a handoff. At wrap: commit by path, write a handoff (series research), send the three-line report to musifold-manager. Never push. Delete .playwright-mcp/ and stop any local server.
```
