// ZK004 — javadoc-link-format
// Flags malformed zkoss.org API-doc link destinations. Every check here fails
// *silently in a browser*: the page still returns 200, so the link looks fine
// and only the jump to the member is lost. That is how ~350 of these survived
// unnoticed across the docs (repaired in 9a7ab30 / bcfbdd7).
//
//   1. space in the URL      #smartUpdate(java.lang.String, boolean)
//      Javadoc spells the id without spaces — id="smartUpdate(java.lang.String,boolean)".
//      The browser encodes the space as %20, so the fragment never matches.
//   2. backtick in the URL   zk/`org/zkoss/zul/ext/Sortable`.html
//      Markdown code markers leaked into the destination during a wiki conversion.
//   3. escaped underscore    jsdoc/classes/\_global\_.zk.html
//      Markdown escaping leaked into the destination.
//   4. missing .html         zk/org/zkoss/zk/ui/Sessions#getCurrent-boolean-
//      A class page without the extension 404s outright.
//
// Report-only, and deliberately offline: whether an anchor *exists* can only be
// settled against the live page, so that belongs in a separate periodic check
// rather than here. See https://github.com/zkoss/zkdoc/issues/188.

const JAVADOC_HOST = /zkoss\.org\/javadoc\//;

function isFenceStart(line) {
    return line && /^```/.test(line.trimStart());
}

// These destinations legitimately contain parentheses — a signature anchor such
// as `#smartUpdate(java.lang.String,boolean)`. Matching with [^)]* would stop at
// the first ')' and hide exactly the defects this rule looks for, so walk the
// nesting instead. Returns [destination, startIndex, endIndex] or null.
function readDestination(line, openParen) {
    let depth = 0;
    for (let i = openParen; i < line.length; i++) {
        const ch = line[i];
        if (ch === '(') depth++;
        else if (ch === ')') {
            depth--;
            if (depth === 0) return [line.slice(openParen + 1, i), openParen + 1, i];
        }
    }
    return null; // unterminated on this line
}

function destinationsIn(line) {
    const found = [];
    let idx = 0;
    while ((idx = line.indexOf('](', idx)) !== -1) {
        const read = readDestination(line, idx + 1);
        if (!read) break;
        const [dest, start, end] = read;
        idx = end + 1;
        if (JAVADOC_HOST.test(dest)) found.push({ dest, start });
    }
    return found;
}

function problemsWith(dest) {
    const problems = [];

    if (/ /.test(dest)) {
        problems.push('URL contains a space; javadoc ids have no space after a comma, so the anchor never matches');
    }
    if (dest.includes('`')) {
        problems.push('URL contains a backtick (Markdown code marker leaked into the link)');
    }
    if (dest.includes('\\_')) {
        problems.push('URL contains an escaped underscore (Markdown escaping leaked into the link)');
    }

    // A class page must carry .html. Directory/index URLs ending in '/' are fine.
    const page = dest.split('#')[0];
    if (!/\.html$/.test(page) && !/\/$/.test(page)) {
        problems.push('URL is missing the .html extension');
    }

    return problems;
}

function check(lines) {
    const issues = [];
    let inFence = false;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];

        if (isFenceStart(line)) {
            inFence = !inFence;
            continue;
        }
        if (inFence) continue;

        for (const { dest, start } of destinationsIn(line)) {
            for (const problem of problemsWith(dest)) {
                issues.push({
                    lineNumber: i + 1,
                    column: start + 1,
                    message: `ZK004: ${problem}`,
                    rule: 'javadoc-link-format',
                });
            }
        }
    }

    return issues;
}

module.exports = { check };
