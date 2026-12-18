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

# Run every doc check (file name case, lint, production build, links, rendered tables, llms.txt);
# fails only on issues not recorded in tool/verify/baseline.json
npm run verify
npm run verify -- --no-build        # reuse ../_site; only right after a full `jekyll build --config _config.yml`
                                    # (preview.sh output is incremental + dev config and can be stale)
npm run verify-baseline             # record current issues as known (after fixing old ones)

# Check internal links, images, anchors and navigation.yml URLs in a built site
npm run check-site-links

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

# Validate built llms.txt files (format + link targets; requires _site/); add -live to also fetch every link
npm run validate-llms
npm run validate-llms-live
```
All tool scripts should have header comments to explain their purpose and usage.

#### Linting Tool (`tool/lint/`)
Two-tier Liquid-aware Markdown linter. All linter code lives under `tool/lint/`:
- `lint-docs.js` — Tier 1: fast source-level lint with custom rules ZK001–ZK010
  - ZK001 `liquid-in-table-cell`: detects `{% include X %}` inside table cells where X emits block HTML
  - ZK002 `blank-line-issues`: blank lines in tables, missing blanks around fences, 2+ consecutive blanks
  - ZK003–ZK009: missing alt text, impossible anchors, Small Talk external links without `{:target="_blank"}`, component pages without Supported Events, pages without front matter `title`, zkmax components without the EE badge, malformed javadoc URLs (full table in `tool/lint/README.md`)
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
- Logo: `/assets/images/zk-logo-zk11.png` (served by the theme)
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

**Exception: the masthead (site header) uses fixed `px`.** It follows the company-wide "ZK site header standard" (66px bar, 34px logo, 36px controls), which must look the same on every ZK site at every width, while this site's root font size changes per breakpoint. Only its side padding uses `1rem`, to stay aligned with `#main`. The values live in the `$zkh-*` variables in the theme's `_variables.scss`.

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

## 工作守則

- **文件撰寫一律走 `zk-technical-writer` skill**：只要有人（使用者或其他 Claude session）請本 session 撰寫或修改文件內容，先呼叫 `zk-technical-writer` skill，再依其流程動筆，不要直接手改 `.md`。
- **每個元件頁都要有 Supported Events 區塊**：`zk_component_ref/` 的元件頁一律要有這一節（放在 Supported Children 之前、標題層級與同頁兄弟章節一致）。元件沒有自己的事件時，寫 `- Inherited Supported Events: [Parent](.../parent#supported-events)` 連到 parent class 的同一節；根類別（AbstractComponent）寫 `None`。連結指向缺這一節的頁面時，補區塊，不要拿掉 anchor。
- **Supported Children 只列子元件**：這一節只列出可接受的子元件（或 `*ALL`／`None`），不要寫描述元件本身的句子（如「X accepts only Y」），也不要寫子元件自己的規則；那些內容放到該子元件的章節或頁面。
- **Small Talk 的外部連結開新分頁**：`_posts/` 內文連到站外（非 `docs.zkoss.org`）的連結一律加 `{:target="_blank"}`，避免訪客離開本站；`redirect_to` 指向站外的文章，由 `_includes/archive-single.html` 在列表上直接以新分頁開啟。
- **整頁新功能只標一個 since**：整頁介紹某版本新增的功能時，只在頁首放一個 `supported-since.html`；頁內段落不要再重複同一版本的標籤。比整頁更晚才加入的段落才另外標。一頁內有多個段落各自描述不同版本才支援的功能時，各標各的 since 是正常的，不要做成「每頁只能有一個 since」的機械檢查。Why: 使用者 2026-12-09 指出這類頁面常見，該檢查會誤報。
- **Version Upgrade Guide 只列不相容變更**：`zk_dev_ref/upgrade_tips/version_upgrade.md` 的 Breaking Changes 表比照 ZK repo release note，每點只寫「什麼壞了、要做什麼」。新功能或特殊用法（如局部 density）不在此重述，連到專屬頁面；不要寫使用者本來就不必做的事（例如自行載入圖示字型），也不要提已停止支援的主題。
- **上線直接推 master，不開 PR**：本 repo 的修改預設不開 PR。先在本機跑完 `cd tool && npm run verify`，等使用者看過預覽說可以，再把 commit 排成一條線（不留合併 commit）推上 `origin master`；push 前仍要先問使用者。Why: master 沒有分支保護，過去的 PR 也沒有 review，開 PR 不會多一道審查，只會多一個步驟；使用者 2026-12-18 定為預設做法。
