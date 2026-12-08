---
title: "musifold-site · installable offline app"
date: 2026-12-08
timestamp: 20261208-180000
series: "site"
status: open
git_commit: "a24032a"
refs: ["handoffs/handoff-20261124-113603-site-node24.md"]
---

**How to resume (one paste):** the kickoff prompt at the end.

## What shipped
- `a24032a` (committed, not pushed): the site is an installable PWA with offline use.
  - `docs/manifest.webmanifest`: name/short_name "Musifold", `start_url`/`scope` "./", standalone, theme `#2f6fdf`, background white; icons 192, 512 and a 512 maskable in `docs/assets/icons/` (made with `rsvg-convert` from `favicon.svg`; the maskable one from `icon-maskable.svg`, full-bleed, glyph in the safe zone).
  - `docs/sw.js` (template) + `docs/scripts/build-pwa.ts` (Quarto `post-render`, runs on Deno bundled with Quarto): writes `_site/sw.js` with the precache list (every file in `_site` except sw.js, robots, sitemap: 123 files incl. drafts and practice pages, plus MathJax/polyfill CDN scripts found in the HTML). The cache name `musifold-<hash>` comes from a hash of all file paths and contents (deterministic: same site, same hash). Activate deletes older `musifold-*` caches. Same-origin is cache-first (`ignoreSearch`), with network fallback and a runtime put. CDN files (jsdelivr, cdnjs) live in a separate `musifold-cdn` cache that survives deploys, so MathJax works offline (its fonts only after a page with math was seen online).
  - On localhost the worker is network-first (so `quarto preview` edits show), with cache fallback when offline. To test cache-first locally, serve on `127.0.0.2`.
  - `docs/_quarto.yml`: `resources` adds the manifest and sw.js; `post-render`; `format.html` and `format.revealjs` `include-in-header` add `theme-color`, the manifest link and the worker registration. The site root is found from the `site_libs/` path (revealjs pages have no `quarto:offset` meta).
- **Annex trap, solved by a `.gitattributes` rule**: `docs/assets/icons/*.png annex.largefiles=nothing`, so the PNGs are plain git blobs (verified: mode 100644, not an annex symlink) and a plain `actions/checkout` has them. Why not the alternatives: building PNGs in CI needs librsvg/ImageMagick on the runner (not guaranteed) and makes the manifest depend on a tool; an annex fetch step adds datalad/git-annex to CI for ~33 KB. Icons change rarely; regenerate with the `rsvg-convert` commands in the commit/handoff when `favicon.svg` changes.
- Checked (Playwright, local server under `/Musifold/` like Pages): manifest loads and its three icons return 200 image/png; the worker activates at scope `/Musifold/`; the cache holds 123 files; with the server killed, a deck, pages and fetches of index, practice, jazz deck all load, MathJax is present, no console errors (only Reveal's own `apple-mobile-web-app-capable` deprecation warning). `quarto render docs` exits 0 with no warnings.

## Uncommitted / in flight
- None of mine. Other sessions' files (genres) untouched. `.playwright-mcp/` deleted, local server stopped.

## Parked or broken
- Only the live deploy proves:
  1. HTTPS install prompt (Chrome "Install" / Add to Home screen) on the real URL, and that Chrome's manifest check accepts it there.
  2. The Tab S7 (Samsung Internet / Chrome): installs, launches standalone, maskable icon looks right in its mask, pages and audio work offline in airplane mode.
  3. GitHub Pages headers: `sw.js` is served with `max-age=600`, so a new deploy reaches installed apps within about 10 minutes plus one reload (no action needed).
  4. First install downloads about 7.6 MB; check on mobile data if it matters.
- Offline math on a page only works after that page's MathJax fonts were loaded once online. Fix if wanted: make MathJax local (`html-math-method`), not done.
- Updates: a new worker takes over at once (skipWaiting), so an open tab may mix old page and new assets until reload. No "new version" prompt exists.
- Not done: apple-touch-icon, screenshots in the manifest (richer install UI).
- Drafts (genres, practice) are precached too, since the task asked for practice pages; they stay unlinked.

## CLAUDE.md items → meta
- Structure and publishing: add the PWA (manifest, `sw.js` template, `scripts/build-pwa.ts` post-render, registration in `_quarto.yml`, localhost network-first, precache = everything in `_site`).
- DataLad / git-annex: add the exception `docs/assets/icons/*.png annex.largefiles=nothing`, and the rule that any new binary that the site needs at deploy time must either get such a rule or an annex fetch in the workflow.
- Commands: a partial `quarto render <file>` also runs the post-render script (it rescans `_site`).

## Next steps
1. Push decision (user); then verify the live points above.
2. Optional: local MathJax, update prompt, apple-touch-icon.

## Kickoff prompt
```text
Title this session `musifold-site · verify PWA live`. Read handoffs/handoff-20261208-180000-site-installable-offline-app.md, then CLAUDE.md. Unit: site. After the user's push, open https://arashshahidi1997.github.io/Musifold/ and check the manifest, the service worker, the install prompt and offline loading; report which of the live-only points passed.
```
