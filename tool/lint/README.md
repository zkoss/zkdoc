# tool/lint — Liquid-Aware Markdown Linter

Two-tier validation for the zkdoc Jekyll site (MediaWiki-converted pages).

## Quick start

```bash
cd tool
npm install
npm run lint-docs          # Tier 1: source-level report
npm run lint-docs-fix      # Tier 1: apply safe whitespace fixes
npm run lint-rendered      # Tier 2: rendered HTML check (needs jekyll build first)
```

## Tier 1 — Source lint (`lint-docs.js`)

Fast, runs on raw `.md` files. Custom rules understand Liquid syntax.

| Rule | ID | What it catches |
|------|----|-----------------|
| liquid-in-table-cell | ZK001 | `{% include X %}` inside a table cell where X emits block HTML |
| blank-line-issues | ZK002 | Blank lines inside tables, missing blanks around fences, 2+ consecutive blanks |
| missing-alt-text | ZK003 | Markdown image `![](path)` (or `![ ](path)`) with empty/whitespace alt text |
| javadoc-link-format | ZK004 | Malformed `zkoss.org/javadoc` URL: a space, a backtick, an escaped `\_`, or a missing `.html` |

ZK001, ZK003 and ZK004 are report-only. ZK002 supports `--fix` (whitespace only, never touches content).
Remediate ZK003 with `npm run fix-alt-text` (dry-run) / `npm run fix-alt-text-apply`.

### Why ZK004 exists

Each defect it catches **fails silently**: the page still returns 200, so the link looks
fine and only the jump to the member is lost. That is how roughly 350 of them accumulated
unnoticed before being repaired in `9a7ab30` and `bcfbdd7`. The commonest form is a space
after a comma in a signature anchor — javadoc spells the id `m(java.lang.String,boolean)`
with no space, and the browser encodes the space as `%20`, so the fragment never matches.

ZK004 is deliberately **offline**. Whether an anchor actually *exists* can only be settled
against the live page, and a 200 on the page proves nothing about the fragment — so that
check belongs in a separate periodic job, not in `lint-docs`.

Its current findings are not new rot: all of them sit on links whose target page is itself
dead, inventoried in [issue #188](https://github.com/zkoss/zkdoc/issues/188). Fixing an
anchor on a 404 page is pointless, so those were left in place; ZK004 makes that backlog
machine-checkable. Expect the count to drop to 0 as #188 is worked through.

## Tier 2 — Rendered validation (`lint-rendered.js`)

Thorough, post-build check. Walks `_site/**/*.html` with cheerio and checks:
- Column count consistency across table rows
- Stray `<div>`/`<p>` directly inside `<tr>` (block Liquid leaked in)

Maps HTML issues back to source `.md` via permalink front matter.

## Adding a rule

1. Create `rules/my-rule.js` exporting `check(lines, ...extras)` → `[{lineNumber, message, rule}]`.
2. Import and call it in `lint-docs.js`.
