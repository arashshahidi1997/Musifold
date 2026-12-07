# Musifold

Internalizing Walks on the Musical Manifold: a music-theory teaching project built with [Quarto](https://quarto.org). Each note is one `.qmd` file that renders as a page of the website and as a reveal.js slide deck, with interactive figures (SVG + Web Audio) in place of static diagrams.

- Site: https://arashshahidi1997.github.io/Musifold/
- Repository: https://github.com/arashshahidi1997/Musifold

## Published guides

- **Fundamentals**: sound, pitch and scales, and the Tonnetz.
- **Guitar Harmony**: a map of chord moves on the fretboard, with one lesson per cluster (space, hold and step, fifth motion, symmetry, parallel).

Ear-training practice pages are in progress and not yet published.

## Build

```bash
quarto preview docs    # live preview
quarto render docs     # full build into docs/_site/
```

Pushing to `master` deploys the site to GitHub Pages. See `CLAUDE.md` for the project layout, the widget library and how work is organized.
