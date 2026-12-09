#!/usr/bin/env node
/**
 * check-site-links.js — internal link checker for the BUILT site
 *
 * Purpose: Verify every internal link a reader can click actually lands
 * somewhere. It reads the generated HTML instead of the Markdown source, so
 * permalinks, relative paths, {{site.baseurl}}, includes and kramdown anchor
 * ids are already resolved exactly as GitHub Pages will serve them.
 *
 * Checks:
 *   LINK    an <a href> or <img src> in a page's content points to a path that
 *           does not exist in the site (path, path.html or path/index.html)
 *   ANCHOR  the path exists but the #fragment matches no id/name on that page
 *   NAV     a _data/navigation.yml URL does not exist in the site
 *
 * Existence is tested against the list of files actually in the site, so the
 * check is case-sensitive like GitHub Pages, even on a case-insensitive macOS
 * volume where fs.existsSync('Foo.png') finds foo.png.
 *
 * External links (http:, https:, //, mailto:, ...) are not checked.
 *
 * Usage (from tool/):
 *   node links/check-site-links.js [--site-dir PATH]
 *   npm run check-site-links
 * Default site dir: ../../_site. Build it first with `bundle exec jekyll build`.
 *
 * Output: one line per issue, `<page url>: <RULE> <target>`, no line numbers.
 * Exit code: 0 = no issue, 1 = issues found, 2 = site dir missing.
 */

const fs = require('fs');
const path = require('path');
const { glob } = require('glob');
const cheerio = require('cheerio');
const yaml = require('js-yaml');

const REPO_ROOT = path.resolve(__dirname, '..', '..');
const args = process.argv.slice(2);
const siteDirArg = args[args.indexOf('--site-dir') + 1];
const SITE_DIR = args.includes('--site-dir') ? path.resolve(siteDirArg) : path.join(REPO_ROOT, '_site');
const NAVIGATION_FILE = path.join(REPO_ROOT, '_data', 'navigation.yml');

// Any scheme followed by //, plus the slash-less schemes a page can link to.
// A bare "File:Foo.png" (MediaWiki leftover) is NOT external: it is a broken relative link.
const EXTERNAL = /^(?:[a-z][a-z0-9+.-]*:\/\/|\/\/|(?:mailto|tel|javascript|data):)/i;

// Site-relative POSIX path (no leading slash) of the file a URL path serves, or null.
function resolveTarget(urlPath, siteFiles) {
    const p = urlPath.replace(/^\/+/, '');
    const candidates = p === '' || p.endsWith('/')
        ? [p + 'index.html']
        : [p, p + '.html', p + '/index.html'];
    return candidates.find(c => siteFiles.has(c)) || null;
}

// The URL path a browser shows for a generated file: a/b.html -> /a/b, a/index.html -> /a/
function pageUrl(rel) {
    return '/' + rel.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
}

function makeIdLookup() {
    const cache = new Map();
    return rel => {
        if (!cache.has(rel)) {
            const $ = cheerio.load(fs.readFileSync(path.join(SITE_DIR, rel), 'utf8'));
            const ids = new Set();
            $('[id]').each((_, e) => ids.add($(e).attr('id')));
            $('a[name]').each((_, e) => ids.add($(e).attr('name')));
            cache.set(rel, ids);
        }
        return cache.get(rel);
    };
}

function checkPage(rel, siteFiles, idsOf, issues) {
    const $ = cheerio.load(fs.readFileSync(path.join(SITE_DIR, rel), 'utf8'));
    let content = $('.page__content');
    if (content.length === 0) content = $('#main');
    if (content.length === 0) return;

    const page = pageUrl(rel);
    const baseDir = page.endsWith('/') ? page : path.posix.dirname(page) + '/';

    content.find('a[href], img[src]').each((_, el) => {
        const raw = ($(el).attr('href') || $(el).attr('src') || '').trim();
        if (raw === '' || EXTERNAL.test(raw)) return;

        const hashAt = raw.indexOf('#');
        const rawPath = hashAt >= 0 ? raw.slice(0, hashAt) : raw;
        const rawFragment = hashAt >= 0 ? raw.slice(hashAt + 1) : '';
        let urlPath;
        let fragment;
        try {
            urlPath = decodeURIComponent(rawPath.split('?')[0]);
            fragment = decodeURIComponent(rawFragment);
        } catch (e) {
            issues.push(`${page}: LINK ${raw} (malformed URL encoding)`);
            return;
        }

        let targetRel = rel;
        if (urlPath !== '') {
            const absolute = urlPath.startsWith('/') ? urlPath : path.posix.join(baseDir, urlPath);
            targetRel = resolveTarget(path.posix.normalize(absolute), siteFiles);
            if (!targetRel) {
                issues.push(`${page}: LINK ${raw}`);
                return;
            }
        }
        if (fragment !== '' && targetRel.endsWith('.html') && !idsOf(targetRel).has(fragment)) {
            issues.push(`${page}: ANCHOR ${raw}`);
        }
    });
}

function checkNavigation(siteFiles, issues) {
    const nav = yaml.load(fs.readFileSync(NAVIGATION_FILE, 'utf8'));
    (function walk(node) {
        if (Array.isArray(node)) { node.forEach(walk); return; }
        if (!node || typeof node !== 'object') return;
        if (typeof node.url === 'string' && !EXTERNAL.test(node.url)) {
            if (!resolveTarget(node.url.split('#')[0], siteFiles)) {
                issues.push(`_data/navigation.yml: NAV ${node.url}`);
            }
        }
        Object.values(node).forEach(walk);
    })(nav);
}

async function main() {
    if (!fs.existsSync(SITE_DIR)) {
        console.error(`Site directory not found: ${SITE_DIR}`);
        console.error('Run `bundle exec jekyll build` first.');
        process.exit(2);
    }

    const siteFiles = new Set(await glob('**/*', { cwd: SITE_DIR, nodir: true, posix: true }));
    const pages = [...siteFiles].filter(f => f.endsWith('.html') && !f.startsWith('assets/')).sort();
    const idsOf = makeIdLookup();
    const issues = [];

    for (const rel of pages) checkPage(rel, siteFiles, idsOf, issues);
    checkNavigation(siteFiles, issues);

    issues.forEach(i => console.log(i));
    console.log('');
    console.log(`Checked ${pages.length} page(s). Found ${issues.length} issue(s).`);
    process.exitCode = issues.length > 0 ? 1 : 0; // not process.exit(): it can cut off piped stdout
}

main().catch(err => {
    console.error(err);
    process.exit(2);
});
