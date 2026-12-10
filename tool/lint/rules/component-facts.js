// Shared loader for ZK006/ZK008: maps a Component Reference page to the
// component it documents, using the committed tool/component-facts/component-facts.json
// (so the lint needs no ZK source checkout, e.g. in CI).
//
// A page documents a component when it is zk_component_ref/<name lowercased>.md
// at the book root. Sub-folder pages with the same name (tablet_devices/listbox.md)
// describe a variant, not the component itself, and are not matched.

const fs = require('fs');
const path = require('path');

const FACTS_FILE = path.resolve(__dirname, '..', '..', 'component-facts', 'component-facts.json');

let byPage = null;

function componentForPage(relPath) {
    if (!byPage) {
        byPage = new Map();
        const { components } = JSON.parse(fs.readFileSync(FACTS_FILE, 'utf8'));
        for (const c of components) {
            byPage.set(`zk_component_ref/${c.name.toLowerCase()}.md`, c);
        }
    }
    return byPage.get(relPath.split(path.sep).join('/')) || null;
}

module.exports = { componentForPage };
