// ZK010 — heading-outline
// Flags heading structures that break the right-hand table of contents
// (jekyll-toc, h_min 1 .. h_max 6):
//
//   1. setext heading     a line followed by === or ---
//      The site writes headings as ATX (#). A setext heading is easy to create by
//      accident: a one-line paragraph followed by a --- rule becomes an H2.
//   2. level skip         # Section followed directly by ### Sub
//      The TOC nests ### under a missing ## and indents it wrongly.
//
// Several H1 headings on one page are NOT flagged: most pages imported from the
// old wiki use # for their top-level sections, and the TOC shows them as
// siblings correctly. The page title is rendered by the layout, so the first
// body heading may be # or ##; anything deeper is a skip.
// See https://github.com/zkoss/zkdoc/issues/14.

const ATX = /^(#{1,6})[ \t]+\S/;
const SETEXT_UNDERLINE = /^ {0,3}(=+|-+)[ \t]*$/;
// A setext heading's text is a single plain paragraph line, not a list item,
// table row, quote, HTML, kramdown attribute list, Liquid tag or heading.
const NOT_PARAGRAPH = /^(\s{4}|\s*([-*+>|<{#]|\d+[.)]\s)|\s*$)/;

function frontMatterEnd(lines) {
    if (lines[0] !== undefined && lines[0].trim() === '---') {
        for (let i = 1; i < lines.length; i++) {
            if (/^(---|\.\.\.)\s*$/.test(lines[i])) return i + 1;
        }
    }
    return 0;
}

// Yields { index, level, setext } for every heading kramdown would render,
// skipping front matter, fenced code, {% highlight %} blocks and <pre> blocks.
function headings(lines) {
    const found = [];
    let fence = null;
    let inHighlight = false;
    let inPre = false;
    for (let i = frontMatterEnd(lines); i < lines.length; i++) {
        const line = lines[i];
        const fenceMatch = line.trimStart().match(/^(```|~~~)/);
        if (fence) {
            if (fenceMatch && fenceMatch[1] === fence) fence = null;
            continue;
        }
        if (fenceMatch) { fence = fenceMatch[1]; continue; }
        if (/\{%-?\s*highlight\b/.test(line)) inHighlight = true;
        if (inHighlight) {
            if (/\{%-?\s*endhighlight\b/.test(line)) inHighlight = false;
            continue;
        }
        if (/<pre\b/i.test(line)) inPre = true;
        if (inPre) {
            if (/<\/pre>/i.test(line)) inPre = false;
            continue;
        }

        const atx = line.match(ATX);
        if (atx) { found.push({ index: i, level: atx[1].length, setext: false }); continue; }

        const under = line.match(SETEXT_UNDERLINE);
        const text = lines[i - 1];
        const beforeText = lines[i - 2];
        if (under && under[1].length >= 2 && i - 1 >= frontMatterEnd(lines)
            && text !== undefined && !NOT_PARAGRAPH.test(text)
            && (beforeText === undefined || beforeText.trim() === '' || i - 2 < frontMatterEnd(lines))) {
            found.push({ index: i - 1, level: under[1][0] === '=' ? 1 : 2, setext: true });
        }
    }
    return found;
}

function check(lines) {
    const issues = [];
    let previous = 1;
    for (const h of headings(lines)) {
        if (h.setext) {
            issues.push({
                lineNumber: h.index + 1,
                message: `ZK010 heading-outline: setext H${h.level}; write it as "${'#'.repeat(h.level)} ..."`,
            });
        }
        if (h.level > previous + 1) {
            issues.push({
                lineNumber: h.index + 1,
                message: `ZK010 heading-outline: level skip H${previous} -> H${h.level}`,
            });
        }
        previous = h.level;
    }
    return issues;
}

module.exports = { check, headings };
