// ZK005 — small-talk-external-blank
// Small Talk articles (_posts/) must open off-site links in a new tab so the
// reader does not leave docs.zkoss.org (project rule in CLAUDE.md):
//   [ZK Fiddle](https://zkfiddle.org){:target="_blank"}
// Flags an inline Markdown link to http(s) on another host that is not
// directly followed by a kramdown attribute list containing target="_blank".
// Images, fenced code and inline code spans are skipped.

const LINK = /(!?)\[[^\]]*\]\((https?:\/\/[^)\s]+)(?:\s+"[^"]*")?\)(\{:[^}]*\})?/g;
const OWN_HOST = /^https?:\/\/docs\.zkoss\.org(?:[/:?#]|$)/i;

function check(lines) {
    const issues = [];
    let inFence = false;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (/^\s*(```|~~~)/.test(line)) {
            inFence = !inFence;
            continue;
        }
        if (inFence) continue;

        const text = line.replace(/`[^`]*`/g, m => ' '.repeat(m.length));
        for (const m of text.matchAll(LINK)) {
            const [, bang, url, attrs] = m;
            if (bang || OWN_HOST.test(url)) continue;
            if (attrs && /target\s*=\s*["']?_blank/.test(attrs)) continue;
            issues.push({
                lineNumber: i + 1,
                column: m.index + 1,
                message: `ZK005: external link without {:target="_blank"}: ${url}`,
                rule: 'small-talk-external-blank',
            });
        }
    }
    return issues;
}

module.exports = { check };
