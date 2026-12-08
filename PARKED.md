# Parked ideas

Ideas that are not started. The project follows "always complete, never finished": finish what exists before starting anything here. When one is picked up, move it out of this list into a handoff or a lesson. Each item has its date and source.

## Guitar Harmony: moves without a lesson

Not on the published move map until they have a lesson (also noted in comments in `docs/assets/widgets/move-graph.js` and `docs/tutorials/guitar-harmony/map.qmd`).

- 2026-11-23, map comment: pedal point and walking bass lines.
- 2026-11-23, map comment: slash chords and inversions.
- 2026-11-23, map comment: the minor circle of fifths, i – iv – ♭VII – ♭III – ♭VI – ii° – V – i.

## Guitar Harmony: features and publishing

- 2026-11-23, map comment: strummed audio (strings staggered); for now the sound is a simple pluck.
- 2026-11-23, map comment: when ready, remove `draft: true` and add the cluster pages to the navbar and `docs/index.qmd` (the user decides when).
- 2026-11-23, guitar handoff: no documented song yet for *Third substitution* (none to be invented; research found only medium/low candidates, see handoff-20261208-010000-research-songs-similar-projects.md).

## Other instruments

- 2026-11-19, user: fifth-tuned 4-string instruments (violin GDAE, mandolin GDAE, tenor banjo CGDA) as fretboard/fingerboard widgets like the guitar, for interactive practical harmony lessons. Note: "banjo" here means the tenor banjo; the common 5-string banjo is tuned to open G, not in fifths.

## Genres

- 2026-11-19, user: a discussion + research approach for brainstorming music genres: baroque, classical, jazz, blues. Open questions for when it is picked up: the format (a discussion page per genre, a research session with quote-checked claims, or both), and how genres connect to the existing tutorials (Tonnetz, guitar moves).
- 2026-12-08, genres unit: the design exists, [docs/tutorials/genres/README.md](docs/tutorials/genres/README.md) (per genre: its signature in Musifold's terms, what it reuses, what it would need, sourced listening examples; one page + deck per genre; order jazz, blues, classical, baroque; the "genre lens"; open questions for the user). Two pages are drafted: [Jazz](docs/tutorials/genres/jazz.qmd) (existing widgets only) and [Blues](docs/tutorials/genres/blues.qmd) (2026-12-08; the `form-grid` and `blues-scale` widgets in `docs/assets/widgets/genres.js`), both `draft: true` and not in the nav or `index.qmd`. Still parked: the classical and baroque pages, a genres hub, blues form variants (quick change, minor, eight-bar, bebop; wait for a book source), the widgets the design still lists (scale boxes on the fretboard, phrase and cadence timeline, bass-line and sequence player), genre paths on the move map, and publishing the jazz page.

## App

- 2026-11-25, user: an app for interactive music concepts, lessons, theory, a practical guide and challenges, set up like a language-learning app (Lingua-style). Proposal: a path/unit/lesson/challenge structure with short drills, spaced review and streaks, reusing the existing widgets (`docs/assets/widgets/`) as the exercise engine, with the Quarto notes as the lesson content. Open questions for when it is picked up: PWA vs native, content format (typed JSON exercises generated from the notes vs hand-written), progress storage (local first), and whether it lives in this repo or a sibling one. First step was a prototype of one challenge type inside the existing site (no new app).
- 2026-12-06, app unit: the first prototype exists: a draft page, [Name the interval](docs/tutorials/practice/intervals.qmd) (`docs/assets/widgets/challenge.js`: a reusable round/score/feedback shell, `Musifold.challenge.define`, and the "intervals" type with difficulty and sound settings). 2026-12-08, app unit: a second challenge exists on the same shell, [Spot the Tonnetz move](docs/tutorials/practice/tonnetz-moves.qmd) (type `tonnetz-moves`: P/L/R, then two-step moves; answer reveal on a small Tonnetz patch with the shared edge). Still parked: progress storage, streaks, spaced review, a path/unit/lesson structure, more challenge types (chord quality, scales, longer Tonnetz walks, descending intervals), the PWA-vs-native and repo questions, and linking the page from the nav and `index.qmd`.

## Outreach

- 2026-11-19, user (premature, a possible direction): look at who else works on similar ideas (geometric and interactive music theory sites, channels), and whether Musifold could be promoted on YouTube or elsewhere.
- 2026-11-19, user: ask a few friends and family who make music for feedback. Natural moment: once the guitar guide is one structure and the untested paths are checked, before the guide drops `draft: true`.
