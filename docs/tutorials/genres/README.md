# Genres: design

Status: design, 2026-12-08 (genres unit). Not rendered by Quarto (the site renders only `.qmd`).
Two pages are drafted: [`jazz.qmd`](jazz.qmd) and [`blues.qmd`](blues.qmd) (both `draft: true`). Classical and baroque are parked (`PARKED.md`).

**Source rule (user, 2026-12-08):** a claim goes on a page only if its cited source was actually read. A Wikipedia sentence counts as read only when the book it cites was opened; open textbooks (Hutchinson, Open Music Theory) and Tymoczko count when read as text. Confidence below follows that rule; rows marked *medium (rule)* were *high* before it.

## 1. The idea: a genre is a lens, not a new topic

Musifold already teaches moves: how voices get from one chord to the next (the guitar move map, the Tonnetz). A genre page adds no theory. It asks **which moves a style leans on, in what texture, and in what form**, and lets the reader hear them.

Each genre gets the same five-line profile, so the four pages can be compared:

| Line | Question | Where Musifold already has the vocabulary |
|---|---|---|
| Chord | How many voices, which chord types? | triads (Tonnetz), 7th chords and shells (Fifth motion) |
| Motion | Which cluster of the move map does it favour? | Hold & step, Fifth motion, Symmetry, Parallel |
| Line | Who leads: the bass, the top voice, the guide tones? | voice-leading readout of the `progression` widget, Tonnetz walk |
| Scale | Which scale or mode sits over the chords? | tetrachords and modes (Fundamentals 3), tuning (Fundamentals 2) |
| Form | What repeats? | loops (`data-loop`), the 12-bar blues |

The frame follows Tymoczko's five features of tonality (*A Geometry of Music*, ch. 1): stepwise melody, consonance, similar chords within a passage, a limited scale, a centre. A genre is one setting of those five.

## 2. The four genres

Confidence of a listening example: **high** = a source was opened and states the claim plainly; **medium** = stated but uncited or vague. Only *high* rows may go on a page. Sources are listed in section 6. Bar numbers and chord charts not confirmed there must not be added from memory.

### 2.1 Baroque

**Signature in Musifold's terms**

- Chord: triads and their inversions. The chord is read **up from the bass** (figured bass, basso continuo), not down from a chord symbol.
- Motion: **Fifth motion** as a *sequence*: the descending-fifths chain, in minor the full circle i–iv–VII–III–VI–ii°–V–i (this is the parked "minor circle of fifths" lesson). On the Tonnetz a fifths sequence is a straight walk along the fifths axis.
- Line: **Hold & step** by rule: suspensions (7–6, 9–8, 4–3) hold one voice over a moving bass and then step it down. The Picardy third and the Neapolitan are already in the lessons.
- Line in the bass: **ground basses**. The lament bass (a chromatic descent through a fourth) is a line cliché moved into the bass, and a cousin of the Andalusian cadence.
- Scale: major and minor. A natural link to Fundamentals 2 (temperament), but no source for a tuning claim was checked: leave it out until one is.
- Form: the repeating bass (ground, passacaglia, chaconne) and the sequence.

**Reuses**: `progression` presets (Circle sequences, Suspended chords, Line clichés, Andalusian cadence, Neapolitan); Tonnetz in progression and walk modes; the map path "Classical & film".

**Would need**: (a) inversions and slash chords drawn properly on the fretboard (parked in the guitar unit); (b) a **bass-line and sequence player**: a bass pattern with figures above it, stepped down by a fixed interval; (c) the minor circle of fifths as a lesson and a map node; (d) a keyboard or two-staff view, because this music is not guitar music (open question 4).

**Listening**

| Piece | What to hear | Source | Confidence |
|---|---|---|---|
| Purcell, "When I am laid in earth" (Dido's Lament) | ground bass descending by half steps through a fourth | Wikipedia "Lament bass" (cites Kapilow 2008; Carter & Butt 2005); Open Music Theory, "The lament progression" | high |
| Handel, Passacaglia from the Suite in G minor | circle-of-fifths progression, minor form i–iv–VII–III–VI–ii°–V–i | Hutchinson §9.1 | high |
| J.S. Bach, Brandenburg Concerto No. 2, I | circle-of-fifths progression | Hutchinson §9.1 | high (named example, no chord detail) |
| Handel, Suite in D HWV 349, Alla Hornpipe | 7–6 and 9–8 suspensions | Hutchinson §10.9 | high |
| Pachelbel, Canon in D | ground bass under a canon, I–V–vi–iii–IV–I–IV–V | Wikipedia "Pachelbel's Canon" (chord table uncited) | medium: needs a better source |

Already cited on the site and reusable: Bach, Chaconne in D minor (Andalusian), Bach WTC II F-minor Prelude (deceptive cadence).

### 2.2 Classical

**Signature in Musifold's terms**

- Chord: triads, with V7 as the one regular 7th chord. Few chords, changing slowly.
- Motion: **Fifth motion** at the cadence. The cadence is the unit of form: a phrase is heard by how it ends. The four cadences are already one lesson.
- Line: **Hold & step** as substitution: ii for IV, vi for I (Third substitution). Tymoczko notes that classical music uses many similar progressions where jazz uses one (§10.1), and that the augmented sixth is an early tritone substitution (§10.3).
- Texture: broken chords under a melody (Alberti bass). The same three notes, spread in time.
- Scale: one key at a time, then a move to the dominant key.
- Form: the **period** (a phrase ending on a half cadence, answered by one ending on a perfect authentic cadence), and sonata form (tonic, dominant key, return).

**Reuses**: Cadences, Suspended chords, Third substitution, Neapolitan, Secondary dominants, Mediant moves; the `resolution` widget (V7 → I voices and shared overtones); Tonnetz progression mode; the map path "Classical & film".

**Would need**: (a) a **phrase and cadence timeline**: two phrases as bars, each ending labelled HC or PAC, playing the chords; (b) inversions, for the cadential six-four; (c) an augmented-sixth lesson and node (Symmetry cluster, "same mechanism" edge to Tritone sub); (d) an arpeggio or Alberti playback option (today every chord is strummed as a block).

**Listening**

| Piece | What to hear | Source | Confidence |
|---|---|---|---|
| Mozart, Piano Sonata K. 331, I (theme) | parallel period: half cadence, then perfect authentic cadence | Hutchinson §13.3 | high |
| Mozart, K. 331, I | cadential six-four before V | Hutchinson §16.3 | high |
| Mozart, Piano Sonata K. 545, I | Alberti bass | Hutchinson §14.3.2; Wikipedia "Alberti bass" (cites Goldman 1965) | high |
| Beethoven, "Moonlight" Sonata, I | Neapolitan chord in the opening bars | Hutchinson §20.2; Wikipedia "Neapolitan chord" (cites Mellers 1983) | high (already a mention on the site) |
| Schubert, "Der Wegweiser" | French augmented sixth going to V | Hutchinson §21.5 | high, but 1820s (open question 3) |

Not to use: K. 545 as the model of sonata form (its recapitulation starts in the subdominant). No Mozart or Haydn augmented-sixth example was found.

### 2.3 Jazz (drafted)

**Signature in Musifold's terms**

- Chord: four voices. The 3rd and 7th (guide tones) carry the chord, and the root stays in the bass.
- Motion: **Fifth motion**, one schema: ii–V–I, used almost to the exclusion of other progressions (Tymoczko §10.1).
- Line: the guide tones step down while the bass leaps.
- Substitution by **Symmetry**: a 7th chord is close to its tritone transposition, so ♭II7 stands in for V7 (Tymoczko §10.3 and §3.10). The backdoor is the other side entrance.
- Scale: scales follow the chords. Modal tunes stay on one mode. Fourth-built voicings (Tymoczko §10.2).
- Form: a few progressions repeated: the blues, rhythm changes, the turnaround.

**Reuses** (all on the draft page): `progression` presets with shells; `songs` for the moves `guide`, `tritone`, `chain`; Tonnetz walk; `mode-window`; links to Shells and guide tones, ii–V–I, Secondary dominants, Tritone substitution, Backdoor, Modal swaps, 12-bar blues, Fundamentals 3.2 and 4.1. The map already has a **Jazz** path.

**Would need**: (a) 9ths, 11ths, 13ths and altered dominants in the chord engine (today they can only be forced with `@` and are labelled generically); (b) a **chord-scale widget**: the scale over each chord of a ii–V–I (diatonic, Lydian dominant, altered); (c) a four-voice chord space, since the Tonnetz has no place for a dominant 7th (the draft page shows this limit); (d) a walking bass (parked in the guitar unit).

**Listening**

| Piece | What to hear | Source | Confidence |
|---|---|---|---|
| Kosma, "Autumn Leaves" | a circle of fifths made of ii–V units, in G minor | on the site; Wikipedia (cites Kostka, Payne & Almén, unread) | high that it is a ii–V–I tune (Hutchinson §31.8); the circle-of-ii–V-units claim is medium (rule), not on jazz.qmd |
| Miles Davis, "So What" | 16 bars D Dorian, 8 E♭ Dorian, 8 D Dorian; the fourth-built chord | Tymoczko §10.2 (read) for the chord; form from Wikipedia (cites Khan, unread) | high for the chord; form medium (rule); form and D/E♭ Dorian **removed from jazz.qmd** 2026-12-08 |
| "Tune Up" | ii–V–I in D, then C, then B♭ | Wikipedia "Tune Up" (cites Hellmer & Lawn, unread) | medium (rule); Hutchinson §31.8 names it as a ii–V–I tune. Name no composer. Key sequence **removed from jazz.qmd** (the page says only "three keys") |
| Gershwin, "I Got Rhythm"; Rollins, "Oleo" | A section on I–vi–ii–V; contrafacts | Tymoczko §10.1 (read): Oleo, Anthropology, Rhythm-a-ning use the changes; I–vi–ii–V from Wikipedia (Ellis, Spitzer, unread) | high for the contrafacts; the A-section chords medium (rule); **removed from jazz.qmd** (the turnaround is cited to Hutchinson §31.8 instead) |
| Coltrane, "Giant Steps" | keys B, G and E♭, a major third apart | Wikipedia "Giant Steps" (cites Whaley 2004, unread) | medium (rule); no chord chart is sourced; **removed from jazz.qmd** (leaves-out names only keys a major third apart) |

Also on the site with playback: April in Paris, The Girl from Ipanema (medium), My Funny Valentine, Sweet Georgia Brown.

### 2.4 Blues

**Signature in Musifold's terms**

- Chord: I, IV and V (Open Music Theory, Hutchinson §12.4). Musifold's 12-bar lesson plays all three as **dominant 7th chords**; no source read says so, and none says the tonic's 7th does not resolve, so the blues page states neither as a fact of the genre.
- Motion: mostly **Parallel slides**: one 7th shape moved to three places. The V–IV–I in bars 9 to 11 runs against Fifth motion.
- Line: the melody has its own scale. Blue notes (♭3 and ♭5 in Hutchinson §31.9.1; the ♭7 is a chord tone of a dominant 7th) sound over major-type chords, a deliberate clash between melody and harmony (Tymoczko §10.6).
- Scale: the blues scale 1 ♭3 4 ♭5 5 ♭7. A possible link to Fundamentals 1 (blue notes and the harmonic series), but no source was checked: an idea, not a claim.
- Form: **twelve bars**. Variants: quick change (IV in bar 2), minor blues, eight-bar blues, bebop blues (ii–V in bars 9 and 10).

**Done on the draft [`blues.qmd`](blues.qmd)**: the `form-grid` widget (`genres.js`, one preset: the standard 12-bar, in four keys, triads or sevenths) and a small `blues-scale` widget (the six notes in a key, chord tones and blue notes marked, playable over the I7 chord). Still needed: scale boxes on the fretboard, bends, a shuffle, and the variant presets once a source is read.

**Reuses**: the 12-bar blues lesson and its looping `progression`; the Dominant chain (I → I7 → IV); Key map (the I–IV–V "L"); `songs` for `blues`; the `challenge` shell for a later "which bar are we in?" round.

**Would need**: (a) a **12-bar form grid**: twelve boxes that light up as the loop plays, with the variants as presets; (b) **scale boxes on the fretboard**: minor pentatonic and blues scale over the current chord, blue notes marked; (c) a bend or slide between ♭3 and 3 over a drone; (d) a shuffle rhythm (the synth has no rhythm today).

**Listening**

| Piece | What to hear | Source | Confidence |
|---|---|---|---|
| Chuck Berry, "Johnny B. Goode" | the whole form: I I I I / IV IV I I / V IV I I (Table 12.4.1) | Hutchinson §12.4 (read) | high (form only; on the site with playback) |
| Elvis Presley, "Hound Dog" | Presley's version is a straight 12-bar blues | Open Music Theory (read); Hutchinson §12.4 | high; on the site as a plain I–IV–V entry in `SONGS` (shown in A; no sevenths or key in the source). Big Mama Thornton's recording has some 13-bar choruses (Wikipedia only: medium) |
| Elvis Presley, "Don't Be Cruel" | 12 bars; last phrase II–V–I instead of V–IV–I | Open Music Theory (read) | high; text mention only: bars 9–12 are not stated, so no chord entry in `SONGS` |
| Beach Boys, "Surfin' USA" | 16-bar strophe; the first two phrases begin on V (V / I) | Open Music Theory (read) | high |
| Au Privave, Blue Monk, Collard Greens and Black-Eyed Peas | variants on the standard blues; no chords | Tymoczko §10.1 (read) | high (that they are blues variants) |
| Blues scale and blue notes | 1 ♭3 4 ♭5 5 ♭7; ♭3 and ♭5 are not chord tones; Cream, "Sunshine of Your Love" | Hutchinson §31.9.1; Tymoczko §10.6 (both read) | high |
| B.B. King, "The Thrill Is Gone" | slow 12-bar in B minor; no chart | Wikipedia (cites Hal Leonard 1995, unread) | medium (rule) |
| Bobby Bland, "Stormy Monday" | ninth chords; I7–ii7–iii7–♭iii7–ii7–V9 in bars 7 to 10 (Bland's version, not T-Bone Walker's) | Wikipedia (cites Rubin 1998, unread) | medium (rule) |
| "Key to the Highway" | an eight-bar blues in the Gillum/Broonzy recording; Segar's original is a mid-tempo 12-bar | Wikipedia (cites Hal Leonard 1995, unread) | medium (rule) |
| Parker, "Billie's Bounce", "Now's the Time" | bebop blues: ii–V in bars 9 and 10 | Wikipedia "Twelve-bar blues" (cites Spitzer 2001, unread) | medium (rule); not on jazz.qmd |
| Quick change, minor blues, eight-bar blues, Coltrane "Mr. P.C." | IV in bar 2; minor-key chart; eight bars | Wikipedia (McCumber 2006, Spitzer 2001, unread) | medium: not on the page. A book PDF (Spitzer pp. 62–63, McCumber p. 25, Rubin pp. 12–14) would lift them |

Not to use: Robert Johnson's "Cross Road Blues" as a 12-bar example (its verses run fourteen to fifteen bars, per Headlam 1997 via Wikipedia); "Sweet Home Chicago" (no source found).

## 3. Structure and order

**One page and one deck per genre**, like the guitar cluster pages: `docs/tutorials/genres/<genre>.qmd` with `<genre>-slides.html`. A hub (`genres/index.qmd`: the five-line profile table for all four, plus the cross-genre lens) is worth building only when a second page exists.

Every page has the same sections, so a reader can compare:

1. **Overview** and **The signature** (the profile as a table, each row linked to the lesson that teaches it).
2. **The lens** (section 4): one familiar progression taken through the genre's habits.
3. **The habits**: one short section per habit: the idea, an existing widget, *Heard in*, *Try*.
4. **Forms and scales**.
5. **What this page leaves out**, and **Sources**.

**Order**: jazz (drafted), then blues, then classical, then baroque. This is the order of least new code. Jazz needed none. Blues needs one widget (the form grid) and leads back into jazz through the bebop blues. Classical needs inversions and the phrase timeline. Baroque needs the bass-line player and a non-guitar view. The hub can still list them in historical order.

**Why jazz first**: the move map already has a Jazz path of twelve moves, each with a lesson. Five jazz tunes are already encoded with playback. The private source (Tymoczko ch. 10) is a chapter on jazz. The page could be built from existing widgets with no new code.

## 4. The genre lens

Two forms of one idea.

**Inside a genre: "one loop, N stages"** (on the jazz page as *Jazz it up*). Take the plainest progression and apply the genre's habits one at a time, as presets of one `progression` widget: I–vi–ii–V as triads, then 7ths, then dominants, then tritone substitutes. Each stage links to the lesson for that move. It works today with no new code.

**Across genres: "one cadence, four accents"** (for the hub). The same skeleton, predominant → dominant → tonic in C, voiced by each genre:

| Genre | Voicing | What changes |
|---|---|---|
| Baroque | Dm/F – G (4–3 suspension) – C | the bass leads, and one voice is held and resolved |
| Classical | F – C/G – G7 – C | the cadential six-four delays the dominant |
| Jazz | Dm7 – D♭7 – Cmaj7 (shells) | four voices, and the dominant is substituted |
| Blues | F7 – G7 – C7 (or G7 – F7 – C7) | every chord is a dominant 7th, and the tonic's 7th stays |

As `progression` presets this is possible now (slash chords with `@` voicings). But half of what makes a genre is **texture and rhythm** (Alberti bass, walking bass, shuffle, continuo), and the synth only strums block chords. A real lens is a new widget, `genre-lens` in `docs/assets/widgets/genres.js`: one progression, a genre selector, and a texture per genre. That is the first new code this unit would write.

A third, cheaper form: **a path on the move map per genre**. "Jazz" and "Classical & film" exist. "Blues" and "Baroque" paths would be a small change in `move-graph.js` (guitar unit).

## 5. Open questions for the user

1. **Structure**: one page and deck per genre, hub later. Agreed, or a hub first?
2. **Order**: blues next (least new code), or classical/baroque first?
3. **"Classical"**: the Classical era only (Haydn, Mozart, early Beethoven), or common practice including Schubert and Chopin? The geometric view is strongest on the Romantic side (third relations).
4. **Instrument**: genre pages are guitar-first like the jazz draft. For baroque and classical, is a keyboard or staff view wanted, or do they stay on the fretboard?
5. **New code**: may the chord engine (guitar unit) gain 9ths, 13ths and inversions, or should genre needs stay in a separate `genres.js`?
6. **Rhythm and texture**: in scope (swing, shuffle, Alberti, walking bass), or does Musifold stay harmony-only?
7. **Sources**: more of Tymoczko (ch. 6–7 functional harmony, ch. 8 chromaticism)? A blues source and a baroque/classical one (e.g. Gjerdingen on schemata)? Is Wikipedia-with-citation good enough for the site, or must the cited book be read first?
8. **Songs**: genre examples as text mentions, or encoded with playback in `SONGS` (guitar unit's file, perhaps with a `genre` tag)?
9. **Publishing**: when the jazz page drops `draft: true`, does "Genres" get a navbar entry and a home card, or sit under Guitar Harmony?
10. **Jazz page**: the fourth-chord section uses forced voicings labelled "Em7 +4th". Good enough, or wait for real m11 chords?

## 6. Sources

- Dmitri Tymoczko, *A Geometry of Music* (Oxford University Press, 2011), ch. 1, 3 and 10. Private text in `papers/`; paraphrased here, never quoted at length.
- Robert Hutchinson, *Music Theory for the 21st-Century Classroom*, https://musictheory.pugetsound.edu/mt21c/ : §9.1 `CircleOfFifths.html`, §10.9 `Suspension.html`, §12.4 `TwelveBarBlues.html`, §13.3 `PeriodForm.html`, §14.3.2 `ArpeggiatedAccompaniments.html`, §16.1 `FiguredBassHistoricalContext.html`, §16.3 `TheCadentialSixFourChord.html`, §20.2 `ExamplesOfTheNeapolitanChord.html`, §21.5 `ExamplesWithAugmentedSixthChords.html`, §25.1 `SonataIntroduction.html`, §31.8 `StandardChordProgressions.html`, §31.9 `JazzScales.html`.
- Open Music Theory (older edition), https://openmusictheory.github.io/ : `popRockHarmony-lament.html`, `popRockHarmony-blues.html`, `bassoContinuo-history.html`. The Pressbooks edition refused automated requests.
- Wikipedia articles, read for the design only. Under the source rule none of their claims is on a page unless the cited book was read (jazz.qmd was cleaned on 2026-12-08). Articles: Lament bass, Alberti bass, Neapolitan chord, Twelve-bar blues, Eight-bar blues, The Thrill Is Gone, Call It Stormy Monday, Key to the Highway, So What, So What chord, Tune Up, Rhythm changes, Turnaround (music), Giant Steps, Autumn Leaves.

All web sources were read on 2026-12-08 through a fetch tool that summarises pages. Page numbers of the books Wikipedia cites are as Wikipedia gives them; the books themselves were not opened.
