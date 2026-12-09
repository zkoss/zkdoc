// ZK008 — zkmax-ee-badge
// A component declared in a zkmax lang-addon ships only in ZK EE, so its page
// must carry {% include edition-availability.html edition="ee" %}.
// The component's lang file comes from component-facts.json (see component-facts.js).

const { componentForPage } = require('./component-facts');

const EE_BADGE = /\{%-?\s*include\s+edition-availability\.html\s+edition\s*=\s*["']ee["']/;

function check(lines, relPath) {
    const component = componentForPage(relPath);
    if (!component || !/(^|\/)zkmax\//.test(component.langFile || '')) return [];
    if (lines.some(line => EE_BADGE.test(line))) return [];
    return [{
        lineNumber: 1,
        message: `ZK008: zkmax component ${component.name} has no EE edition badge`,
        rule: 'zkmax-ee-badge',
    }];
}

module.exports = { check };
