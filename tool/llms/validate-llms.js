#!/usr/bin/env node
/**
 * validate-llms.js — check the built llms.txt files against the llms.txt spec
 * (https://llmstxt.org/) and verify that every link they contain resolves.
 *
 * Checks per file:
 *   - the first non-blank line is an H1, and it is the only H1
 *   - an optional blockquote follows the H1
 *   - no H3+ headings; every non-blank line inside an H2 section is a list
 *     item of the form `- [name](url)` optionally followed by `: notes`
 *   - no Liquid left unrendered (`{{`, `{%`) and no empty link text or URL
 * Checks per link (site links, i.e. https://docs.zkoss.org/...):
 *   - the target exists in the built site (path, path.html, or path/index.html)
 *   - the target is not a jekyll-redirect-from stub ("Redirecting&hellip;")
 *   - with --live: the URL returns HTTP 200 on the live site and is not a stub
 * External links are listed, and only fetched with --live.
 *
 * Usage (from tool/):
 *   node llms/validate-llms.js [--site ../_site] [--live]
 *   npm run validate-llms
 * Exit code is 1 when any error is found.
 */
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const siteDir = path.resolve(args.includes('--site') ? args[args.indexOf('--site') + 1] : path.join(__dirname, '../../_site'));
const live = args.includes('--live');
const SITE_ORIGIN = 'https://docs.zkoss.org';
const ITEM_RE = /^- \[([^\]]+)\]\(([^)\s]+)\)(: .+)?$/;

const errors = [];
const warnings = [];

function findLlmsFiles(dir) {
  const out = [];
  if (fs.existsSync(path.join(dir, 'llms.txt'))) out.push(path.join(dir, 'llms.txt'));
  for (const name of fs.readdirSync(dir)) {
    const f = path.join(dir, name, 'llms.txt');
    if (fs.existsSync(f)) out.push(f);
  }
  return out;
}

function checkFormat(file, text) {
  const rel = path.relative(siteDir, file);
  const lines = text.split('\n');
  const links = [];
  const first = lines.findIndex(l => l.trim() !== '');
  if (first < 0 || !/^# \S/.test(lines[first])) errors.push(`${rel}: first non-blank line is not an H1`);
  let inSection = false;
  lines.forEach((line, i) => {
    const at = `${rel}:${i + 1}`;
    if (/\{\{|\{%/.test(line)) errors.push(`${at}: unrendered Liquid: ${line}`);
    if (/^# /.test(line) && i !== first) errors.push(`${at}: extra H1`);
    if (/^#{3,} /.test(line)) errors.push(`${at}: H3+ heading not allowed`);
    if (/^## /.test(line)) { inSection = true; return; }
    if (!inSection || line.trim() === '') return;
    const m = ITEM_RE.exec(line);
    if (!m) { errors.push(`${at}: not a "- [name](url): notes" list item: ${line}`); return; }
    links.push({ at, url: m[2] });
  });
  return links;
}

function localTarget(url) {
  const p = decodeURI(url.slice(SITE_ORIGIN.length).split('#')[0]) || '/';
  const base = path.join(siteDir, p);
  const candidates = p.endsWith('/') ? [path.join(base, 'index.html')] : [base, `${base}.html`, path.join(base, 'index.html')];
  return candidates.find(c => fs.existsSync(c) && fs.statSync(c).isFile());
}

const isStub = body => body.includes('Redirecting&hellip;');

async function main() {
  const files = findLlmsFiles(siteDir);
  if (files.length === 0) { console.error(`No llms.txt found under ${siteDir}`); process.exit(1); }
  const external = new Set();
  const siteLinks = [];
  for (const f of files) {
    const text = fs.readFileSync(f, 'utf8');
    const kb = Buffer.byteLength(text) / 1024;
    if (kb > 50) warnings.push(`${path.relative(siteDir, f)}: ${kb.toFixed(1)} KB`);
    for (const l of checkFormat(f, text)) {
      if (l.url.startsWith(SITE_ORIGIN)) siteLinks.push(l);
      else if (/^https?:\/\//.test(l.url)) external.add(l.url);
      else errors.push(`${l.at}: link is not absolute: ${l.url}`);
    }
  }
  // A build whose site.url is not the production origin (e.g. `jekyll serve` on localhost)
  // would turn every site link into an "external" one and pass without checking anything.
  if (siteLinks.length === 0) errors.push(`no links to ${SITE_ORIGIN} found; was the site built with the production url?`);
  for (const u of external) {
    if (/^https?:\/\/(localhost|127\.0\.0\.1)/.test(u)) errors.push(`link points to a local server: ${u}`);
  }
  for (const l of siteLinks) {
    const target = localTarget(l.url);
    if (!target) errors.push(`${l.at}: target not in built site: ${l.url}`);
    else if (target.endsWith('.html') && isStub(fs.readFileSync(target, 'utf8'))) errors.push(`${l.at}: target is a redirect stub: ${l.url}`);
  }
  if (live) {
    const urls = [...new Set(siteLinks.map(l => l.url.split('#')[0])), ...external];
    for (const u of urls) {
      try {
        const res = await fetch(u, { redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0 (llms.txt validator)' } });
        const body = await res.text();
        if (res.status !== 200) (u.startsWith(SITE_ORIGIN) ? errors : warnings).push(`live ${res.status}: ${u}`);
        else if (isStub(body)) errors.push(`live redirect stub: ${u}`);
      } catch (e) {
        warnings.push(`live fetch failed: ${u} (${e.message})`);
      }
    }
  }
  console.log(`Checked ${files.length} llms.txt files, ${siteLinks.length} site links, ${external.size} external links${live ? ' (live)' : ''}.`);
  warnings.forEach(w => console.log(`WARN  ${w}`));
  errors.forEach(e => console.log(`ERROR ${e}`));
  console.log(`${errors.length} error(s), ${warnings.length} warning(s).`);
  process.exitCode = errors.length ? 1 : 0; // not process.exit(): it can cut off piped stdout
}

main();
