# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This is a Jekyll-based documentation website for ZK framework, hosted on GitHub Pages. It contains comprehensive documentation across multiple "books" covering different aspects of ZK development.

## Architecture

### Jekyll Configuration
- Uses **Minimal Mistakes** theme (local development version)
- Configured for GitHub Pages deployment
- Custom skin: "zk" theme
- Google Analytics and Search enabled
- Multi-level navigation support (3 levels deep)

### Content Structure
The documentation is organized into themed "books", each in its own directory:
- `get_started/` - Beginner guides and quick start
- `zk_essentials/` - Core concepts and fundamentals
- `zk_dev_ref/` - Developer's reference and advanced topics
- `zk_mvvm_ref/` - MVVM pattern implementation
- `zk_component_ref/` - Complete component reference
- `zuml_ref/` - ZUML markup language reference
- `zk_installation_guide/` - Setup and installation
- `zk_config_ref/` - Configuration reference
- Plus additional specialized guides (Charts, Calendar, Spring, etc.)
- `small_talk/` - a collection of technical articles by ZK developers and contributors. It's a technical resource for the ZK community, covering topics like new releases, specific features, and experimental add-ons.


### Navigation System
- Main navigation defined in `_data/navigation.yml`
- Each book has its own navigation section
- Supports 3-level hierarchy with `nav_list` include
- URLs use permalinks to match sidebar highlighting

## Development Commands

### Local Development
```bash
# Install dependencies (one-time setup)
bundle install

# Start local development server
./preview.sh
# or manually:
bundle exec jekyll serve --incremental --config _config.yml
```

### Content Tools
The `tool/` directory contains Node.js utilities for content management:

```bash
# Install tool dependencies
cd tool && npm install

# Validate all links in documentation
npm run validate-links

# Save link validation results
npm run validate-links-save

# Validate links by individual books
npm run validate-by-books

# Convert navigation URLs to lowercase
npm run lowercase-nav-urls

# Extract ZK components from XSD (generate component checklist)
npm run extract-components

# Extract components as JSON format
npm run extract-components-json

# Extract components with verbose output
npm run extract-components-verbose

# Extract and verify against documentation (slower)
npm run extract-components-scan

# Lint all docs for Markdown/Liquid issues (source-level, fast)
npm run lint-docs

# Auto-fix safe whitespace issues (blank-line normalization only)
npm run lint-docs-fix

# Validate rendered HTML tables after jekyll build (thorough, requires _site/)
npm run lint-rendered
```
All tool scripts should have header comments to explain their purpose and usage.

#### Linting Tool (`tool/lint/`)
Two-tier Liquid-aware Markdown linter. All linter code lives under `tool/lint/`:
- `lint-docs.js` — Tier 1: fast source-level lint with two custom rules
  - ZK001 `liquid-in-table-cell`: detects `{% include X %}` inside table cells where X emits block HTML
  - ZK002 `blank-line-issues`: blank lines in tables, missing blanks around fences, 2+ consecutive blanks
- `lint-rendered.js` — Tier 2: post-build HTML checker using cheerio; maps issues back to source `.md`
- `rules/` — shared modules: `docs-dirs.js`, `liquid-mask.js`, `include-classifier.js`, `liquid-in-table-cell.js`, `blank-line-issues.js`

#### Component Extraction Tool
The `extract-zul-components.js` script extracts all usable ZK components from the official ZUL XSD schema:
- Downloads and parses `zul.xsd` from zkoss.org
- Uses built-in lists to categorize components (fast by default)
- Optional: Cross-references with `zk_component_ref/` documentation using `--scan-docs`
- Categorizes into: UI components, non-UI elements, deprecated, and internal/abstract
- Generates sorted alphabetical list in Markdown or JSON format
- Performance: Fast by default (skips doc scanning), use `--scan-docs` only when documentation changes

### Available Shell Scripts
- `preview.sh` - Start Jekyll development server
- `fix_links.sh` - Fix broken links across documentation
- `tool/create_folders.sh` - Create folder structure
- `tool/move_pages.sh` - Move pages between directories
- `tool/normalize_filename.sh` - Normalize file naming
- `tool/rename_readme.sh` - Rename README files

## Content Guidelines

### Page Structure
- Each page requires Jekyll front matter with `layout: single`
- Use `toc: true` for table of contents
- Navigation sidebar set via `defaults` in `_config.yml`
- Permalinks should match navigation URLs for proper highlighting

### Image Handling
- Books with 1 level: use relative paths for images
- Books with multiple levels: use absolute paths for images
- Image path replacement pattern: `![](images/$1)`

### Link Conventions
- Internal links should use permalinks
- External links to JavaDoc/JavaScript docs maintained in navigation
- Legacy API links preserved for backward compatibility

### Content Editing Notes
- Remove "Version History" sections from imported content
- Replace `versionsince` with `supported-since.html version=`
- Use absolute paths for multi-level book images
- Check page links using validation tools

## Deployment

- Hosted on GitHub Pages
- Automatic deployment on push to master branch
- Uses `github-pages` gem for consistent environment
- Custom 404 page available at `/404.html`

## Theme Customization

The site uses a customized version of Minimal Mistakes:
- Local theme path: Uses local development version
- Custom skin: "zk"
- Logo: `/assets/images/ZK-logo.svg`
- Search: Google Custom Search Engine integration
- Analytics: Google Analytics configured
- theme files are at /Users/hawk/Documents/workspace/KEIKAI-SPACE/minimal-mistakes
- all css files are in theme project

### CSS Best Practices

**PRIORITY: Always use `em` units instead of `px`** for:
- Font sizes
- Spacing (margin, padding)
- Element dimensions that should scale with text
- Border widths (except 1px hairlines)
- Box shadows (blur, spread values)

**Use standard Minimal Mistakes breakpoints** (defined in `_sass/minimal-mistakes/_variables.scss`):
- `$small`: 600px
- `$medium`: 768px
- `$medium-wide`: 900px
- `$large`: 1024px
- `$x-large`: 1280px

**Benefits of `em` units:**
- Scales with user font size preferences (accessibility)
- Maintains proportions across different contexts
- More maintainable and flexible
- Better responsive design

## ZK Source Knowledge Graph (Graphify)

The ZK framework source is indexed as Graphify knowledge graphs, **one per repo**.
Use these two — they are rebuilt from the working trees and are the current ones:

    ZK_GRAPH=/Users/hawk/Documents/workspace/ZK10/zk/graphify-out/graph.json      # CE
    CML_GRAPH=/Users/hawk/Documents/workspace/ZK10/zkcml/graphify-out/graph.json  # EE/PE

When answering questions about ZK framework internals — components, widgets,
MVVM binding, event handling, server/client architecture — even when working in
a DIFFERENT repository, query the graph FIRST instead of guessing or asking
where files are. Pick the graph by edition; query both if unsure:

- `graphify query    "<question>" --graph $ZK_GRAPH [--budget N]`
- `graphify explain  "<symbol>"   --graph $ZK_GRAPH`
- `graphify path     "<A>" "<B>"  --graph $ZK_GRAPH`
- `graphify affected "<X>"        --graph $ZK_GRAPH --depth 2`  ← reverse: "what READS this?"

A query costs ~2.5s and is capped at ~2000 tokens (`--budget`), versus millions of
tokens sweeping these trees by hand. Refresh a graph with `graphify update <repo root>`
(AST-only, ~1 min, no API cost).

`~/.graphify/global-graph.json` is a **merged** copy of the two, and is only
regenerated on demand (`graphify merge-graphs`) — so it is usually stale. Do not
query it for internals. It is still the graph that `tool/component-facts/*` resolves
against and that `component-facts.json` records in `provenance.graphify`, so do not
delete it either; regenerate it if those tools need to run.

Resolving file paths: results use MODULE-relative paths (e.g. `zul/src/...`,
`zkbind/src/...`, `stateless/src/...`) with no repo prefix. To open the actual
file, resolve against the root of the repo whose graph you queried:
  /Users/hawk/Documents/workspace/ZK10/zk/<path>
  /Users/hawk/Documents/workspace/ZK10/zkcml/<path>

The graph is AST-only (structural) — **it locates, it does not cite.** Use it to find
and relate code, then open the real source file with `sed -n` and quote that. Never
copy a `loc=Lnnnn` from graph output into an answer or a doc without opening it.

Three traps:
- **`GRAPH_REPORT.md`'s "Built from commit" is meaningless** — it records the git HEAD
  of whatever directory `graphify` ran in, not the repo analyzed. Judge freshness by
  the mtime of `graph.json` against the newest source file.
- **A node with an empty `source_file` is not in the repo** — the extractor materializes
  external type references (`org.w3c.dom` and friends) as nodes. Cite the referring file.
- `graphify explain "<label>"` collides on bare labels (ZK reuses simple class names
  across modules/editions). Disambiguate by `source_file` with `jq`, or include the
  module path in the query.