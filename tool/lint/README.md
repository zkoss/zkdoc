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
| anchor-case | ZK004 | Internal link fragment that kramdown's auto_ids never generates (MediaWiki leftovers like `#Model-Driven_Rendering`) |
| small-talk-external-blank | ZK005 | `_posts/` link to another site without `{:target="_blank"}` (the only rule run on `_posts/`) |
| supported-events | ZK006 | Component page without a `Supported Events` heading |
| front-matter-title | ZK007 | Page without front matter, with invalid YAML, or without `title` (`_includes/` skipped) |
| zkmax-ee-badge | ZK008 | Page of a zkmax (EE-only) component without `{% include edition-availability.html edition="ee" %}` |
| javadoc-link-format | ZK009 | Malformed `zkoss.org/javadoc` URL: a space, a backtick, an escaped `\_`, or a missing `.html` |
| heading-outline | ZK010 | Setext heading (`===`/`---` underline), or a heading that skips a level (`#` then `###`); both break the right-hand TOC. Several `#` headings per page are allowed |

ZK006 and ZK008 decide which pages are component pages from the committed
`tool/component-facts/component-facts.json` (page `zk_component_ref/<name>.md` at the book root;
`tablet_devices/` variants are not matched), so they need no ZK source checkout.

ZK001 and ZK003–ZK010 are report-only. ZK002 supports `--fix` (whitespace only, never touches content).
Remediate ZK003 with `npm run fix-alt-text` (dry-run) / `npm run fix-alt-text-apply`.

ZK004 prints a `likely "#..."` suggestion, but it is derived from the fragment text rather
than from the heading it should point at, so verify before applying — grep the id in `_site/`.
It also has a blind spot by design: a fragment that is already lowercase-with-underscores has
a legal shape even when it is wrong (`#start_from_example_project` vs the real
`#start-from-example-project`). Catching those needs a build, i.e. Tier 2.

### Why ZK009 exists

Each defect it catches **fails silently**: the page still returns 200, so the link looks
fine and only the jump to the member is lost. That is how roughly 350 of them accumulated
unnoticed before being repaired in `9a7ab30` and `bcfbdd7`. The commonest form is a space
after a comma in a signature anchor — javadoc spells the id `m(java.lang.String,boolean)`
with no space, and the browser encodes the space as `%20`, so the fragment never matches.

ZK009 is deliberately **offline**. Whether an anchor actually *exists* can only be settled
against the live page, and a 200 on the page proves nothing about the fragment — so that
check belongs in a separate periodic job, not in `lint-docs`.

Its current findings are not new rot: all of them sit on links whose target page is itself
dead, inventoried in [issue #188](https://github.com/zkoss/zkdoc/issues/188). Fixing an
anchor on a 404 page is pointless, so those were left in place; ZK009 makes that backlog
machine-checkable. Expect the count to drop to 0 as #188 is worked through.

## Tier 2 — Rendered validation (`lint-rendered.js`)

Thorough, post-build check. Walks `_site/**/*.html` with cheerio and checks:
- Column count consistency across table rows
- Stray `<div>`/`<p>` directly inside `<tr>` (block Liquid leaked in)

Maps HTML issues back to source `.md` via permalink front matter.

## Running every check: `npm run verify`

`tool/verify/verify.js` runs lint-docs, a production `jekyll build`, `links/check-site-links.js`,
lint-rendered and validate-llms, and fails only on issues not recorded in `tool/verify/baseline.json`.
Issues are keyed by file + rule + message, not line number. After fixing old issues, run
`npm run verify-baseline` so they cannot come back unnoticed. CI runs the same command
(`.github/workflows/verify-docs.yml`).

## Adding a rule

1. Create `rules/my-rule.js` exporting `check(lines, ...extras)` → `[{lineNumber, message, rule}]`.
2. Import and call it in `lint-docs.js`.
