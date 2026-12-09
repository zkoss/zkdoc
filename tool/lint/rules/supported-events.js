// ZK006 — supported-events
// Every component page in zk_component_ref/ needs a "Supported Events" section
// (project rule in CLAUDE.md). A component with no events of its own still
// links to its parent's section, so the heading is always present.
// Which pages are component pages comes from component-facts.json (see
// component-facts.js), so event-class pages such as selectevent.md are not flagged.

const { componentForPage } = require('./component-facts');

function check(lines, relPath) {
    if (!componentForPage(relPath)) return [];
    let inFence = false;
    for (const line of lines) {
        if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
        else if (!inFence && /^#{1,6}\s+Supported Events\s*$/i.test(line)) return [];
    }
    return [{
        lineNumber: 1,
        message: 'ZK006: component page has no "Supported Events" section',
        rule: 'supported-events',
    }];
}

module.exports = { check };
