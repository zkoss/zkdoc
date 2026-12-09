// ZK007 — front-matter-title
// Every documentation page needs YAML front matter with a `title`
// (zk-technical-writer references/front-matter.md). Without it the page has no
// <title>/description of its own, which also hurts search indexing.
// Flags: no front matter, front matter that is not valid YAML, or no `title`.
// Shared fragments under _includes/ are not pages and are skipped.

const yaml = require('js-yaml');

function issue(message) {
    return [{ lineNumber: 1, message: `ZK007: ${message}`, rule: 'front-matter-title' }];
}

function check(rawLines, relPath) {
    if (relPath.startsWith('_includes')) return [];
    const lines = rawLines.map(l => l.replace(/\r$/, '')); // CRLF files are valid front matter too
    if (lines[0] !== '---') return issue('page has no front matter');

    const end = lines.indexOf('---', 1);
    if (end < 0) return issue('front matter is not closed with ---');

    let data;
    try {
        data = yaml.load(lines.slice(1, end).join('\n'));
    } catch (e) {
        return issue(`front matter is not valid YAML: ${e.reason || e.message}`);
    }
    if (!data || typeof data !== 'object' || !data.title || String(data.title).trim() === '') {
        return issue('front matter has no title');
    }
    return [];
}

module.exports = { check };
