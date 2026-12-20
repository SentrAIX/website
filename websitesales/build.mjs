// Turns the sales team's single-file site (source/*.html, hash routes like #/pricing)
// into a static site with one real page per URL.
//
//   node build.mjs prepare    split source into work/ (shell.html, assets/site.css, assets/site.js, assets/img/*)
//   (prerender)               open every route in a browser against `node serve.mjs work 8766 spa`;
//                             each page posts its rendered <main> to work/captured/<key>.json
//   node build.mjs assemble   write dist/: one HTML file per page with title, description, canonical,
//                             Open Graph, JSON-LD and the rendered content, plus sitemap, robots, redirects
//
// Preview build: noindex everywhere. Competitor comparison pages are left out.
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, copyFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';

const ROOT = dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const SRC = join(ROOT, 'source', 'Sentraix_Website_v11_1_aligned.html');
const WORK = join(ROOT, 'work');
const DIST = join(ROOT, 'dist');
const ORIGIN = 'https://sentraix.com';
const PRODUCTION = false;

// Competitor pages stay out (house rule). Our own comparisons (vs Playwright, vs a QA contractor) stay.
const BLOCKED_SRC = String.raw`^\/(compare|vs$|vs\/(?!playwright|manual-qa-contractor)|appaix\/vs$|appaix\/vs-|testaix-vs-)`;
const BLOCKED = new RegExp(BLOCKED_SRC);

const write = (p, s) => { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, s); };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const mustReplace = (s, from, to, label) => {
  if (!s.includes(from)) throw new Error(`prepare: "${label}" not found in the source script`);
  return s.split(from).join(to);
};

function prepare() {
  let html = readFileSync(SRC, 'utf8');
  mkdirSync(WORK, { recursive: true });
  for (const e of readdirSync(WORK)) rmSync(join(WORK, e), { recursive: true, force: true }); // the folder itself may be held open

  // 1. Embedded files (images, fonts) out to assets/img, named by content hash.
  const EXT = { 'image/svg+xml': 'svg', 'image/png': 'png', 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/gif': 'gif', 'font/ttf': 'ttf', 'font/woff2': 'woff2', 'font/woff': 'woff' };
  const files = new Map();
  html = html.replace(/data:([a-z]+\/[a-z0-9.+-]+);base64,([A-Za-z0-9+/=]+)/g, (m, type, b64) => {
    const ext = EXT[type]; if (!ext) return m;
    const buf = Buffer.from(b64, 'base64');
    const name = createHash('sha1').update(buf).digest('hex').slice(0, 12) + '.' + ext;
    if (!files.has(name)) { files.set(name, buf); write(join(WORK, 'assets', 'img', name), buf); }
    return '/assets/img/' + name;
  });

  // 2. Split head / css / body shell / script.
  const cssStart = html.indexOf('<style>'), cssEnd = html.indexOf('</style>', cssStart);
  const css = html.slice(cssStart + 7, cssEnd);
  const scriptStart = html.indexOf('<script>const CONFIG');
  const scriptEnd = html.lastIndexOf('</script>');
  let js = html.slice(scriptStart + 8, scriptEnd);
  const head = html.slice(0, cssStart) + '<link rel="stylesheet" href="/assets/site.css"/>\n' + html.slice(cssEnd + 8, html.indexOf('<body>'));
  let body = html.slice(html.indexOf('<body>') + 6, scriptStart);

  // 3. Hash routes -> real paths.
  js = mustReplace(js, "location.hash.slice(2).split('?')[0]", 'location.pathname.slice(1)', 'toolHero path');
  js = mustReplace(js, "'https://sentraix.com/' + location.hash", "'https://sentraix.com' + location.pathname", 'summarize url');
  js = mustReplace(js, "page: location.hash || '#/'", 'page: location.pathname', 'emit page');
  js = mustReplace(js, 'page: location.hash })', 'page: location.pathname })', 'lead page');
  js = mustReplace(js, "location.hash = '#/journey-check", "location.href = '/journey-check", 'url start');
  js = mustReplace(js, "const raw = location.hash.startsWith('#/') ? location.hash.slice(2) : '';",
    "const raw = location.pathname.replace(/^\\/+|\\/+$/g, '').replace(/\\.html$/, '').replace(/^index$/, '') + location.search;", 'route raw');
  js = mustReplace(js, "addEventListener('hashchange', route);", '', 'hashchange');
  js = mustReplace(js, "familyHeader(key); schema(key); emit('page_view');", "familyHeader(key); schema(key); stripBlocked(); oneH1(); emit('page_view');", 'route tail');
  js = js.split('#/').join('/');
  body = body.split('#/').join('/');
  body = body.replace(/<a [^>]*href="([^"]*)"[^>]*>[\s\S]*?<\/a>/g, (m, href) => (BLOCKED.test(href) ? '' : m));

  // 4. Hooks: old #/ links redirect, competitor links removed, page list exposed for the prerender.
  js = mustReplace(js, 'function route() {', `const BLOCKED = new RegExp(${JSON.stringify(BLOCKED_SRC)});
for (const k of Object.keys(PAGES)) if (BLOCKED.test('/' + k)) delete PAGES[k];
function stripBlocked(root = document) {
  root.querySelectorAll('a[href]').forEach(a => { if (BLOCKED.test(a.getAttribute('href'))) (a.closest('li') || a).remove(); });
  root.querySelectorAll('main section#compare').forEach(s => s.remove()); // side-by-side competitor sections
}
// One h1 per page (search engines): later h1s become h2.xh1, styled like h1 by the copied CSS rules.
function oneH1() {
  [...main.querySelectorAll('h1')].slice(1).forEach(h => {
    const h2 = document.createElement('h2');
    for (const a of h.attributes) h2.setAttribute(a.name, a.value);
    h2.classList.add('xh1'); h2.innerHTML = h.innerHTML; h.replaceWith(h2);
  });
}
window.__SX = { PAGES, ALIASES };
function route() {`, 'route start');
  js = js.replace(/\nroute\(\);\s*\}\)\(\);\s*$/, "\nif (location.hash.startsWith('#/')) location.replace('/' + location.hash.slice(2));\nstripBlocked();\nroute();\n})();\n");
  if (!js.includes("location.replace('/' + location.hash.slice(2))")) throw new Error('prepare: script tail not found');

  // h2.xh1 (a demoted h1) gets every h1 rule; the tripled class outranks ordinary h2 rules.
  const H1 = /(^|[\s>+~,(])h1(?![\w-])/;
  const cssOut = css.replace(/([^{}@;]+)\{/g, (m, sel) => {
    const parts = sel.split(',');
    const extra = parts.filter((p) => H1.test(p)).map((p) => p.replace(H1, '$1h2.xh1.xh1.xh1'));
    return extra.length ? `${sel},${extra.map((s) => s.trim()).join(',')}{` : m;
  });
  write(join(WORK, 'assets', 'site.css'), cssOut);
  write(join(WORK, 'assets', 'site.js'), js);
  write(join(WORK, 'shell-head.html'), head);
  write(join(WORK, 'shell-body.html'), body);
  write(join(WORK, 'shell.html'), head + '<body>' + body + '<script src="/assets/site.js"></script>\n</body>\n</html>\n');
  console.log(`prepare: ${files.size} files to assets/img, css ${(css.length / 1024).toFixed(0)} KB, js ${(js.length / 1024).toFixed(0)} KB`);
}

function assemble() {
  const capDir = join(WORK, 'captured');
  const caps = readdirSync(capDir).filter((f) => f.endsWith('.json') && f !== '__routes.json').map((f) => JSON.parse(readFileSync(join(capDir, f), 'utf8')));
  const meta = JSON.parse(readFileSync(join(capDir, '__routes.json'), 'utf8')); // { keys, aliases, titles }
  const head0 = readFileSync(join(WORK, 'shell-head.html'), 'utf8');
  const body0 = readFileSync(join(WORK, 'shell-body.html'), 'utf8');
  mkdirSync(DIST, { recursive: true });
  for (const e of readdirSync(DIST)) rmSync(join(DIST, e), { recursive: true, force: true });

  // Keep from the original head: fonts, stylesheet, the product JSON-LD and llms.txt. Title/description are per page.
  const favicon = (head0.match(/<link rel="icon" href="([^"]+)"/) || [])[1];
  const keep = head0
    .replace(/<!doctype html>[\s\S]*?<meta name="viewport"[^>]*>/i, '')
    .replace(/<meta name="description"[^>]*>/, '')
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<link rel="icon"[^>]*>/, '')
    .replace(/<\/head>\s*$/, '')
    .trim();

  const errors = [], warnings = [];
  const seenT = new Map(), seenD = new Map();
  const known = new Set(meta.keys.map((k) => '/' + k));
  const aliasSet = new Set(Object.keys(meta.aliases).map((k) => '/' + k));
  const urls = [];

  for (const c of caps) {
    const isNotFound = c.key === '__notfound';
    const path = isNotFound ? '/404' : '/' + c.key;
    const url = ORIGIN + (c.key ? '/' + c.key : '/');
    if (!isNotFound) {
      if (c.h1 !== 1) errors.push(`${path}: ${c.h1} h1 elements`);
      if (seenT.has(c.title)) warnings.push(`${path}: same title as ${seenT.get(c.title)}`); else seenT.set(c.title, path);
      if (seenD.has(c.desc)) warnings.push(`${path}: same description as ${seenD.get(c.desc)}`); else seenD.set(c.desc, path);
      if (!c.desc) errors.push(`${path}: no description`);
      for (const h of c.links) {
        const p = h.split(/[?#]/)[0].replace(/\/$/, '') || '/';
        if (p === '/' || known.has(p) || aliasSet.has(p) || /\.(txt|md|pdf|xml)$/.test(p)) continue;
        warnings.push(`${path}: link to missing page ${h}`);
      }
    }

    // Breadcrumbs from the path: Home > parent (if it is a page) > this page.
    const crumbs = [{ name: 'SentrAIx', item: ORIGIN + '/' }];
    if (c.key && !isNotFound) {
      const segs = c.key.split('/');
      for (let i = 1; i < segs.length; i++) {
        const k = segs.slice(0, i).join('/');
        if (meta.titles[k]) crumbs.push({ name: meta.titles[k].split(' | ')[0], item: ORIGIN + '/' + k });
      }
      crumbs.push({ name: c.title.split(' | ')[0], item: url });
    }
    const ld = [];
    if (crumbs.length > 1) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, item: x.item })) });
    if (c.key === '') ld.push({ '@context': 'https://schema.org', '@type': 'Organization', name: 'SentrAIx', url: ORIGIN, logo: ORIGIN + (favicon || '') });

    const headHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"/>
${PRODUCTION && !isNotFound ? '' : '<meta name="robots" content="noindex, nofollow"/>\n'}<title>${esc(c.title)}</title>
<meta name="description" content="${esc(c.desc)}"/>
${isNotFound ? '' : `<link rel="canonical" href="${url}"/>
<meta property="og:type" content="website"/>
<meta property="og:site_name" content="SentrAIx"/>
<meta property="og:title" content="${esc(c.title)}"/>
<meta property="og:description" content="${esc(c.desc)}"/>
<meta property="og:url" content="${url}"/>
<meta name="twitter:card" content="summary"/>
`}${favicon ? `<link rel="icon" href="${favicon}"/>\n` : ''}${keep}
${ld.map((x) => `<script type="application/ld+json">${JSON.stringify(x)}</script>`).join('\n')}${c.ld ? `\n<script type="application/ld+json" id="ld-page">${c.ld}</script>` : ''}
</head>`;

    let body = body0.replace('<main id="main" tabindex="-1"></main>', `<main id="main" tabindex="-1">${c.main}</main>`);
    if (c.hdr) body = body.replace(/<a [^>]*id="hdr-main"[^>]*>[\s\S]*?<\/a>/, c.hdr);
    const bodyAttrs = `${c.product ? ` data-product="${esc(c.product)}"` : ''}${c.axPage ? ' class="ax-page"' : ''}`;
    const out = `${headHtml}\n<body${bodyAttrs}>${body}<script src="/assets/site.js"></script>\n</body>\n</html>\n`;
    write(join(DIST, isNotFound ? '404.html' : (c.key ? c.key + '.html' : 'index.html')), out);
    if (!isNotFound) urls.push(url);
  }

  // Assets
  const copyDir = (from, to) => { for (const e of readdirSync(from, { withFileTypes: true })) { const a = join(from, e.name), b = join(to, e.name); if (e.isDirectory()) copyDir(a, b); else { mkdirSync(to, { recursive: true }); copyFileSync(a, b); } } };
  copyDir(join(WORK, 'assets'), join(DIST, 'assets'));

  // Redirects: the sales site's aliases (old names) as 301s, competitor ones dropped.
  const redirects = [];
  for (const [from, to] of Object.entries(meta.aliases)) {
    if (BLOCKED.test('/' + from) || BLOCKED.test('/' + to.split('?')[0])) continue;
    if (known.has('/' + from)) continue;
    redirects.push(`/${from}  /${to}  301`);
  }
  write(join(DIST, '_redirects'), redirects.join('\n') + '\n/*  /404.html  404\n');
  write(join(DIST, '_headers'), PRODUCTION ? '' : '/*\n  X-Robots-Tag: noindex, nofollow\n');
  write(join(DIST, 'robots.txt'), PRODUCTION ? `User-agent: *\nAllow: /\nSitemap: ${ORIGIN}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n');
  const today = new Date().toISOString().slice(0, 10);
  write(join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.sort().map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);

  const missingCaps = meta.keys.filter((k) => !caps.some((c) => c.key === k));
  if (missingCaps.length) errors.push('not captured: ' + missingCaps.join(', '));
  console.log(`assemble: ${urls.length} pages + 404, ${redirects.length} redirects`);
  if (warnings.length) console.log(`\n${warnings.length} warnings:\n  ` + [...new Set(warnings)].join('\n  '));
  if (errors.length) { console.log(`\n${errors.length} errors:\n  ` + errors.join('\n  ')); process.exitCode = 1; }
}

const mode = process.argv[2];
if (mode === 'prepare') prepare();
else if (mode === 'assemble') assemble();
else { console.log('usage: node build.mjs prepare|assemble'); process.exitCode = 1; }
