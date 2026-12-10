#!/usr/bin/env node
// Builds the SentrAIx website into dist/ and checks it. No dependencies: Node 18+.
//
//   node build.mjs                 preview build (noindex everywhere, analytics off)
//   node build.mjs --production    production build, as sentraix.com gets it
//
// On Netlify the mode follows the site: a production deploy whose URL is https://sentraix.com builds for production,
// every other site and deploy (the callingsentraix preview, deploy previews, branch deploys) builds a preview.
// The build fails (exit 1) when a page breaks one of the rules in check(); see README.md.

import { promises as fs } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { site, legacyLastmod } from './src/site.mjs';
import { render } from './src/layout.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'src');
const DIST = path.join(ROOT, 'dist');
const PRODUCTION = process.argv.includes('--production')
  || (process.env.CONTEXT === 'production' && /^https:\/\/(www\.)?sentraix\.com\/?$/.test(process.env.URL || ''));
const LEGACY_ANALYTICS = 'assets/js/analytics.0a34fbd58b.js'; // old-design pages load this name

const errors = [];
const warnings = [];
const err = (route, msg) => errors.push(`${route}: ${msg}`);
const warn = (route, msg) => warnings.push(`${route}: ${msg}`);

// ---------- helpers ----------
async function walk(dir) {
  const out = [];
  let entries = [];
  try { entries = await fs.readdir(dir, { withFileTypes: true }); } catch { return out; }
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}
const posix = (p) => p.split(path.sep).join('/');
const routeOf = (rel) => {
  const r = '/' + posix(rel).replace(/\.html$/, '');
  return r === '/index' ? '/' : r.replace(/\/index$/, '');
};
const fileOf = (route) => (route === '/' ? 'index.html' : route.slice(1) + '.html');
const hash = (buf) => crypto.createHash('sha256').update(buf).digest('hex').slice(0, 10);
async function write(rel, content) {
  const p = path.join(DIST, rel);
  await fs.mkdir(path.dirname(p), { recursive: true });
  await fs.writeFile(p, content);
}

// Front matter: "key: value" lines between two "---" lines at the top of the page.
function parsePage(text, rel) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!m) throw new Error(`${rel}: missing front matter`);
  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const i = line.indexOf(':');
    if (i < 0) throw new Error(`${rel}: bad front matter line "${line}"`);
    const k = line.slice(0, i).trim();
    let v = line.slice(i + 1).trim();
    if (v === 'true') v = true; else if (v === 'false') v = false;
    meta[k] = v;
  }
  meta.body = text.slice(m[0].length);
  meta.schema = meta.schema ? String(meta.schema).split(',').map((s) => s.trim()) : [];
  if (meta.cta) meta.cta = String(meta.cta).split('|').map((s) => s.trim());
  if (meta.image) {
    const [src, width, height, ...alt] = String(meta.image).split('|').map((s) => s.trim());
    meta.image = { src, width: +width, height: +height, alt: alt.join('|') };
  }
  return meta;
}

// FAQ structured data is taken from the visible questions, so the two can never drift apart:
// <details class="qa"><summary>Question</summary><div>Answer</div></details>
function faqFrom(body) {
  const strip = (s) => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return [...body.matchAll(/<details class="qa"[^>]*>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)]
    .map((m) => ({ q: strip(m[1]), a: strip(m[2]) }));
}

// ---------- build ----------
async function build() {
  await fs.rm(DIST, { recursive: true, force: true });
  await fs.mkdir(DIST, { recursive: true });

  // 1. static files
  for (const f of await walk(path.join(ROOT, 'public'))) {
    await write(path.relative(path.join(ROOT, 'public'), f), await fs.readFile(f));
  }

  // 2. hashed design assets
  const assets = {};
  for (const name of ['site.css', 'site.js', 'analytics.js']) {
    const buf = await fs.readFile(path.join(SRC, 'assets', name));
    const ext = path.extname(name);
    const out = `assets/v2/${path.basename(name, ext)}.${hash(buf)}${ext}`;
    await write(out, buf);
    assets[name] = '/' + out;
  }
  await write(LEGACY_ANALYTICS, PRODUCTION
    ? await fs.readFile(path.join(SRC, 'assets', 'analytics.js'))
    : '/* Preview build: analytics off. */ window.dataLayer = window.dataLayer || []; window.gtag = function () {};\n');

  // 3. pages
  const pages = [];
  for (const f of (await walk(path.join(SRC, 'pages'))).filter((f) => f.endsWith('.html'))) {
    const rel = path.relative(path.join(SRC, 'pages'), f);
    const page = parsePage(await fs.readFile(f, 'utf8'), posix(rel));
    page.route = routeOf(rel);
    if (page.draft && PRODUCTION) continue;
    if (page.route === '/404' || page.draft) page.noindex = true;
    if (page.type === 'faq') page.faq = faqFrom(page.body);
    pages.push(page);
  }
  const names = Object.fromEntries(pages.map((p) => [p.route, p.name || p.title]));
  const year = new Date().getFullYear();
  const ctx = { production: PRODUCTION, asset: (n) => assets[n], year };
  for (const page of pages) {
    const crumbs = [{ name: 'Home', route: '/' }];
    if (page.route !== '/') {
      const parts = page.route.split('/').filter(Boolean);
      for (let i = 1; i < parts.length; i++) {
        const r = '/' + parts.slice(0, i).join('/');
        if (names[r]) crumbs.push({ name: names[r], route: r });
      }
      crumbs.push({ name: names[page.route], route: page.route });
    }
    await write(fileOf(page.route), render(page, crumbs, ctx));
  }

  // 4. old-design pages, until each is rebuilt in src/pages
  const built = new Set(pages.map((p) => p.route));
  const legacy = [];
  for (const f of (await walk(path.join(ROOT, 'legacy'))).filter((f) => f.endsWith('.html'))) {
    const rel = path.relative(path.join(ROOT, 'legacy'), f);
    const route = routeOf(rel);
    if (built.has(route)) continue; // rebuilt: the new page wins
    let html = await fs.readFile(f, 'utf8');
    const noindex = /name="robots" content="noindex/.test(html);
    if (!PRODUCTION && !noindex) html = html.replace('<head>', '<head>\n<meta name="robots" content="noindex, nofollow">');
    await write(fileOf(route), html);
    legacy.push({ route, noindex });
  }

  // 5. redirects: "/page.html -> /page" for every page, then the hand-kept list
  const all = [...pages.map((p) => p.route), ...legacy.map((l) => l.route)].filter((r) => r !== '/404');
  const redirectLines = [
    '# Generated by build.mjs. Edit src/redirects.txt, not this file.',
    '/index.html / 301!',
    '/Index.html / 301!',
    ...all.filter((r) => r !== '/').sort().map((r) => `${r}.html ${r} 301!`),
    '',
    (await fs.readFile(path.join(SRC, 'redirects.txt'), 'utf8')).trim(),
  ];
  await write('_redirects', redirectLines.join('\n') + '\n');

  // 6. headers
  const headers = [
    '# Generated by build.mjs.',
    '/*',
    '  X-Content-Type-Options: nosniff',
    '  Referrer-Policy: strict-origin-when-cross-origin',
    '  X-Frame-Options: SAMEORIGIN',
    '  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()',
    '  Strict-Transport-Security: max-age=31536000',
    ...(PRODUCTION ? [] : ['  X-Robots-Tag: noindex, nofollow']),
    '/assets/v2/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '/assets/css/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '/assets/js/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '/assets/fonts/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '/assets/images/*',
    '  Cache-Control: public, max-age=2592000',
  ];
  await write('_headers', headers.join('\n') + '\n');

  // 7. robots.txt and sitemap.xml
  await write('robots.txt', PRODUCTION
    ? ['User-agent: GPTBot', 'Disallow: /', '', 'User-agent: *', 'Allow: /', '', `Sitemap: ${site.origin}/sitemap.xml`, ''].join('\n')
    : ['# Preview build: keep every page out of search engines.', 'User-agent: *', 'Disallow: /', ''].join('\n'));
  const entries = [
    ...pages.filter((p) => !p.noindex).map((p) => ({ route: p.route, lastmod: p.updated })),
    ...legacy.filter((l) => !l.noindex).map((l) => ({ route: l.route, lastmod: legacyLastmod })),
  ].sort((a, b) => (a.route === '/' ? -1 : b.route === '/' ? 1 : a.route.localeCompare(b.route)));
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((e) => `  <url><loc>${site.origin}${e.route === '/' ? '/' : e.route}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
  await write('sitemap.xml', sitemap);

  return { pages, legacy, redirectLines, sitemapCount: entries.length };
}

// ---------- checks ----------
async function check({ pages, legacy, redirectLines }) {
  // everything a link may point at
  const files = new Set((await walk(DIST)).map((f) => '/' + posix(path.relative(DIST, f))));
  const redirects = redirectLines.filter((l) => l.startsWith('/')).map((l) => l.split(/\s+/)[0]);
  const exists = (p) => {
    if (p === '/' || files.has(p) || files.has(p + '.html') || files.has(p.replace(/\/$/, '') + '/index.html')) return true;
    return redirects.some((r) => r === p || (r.includes(':') || r.includes('*')) && new RegExp('^' + r.replace(/:[a-z]+|\*/g, '[^/]+') + '$').test(p));
  };
  const ids = {};
  const html = {};
  for (const p of pages) {
    html[p.route] = await fs.readFile(path.join(DIST, fileOf(p.route)), 'utf8');
    ids[p.route] = new Set([...html[p.route].matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  }

  const seenTitle = new Map();
  const seenDesc = new Map();
  for (const p of pages) {
    const h = html[p.route];
    const r = p.route;
    // title and description
    if (!p.title) err(r, 'no title');
    else {
      if (p.title.length < 15 || p.title.length > 65) err(r, `title is ${p.title.length} characters (15 to 65)`);
      else if (p.title.length > 60) warn(r, `title is ${p.title.length} characters; Google may cut it after about 60`);
      if (!p.noindex) { if (seenTitle.has(p.title)) err(r, `same title as ${seenTitle.get(p.title)}`); seenTitle.set(p.title, r); }
    }
    if (!p.description) err(r, 'no description');
    else {
      if (p.description.length < 70 || p.description.length > 165) err(r, `description is ${p.description.length} characters (70 to 165)`);
      if (!p.noindex) { if (seenDesc.has(p.description)) err(r, `same description as ${seenDesc.get(p.description)}`); seenDesc.set(p.description, r); }
    }
    if (!p.noindex && !/^\d{4}-\d{2}-\d{2}$/.test(p.updated || '')) err(r, '"updated: YYYY-MM-DD" missing; the sitemap needs it');
    if (r !== '/' && !p.name) err(r, '"name:" missing; breadcrumbs need it');
    // headings
    const h1 = (h.match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) err(r, `${h1} <h1> elements (exactly 1)`);
    const levels = [...h.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
    for (let i = 1; i < levels.length; i++) if (levels[i] > levels[i - 1] + 1) { warn(r, `heading jumps from h${levels[i - 1]} to h${levels[i]}`); break; }
    // images
    for (const m of h.matchAll(/<img\b[^>]*>/g)) {
      const tag = m[0];
      if (!/\salt="/.test(tag)) err(r, `image without alt: ${tag.slice(0, 80)}`);
      if (!/\swidth="/.test(tag) || !/\sheight="/.test(tag)) warn(r, `image without width/height (layout shift): ${tag.slice(0, 80)}`);
    }
    // links
    for (const m of h.matchAll(/\shref="([^"]+)"/g)) {
      const href = m[1].replace(/&amp;/g, '&');
      if (/^(https?:|mailto:|tel:)/.test(href)) continue;
      if (href.startsWith('#')) { if (href.length > 1 && !ids[r].has(href.slice(1))) err(r, `link to missing anchor ${href}`); continue; }
      if (!href.startsWith('/')) { err(r, `relative link ${href}; use a root path like /contact`); continue; }
      const [pth, frag] = href.split('#');
      const clean = pth.split('?')[0];
      if (/\.html$/.test(clean)) err(r, `link to ${clean}; use the clean URL without .html`);
      if (!exists(clean)) err(r, `broken link ${href}`);
      else if (frag && ids[clean] && !ids[clean].has(frag)) err(r, `link to missing anchor ${href}`);
    }
    // share image and icons must exist
    for (const m of h.matchAll(/<meta property="og:image" content="([^"]+)"/g)) {
      const local = m[1].replace(site.origin, '');
      if (local.startsWith('/') && !files.has(local)) err(r, `share image ${local} does not exist`);
    }
    // structured data
    for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      try { JSON.parse(m[1]); } catch (e) { err(r, `structured data is not valid JSON: ${e.message}`); }
    }
    if (p.type === 'faq' && !p.faq.length) err(r, 'type faq but no <details class="qa"> questions found');
    // indexing
    if (PRODUCTION && !p.noindex && /noindex/.test(h)) err(r, 'noindex in a production page');
  }
  // legacy pages: links only
  for (const l of legacy) {
    const h = await fs.readFile(path.join(DIST, fileOf(l.route)), 'utf8');
    for (const m of h.matchAll(/\shref="(\/[^"#?]*)/g)) if (!exists(m[1])) warn(l.route + ' (old design)', `broken link ${m[1]}`);
  }
}

const result = await build();
await check(result);
const mode = PRODUCTION ? 'production' : 'preview';
console.log(`Built ${result.pages.length} new-design pages and ${result.legacy.length} old-design pages (${mode}); sitemap has ${result.sitemapCount} URLs.`);
for (const w of warnings) console.log('warning  ' + w);
for (const e of errors) console.log('ERROR    ' + e);
if (errors.length) { console.log(`\n${errors.length} error(s): the build fails until they are fixed.`); process.exit(1); }
