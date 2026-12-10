#!/usr/bin/env node
/**
 * verify.js — one entry point for every documentation check
 *
 * Purpose: Run all doc checks in order and fail only on NEW problems, so the
 * hundreds of issues that already exist do not block today's change.
 *
 * Steps:
 *   0. file name case   every file git tracks must sit on disk under the same
 *                        letter case; stops the run otherwise (see findCaseDrift)
 *   1. lint-docs        source Markdown/Liquid rules (tool/lint/lint-docs.js)
 *   2. jekyll build      production config (_config.yml) into a temp folder
 *   3. check-site-links  internal links, images, anchors, navigation (tool/links/)
 *   4. lint-rendered     rendered table structure (tool/lint/lint-rendered.js)
 *   5. validate-llms     llms.txt format and links (tool/llms/validate-llms.js)
 *
 * Known issues: tool/verify/baseline.json records, per check, how many times
 * each issue occurs. An issue is keyed by file + rule + message/target and
 * never by line number, so editing text above an old issue does not turn it
 * into a new one. Only occurrences beyond the recorded count fail the run.
 *
 * The baseline only ever shrinks: --update-baseline drops issues that no longer
 * occur and never adds new ones, so a new problem cannot be waved through by
 * accident. To start over deliberately, delete baseline.json and run
 * --update-baseline again; it then records everything currently found.
 *
 * Usage (from tool/):
 *   npm run verify                       build, check, compare with the baseline
 *   npm run verify -- --no-build         reuse an existing site (default ../_site); only
 *                                        right after a full production build, since
 *                                        preview.sh output is incremental and can be stale
 *   npm run verify -- --site-dir PATH    where to build to / read the site from
 *   npm run verify -- --update-baseline  drop fixed issues from the baseline
 *
 * Exit code: 0 = no new issue, 1 = new issues, build failure or a check crashed.
 */

const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const TOOL_DIR = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(TOOL_DIR, '..');
const BASELINE_FILE = path.join(__dirname, 'baseline.json');

const args = process.argv.slice(2);
const noBuild = args.includes('--no-build');
const updateBaseline = args.includes('--update-baseline');
const siteDir = args.includes('--site-dir')
    ? path.resolve(args[args.indexOf('--site-dir') + 1])
    : noBuild ? path.join(REPO_ROOT, '_site') : path.join(os.tmpdir(), 'zkdoc-verify-site');

// Each check turns its report lines into stable keys (no line numbers), and
// states how many issues its own summary line claims, so a cut-off or
// misparsed report is caught instead of silently shrinking the result.
const CHECKS = [
    {
        name: 'lint-docs',
        command: ['lint/lint-docs.js'],
        // zk_dev_ref/a.md:12:3  ZK004: ... -> "zk_dev_ref/a.md  ZK004: ..."
        key: line => {
            const m = /^(\S+?):\d+(?::\d+)?\s+(ZK\d{3}: .*)$/.exec(line);
            return m && `${m[1]}  ${m[2]}`;
        },
        total: /^Scanned \d+ file\(s\)\. Found (\d+) issue/,
    },
    { name: 'build' },
    {
        name: 'check-site-links',
        command: ['links/check-site-links.js', '--site-dir', siteDir],
        key: line => (/^\S+: (LINK|ANCHOR|NAV) /.test(line) ? line : null),
        total: /^Checked \d+ page\(s\)\. Found (\d+) issue/,
    },
    {
        name: 'lint-rendered',
        command: ['lint/lint-rendered.js', '--site-dir', siteDir],
        key: line => (line.includes(' ← ') ? line : null),
        total: /^Checked \d+ HTML file\(s\)\. Found (\d+) issue/,
    },
    {
        name: 'validate-llms',
        command: ['llms/validate-llms.js', '--site', siteDir],
        // ERROR zk_dev_ref/llms.txt:7: ... -> "ERROR zk_dev_ref/llms.txt: ..."
        key: line => (line.startsWith('ERROR ') ? line.replace(/^(ERROR \S+?):\d+:/, '$1:') : null),
        total: /^(\d+) error\(s\)/,
    },
];

// On a case-insensitive disk (macOS), a file can sit on disk under another
// letter case than git records. The local build then serves it under the disk
// name, so links that 404 on GitHub Pages pass here, and correct links fail.
// Returns "git name  (on disk: disk name)" for every such file.
function findCaseDrift() {
    const r = spawnSync('git', ['ls-files', '-z'], { cwd: REPO_ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    const listings = new Map();
    const namesIn = dir => {
        if (!listings.has(dir)) listings.set(dir, new Set(fs.readdirSync(path.join(REPO_ROOT, dir))));
        return listings.get(dir);
    };
    const drift = [];
    for (const file of r.stdout.split('\0').filter(Boolean)) {
        if (!fs.existsSync(path.join(REPO_ROOT, file))) continue; // deleted, not renamed
        const parts = file.split('/');
        for (let i = 0; i < parts.length; i++) {
            const names = namesIn(parts.slice(0, i).join('/'));
            if (names.has(parts[i])) continue;
            const onDisk = [...names].find(n => n.toLowerCase() === parts[i].toLowerCase());
            drift.push(`${file}  (on disk: ${[...parts.slice(0, i), onDisk].join('/')})`);
            break;
        }
    }
    return drift;
}

function build() {
    console.log(`\n== build: bundle exec jekyll build --config _config.yml -d ${siteDir}`);
    const r = spawnSync('bundle', ['exec', 'jekyll', 'build', '--config', '_config.yml', '-d', siteDir],
        { cwd: REPO_ROOT, stdio: 'inherit' });
    return r.status === 0;
}

// Runs one check; returns { counts: Map<key, n>, ok } where ok=false means the
// check crashed or its report could not be read completely.
function runCheck(check) {
    console.log(`\n== ${check.name}`);
    const r = spawnSync(process.execPath, check.command, { cwd: TOOL_DIR, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    const lines = (r.stdout || '').split('\n');
    const counts = new Map();
    let parsed = 0;
    let claimed = null;
    for (const line of lines) {
        const key = check.key(line);
        if (key) {
            counts.set(key, (counts.get(key) || 0) + 1);
            parsed++;
        }
        const m = check.total.exec(line);
        if (m) claimed = Number(m[1]);
    }
    console.log(lines.filter(l => l.trim() !== '').pop() || '');

    let problem = null;
    if (r.status !== 0 && r.status !== 1) problem = `exit ${r.status}`;
    else if (claimed === null) problem = 'no summary line in its output';
    else if (claimed !== parsed) problem = `summary says ${claimed} issue(s) but ${parsed} were read`;
    if (problem) {
        console.log(`  ${check.name} failed: ${problem}`);
        const err = (r.stderr || '').trim();
        if (err) console.log(err);
    }
    return { counts, ok: !problem };
}

function loadBaseline() {
    return fs.existsSync(BASELINE_FILE) ? JSON.parse(fs.readFileSync(BASELINE_FILE, 'utf8')) : null;
}

// Shrink-only update: keep min(known, current) per key; a fresh baseline records everything.
function nextBaseline(baseline, current) {
    const out = {};
    for (const [name, counts] of Object.entries(current)) {
        const known = baseline ? (baseline[name] || {}) : null;
        out[name] = {};
        [...counts.keys()].sort().forEach(key => {
            const n = known ? Math.min(known[key] || 0, counts.get(key)) : counts.get(key);
            if (n > 0) out[name][key] = n;
        });
    }
    return out;
}

function main() {
    console.log('== file name case');
    const drift = findCaseDrift();
    if (drift.length > 0) {
        console.log(`${drift.length} file(s) differ in letter case between git and the disk; rename them on disk to the git name:`);
        drift.forEach(d => console.log(`  ${d}`));
        process.exit(1);
    }
    console.log('Every tracked file matches git.');

    const baseline = loadBaseline();
    const current = {};
    let failed = false;
    const newIssues = [];
    let fixedCount = 0;

    for (const check of CHECKS) {
        if (check.name === 'build') {
            if (noBuild) {
                console.log(`\n== build skipped (--no-build), using ${siteDir}`);
            } else if (!build()) {
                console.log('\nBuild failed; the site checks cannot run.');
                process.exit(1);
            }
            continue;
        }
        const { counts, ok } = runCheck(check);
        if (!ok) failed = true;
        current[check.name] = counts;

        const known = (baseline && baseline[check.name]) || {};
        for (const [key, n] of counts) {
            const extra = n - (known[key] || 0);
            for (let i = 0; i < extra; i++) newIssues.push(`[${check.name}] ${key}`);
        }
        for (const [key, n] of Object.entries(known)) {
            fixedCount += Math.max(0, n - (counts.get(key) || 0));
        }
    }

    console.log('\n== result');
    if (updateBaseline) {
        if (failed) {
            console.log('A check failed; the baseline was NOT updated.');
            process.exit(1);
        }
        const next = nextBaseline(baseline, current);
        fs.writeFileSync(BASELINE_FILE, JSON.stringify(next, null, 2) + '\n');
        const total = Object.values(next).reduce((s, c) => s + Object.values(c).reduce((a, b) => a + b, 0), 0);
        const verb = baseline ? `removed ${fixedCount} fixed issue(s);` : 'created;';
        console.log(`Baseline ${verb} ${total} known issue(s) in ${path.relative(REPO_ROOT, BASELINE_FILE)}.`);
        if (baseline && newIssues.length > 0) {
            console.log(`${newIssues.length} NEW issue(s) were NOT added; fix them:`);
            newIssues.forEach(i => console.log(`  ${i}`));
            process.exit(1);
        }
        return;
    }

    if (fixedCount > 0) {
        console.log(`${fixedCount} known issue(s) no longer occur. Run with --update-baseline to record the fix.`);
    }
    if (newIssues.length > 0) {
        console.log(`${newIssues.length} NEW issue(s):`);
        newIssues.forEach(i => console.log(`  ${i}`));
        failed = true;
    } else if (!failed) {
        console.log('No new issues.');
    }
    process.exitCode = failed ? 1 : 0;
}

main();
