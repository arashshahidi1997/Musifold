---
title: "meta · app docs + tidy"
date: 2026-12-08
timestamp: 20261208-005521
series: "meta"
status: open
git_commit: "b6c075c"
refs: []
---

**How to resume (one paste):** the kickoff prompt at the end.

## What shipped
- `CLAUDE.md`: new "Practice / app prototype" bullet group (practice folder, draft rule kept, `Musifold.challenge` shell, how a type plugs in via `define`), and `app` added to the units list in Manager setup.
- `.claude/skills/musifold-manager/SKILL.md`: `app` added to the units line and table; the guitar row now says published (it still said draft). `.claude/manager.yml` already had the `app` unit.
- Handoffs: guitar `20261124-120000-guitar-widget-bugs` set to consumed (its three next steps are carried over in `20261206-210000-guitar-publish-split-slides`: listen through, split slides (done for three, "the others" carried), read lessons against Tymoczko ch. 3). The previous meta handoff `20261123-233500` consumed by this one (its step 1, the published-guide paragraph, was already done). Every series now has one open handoff: app, fundamentals, guitar, meta, site, manager. Nothing was dropped.
- `README.md` rewritten (it was only a title and two links): what the project is, published guides (Fundamentals, Guitar Harmony), build commands, pointer to CLAUDE.md.

## Uncommitted / in flight
- Nothing after the commit. No render run (no `docs/` edits); no server started.

## Parked or broken
- The site handoff's step "add the annex fetch step before `quarto render` when the first binary image lands" is still open and not covered by any newer handoff (it is the newest in its series, so left open).
- The app session's open step "listen through the intervals round" is still pending (needs the user's ears).

## Next steps
1. Take any "→ meta" items the guitar and app sessions hand over.
2. When the user decides to publish the practice pages: update the CLAUDE.md bullet (draft rule), the README line "not yet published", and the adapter table.

## Kickoff prompt
```text
Title this session `musifold-meta · <topic>`. Read handoffs/handoff-20261208-005521-meta-app-docs-tidy.md, then CLAUDE.md. Unit: meta (CLAUDE.md, README.md, PARKED.md, handoffs/, .claude). Do not edit docs/. Commit by path; never push.
```
