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
import { render, header, siteFooter } from './src/layout.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'src');
const DIST = path.join(ROOT, 'dist');
const PRODUCTION = process.argv.includes('--production')
  || (process.env.CONTEXT === 'production' && /^https:\/\/(www\.)?sentraix\.com\/?$/.test(process.env.URL || ''));
const LEGACY_ANALYTICS = 'assets/js/analytics.0a34fbd58b.js'; // old-design pages load this name
const LEGACY_CSS = '/assets/css/site.fa4e456df9.css'; // old-design stylesheet, recoloured on the way out

// Old-design pages use the pitch deck's navy, cream and pencil red. Until each page is rebuilt, the build maps those
// colours (in the old stylesheet and in each page's inline SVG) onto the brand book: Ink, Charcoal, Mist, White,
// Signal, Pass. The files in legacy/ and public/ are not changed.
const LEGACY_PALETTE = {
  // navy and its tints -> ink and greys
  '#1E293B': '#0A0A0A', '#111A2A': '#0A0A0A', '#1E1E1E': '#0A0A0A', '#26354D': '#1F1F1F', '#26344B': '#161616',
  '#2A3850': '#262626', '#33425C': '#333333', '#34435C': '#333333', '#3B4A63': '#3A3A3A', '#2F405C': '#4A4A4A',
  '#34508A': '#4A4A4A', '#4A5A75': '#55554F', '#4B5160': '#55554F', '#5F6470': '#55554F', '#7F8BA3': '#85857E',
  '#8A8E96': '#85857E', '#9AA4B6': '#A3A39C', '#A6AAB2': '#A3A39C', '#B9BDC6': '#B4B4AE', '#C9CFDA': '#D2D2CB',
  '#CDD2E4': '#D2D2CB', '#E4E7EE': '#E2E2DC', '#E7E9F3': '#F1F1EE', '#E8EBF2': '#F1F1EE', '#EDF0F6': '#F1F1EE',
  // cream -> white, mist and brand lines
  '#F3EFE5': '#FFFFFF', '#FCFBF8': '#FFFFFF', '#FBF9F4': '#F1F1EE', '#FAF8F3': '#F1F1EE', '#F7F5EF': '#F1F1EE',
  '#F4F1EA': '#F1F1EE', '#F1EEE7': '#F1F1EE', '#EEEAE1': '#F1F1EE', '#EEE9DD': '#F1F1EE', '#ECE8DF': '#F1F1EE',
  '#EAE6DC': '#F1F1EE', '#ECE6D8': '#E2E2DC', '#E4E0D6': '#E2E2DC', '#E4DFD4': '#E2E2DC', '#E3DED3': '#E2E2DC',
  '#DDD6C6': '#E2E2DC', '#DCD6CA': '#E2E2DC', '#DCD3C0': '#E2E2DC', '#DAD4C8': '#E2E2DC', '#D6D3CB': '#E2E2DC',
  '#D5D0C6': '#E2E2DC', '#E4D5B7': '#E2E2DC', '#CFCAC0': '#D2D2CB', '#C9C6BE': '#D2D2CB',
  // pencil red and yellow -> signal; green -> pass
  '#C2412D': '#FF4A1C', '#A3321F': '#B8330F', '#7A2A1C': '#8A2A0D', '#F6DED6': '#FFE9E2', '#FFF3C4': '#FFE9E2',
  '#C8A04A': '#B8330F', '#2E7D32': '#007A41', '#E6F2E2': '#E3F2EA', '#C9F2CB': '#E3F2EA', '#7FD483': '#3DDC8E',
  '#9EE09F': '#3DDC8E',
};
const LEGACY_RGB = { '30,41,59': '10,10,10', '127,212,131': '61,220,142', '60,40,0': '10,10,10' };
// Old-design pages and their script link to https://sentraix.com/...; on a preview that leaves the preview for the live
// site. Clickable links become root paths. Canonical, og:url and share images stay absolute, as they must.
const ORIGIN_LINK = /(<a\b[^>]*?\shref=")https?:\/\/(?:www\.)?sentraix\.com(\/[^"]*)?"/g;
const localLinks = (html) => html.replace(ORIGIN_LINK, (m, a, p) => `${a}${p || '/'}"`);
const localScriptLinks = (js) => js.replace(/(['"`])https?:\/\/(?:www\.)?sentraix\.com(\/[^'"`]*)?\1/g, (m, q, p) => `${q}${p || '/'}${q}`);
function recolour(text) {
  return text
    .replace(/#[0-9A-Fa-f]{6}\b/g, (h) => LEGACY_PALETTE[h.toUpperCase()] || h)
    .replace(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/g, (m, r, g, b) => {
      const to = LEGACY_RGB[`${r},${g},${b}`];
      return to ? m.replace(/\(\s*\d+\s*,\s*\d+\s*,\s*\d+/, '(' + to) : m;
    });
}

// Old-design pages get the new header and footer, so the menu, Sign in and footer are the same on every page.
// Both designs use the same class names (site-header, nav-trigger, menu, foot...), so the old stylesheet and each
// page's inline <style> lose their rules for those parts, and every old page loads shell.<hash>.css last: the new
// rules, with the new variables and the shared parts (wrap, btn, chip) scoped to the header and footer.
// The old script still runs the menu: it uses the same ids and classes.
const SHELL = /\.(?:site-header|site-footer|nav|nav-items|nav-group|nav-trigger|nav-cta|menu|menu-btn|menu-foot|brand|signin|foot|foot-bottom|fbrand|foot-h|flogo|fli|socials|skip|mcol|mh)(?![\w-])/; // not .dico: old page bodies draw icons with it
const SHELL_SHARED = /^(?:\.wrap|\.btn(?:\.sm)?(?::hover)?|\.btn svg|\.chip(?:\.\w+)?(?: i)?)$/;
// Top-level CSS blocks: { sel, body } for a rule, { at, inner } for an @media block (one level deep is enough here).
function cssBlocks(css) {
  const out = [];
  let i = 0;
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  while (i < css.length) {
    const open = css.indexOf('{', i);
    if (open < 0) break;
    const head = css.slice(i, open).trim();
    let depth = 1, j = open + 1;
    while (j < css.length && depth) { if (css[j] === '{') depth++; else if (css[j] === '}') depth--; j++; }
    const inside = css.slice(open + 1, j - 1);
    if (head.startsWith('@media')) out.push({ at: head, inner: cssBlocks(inside) });
    else out.push({ sel: head, body: inside });
    i = j;
  }
  return out;
}
const cssText = (blocks) => blocks.map((b) => (b.at ? (b.inner.length ? `${b.at}{\n${cssText(b.inner)}}` : '') : `${b.sel}{${b.body}}`)).filter(Boolean).join('\n') + '\n';
// The old stylesheet without its header and footer rules.
function withoutShell(blocks) {
  return blocks.map((b) => {
    if (b.at) return { at: b.at, inner: withoutShell(b.inner) };
    if (b.sel.startsWith('@')) return b;
    const keep = b.sel.split(',').map((s) => s.trim()).filter((s) => !SHELL.test(s));
    return keep.length ? { sel: keep.join(','), body: b.body } : null;
  }).filter(Boolean);
}
// The new stylesheet's header and footer rules, ready to sit after the old stylesheet.
function shellOnly(blocks) {
  return blocks.map((b) => {
    if (b.at) return b.at.startsWith('@media') ? { at: b.at, inner: shellOnly(b.inner) } : null;
    if (b.sel === ':root') return { sel: '.site-header,.site-footer,.skip', body: b.body + ';font-family:var(--font);font-size:17px;line-height:1.6;color:var(--text);text-align:left;-webkit-font-smoothing:antialiased' };
    const sels = b.sel.split(',').map((s) => s.trim()).flatMap((s) => {
      if (SHELL.test(s)) return [s];
      if (SHELL_SHARED.test(s)) return [`.site-header ${s}`, `.site-footer ${s}`];
      return [];
    });
    return sels.length ? { sel: sels.join(','), body: b.body } : null;
  }).filter(Boolean);
}
const SHELL_RESET = `.site-header *,.site-footer *{box-sizing:border-box}
.site-header p,.site-footer p,.site-header b{margin:0}
.site-header img,.site-header svg,.site-footer img,.site-footer svg{max-width:100%;display:block}
.site-header a,.site-footer a{color:inherit}
.site-header button{font-family:inherit}
.site-header :focus-visible,.site-footer :focus-visible{outline:2px solid #0A0A0A;outline-offset:3px;border-radius:4px}
`;
const SHELL_MENUS = `(function(){var t=[].slice.call(document.querySelectorAll('.nav-trigger'));function c(x){t.forEach(function(b){if(b!==x){b.setAttribute('aria-expanded','false');document.getElementById(b.getAttribute('aria-controls')).hidden=true}})}t.forEach(function(b){b.addEventListener('click',function(e){e.stopPropagation();var o=b.getAttribute('aria-expanded')==='true';c(b);b.setAttribute('aria-expanded',String(!o));document.getElementById(b.getAttribute('aria-controls')).hidden=o})});document.addEventListener('click',function(e){if(!e.target.closest('.nav-group'))c()});document.addEventListener('keydown',function(e){if(e.key==='Escape')c()})})();`;
// Which menu item an old-design page sits under.
const sectionOf = (route) => (/^\/(testaix|appaix)/.test(route) ? 'products'
  : /^\/(solutions|use-cases)/.test(route) ? 'teams'
  : /^\/(resources|faq|case-studies)/.test(route) ? 'resources'
  : /^\/(company|security|contact)/.test(route) ? 'company'
  : /^\/pricing/.test(route) ? 'pricing' : '');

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

  // 4. old-design pages, until each is rebuilt in src/pages: recoloured to the brand palette, and the new header and
  //    footer in place of the old header, footer, skip link and announcement ribbon
  const legacyCss = cssText(withoutShell(cssBlocks(recolour(await fs.readFile(path.join(ROOT, 'public', LEGACY_CSS), 'utf8')))));
  const legacyCssPath = `/assets/v2/legacy.${hash(legacyCss)}.css`;
  await write(legacyCssPath.slice(1), legacyCss);
  const shellCss = SHELL_RESET + cssText(shellOnly(cssBlocks(await fs.readFile(path.join(SRC, 'assets', 'site.css'), 'utf8'))));
  const shellCssPath = `/assets/v2/shell.${hash(shellCss)}.css`;
  await write(shellCssPath.slice(1), shellCss);
  for (const js of (await walk(path.join(ROOT, 'public', 'assets', 'js'))).filter((f) => f.endsWith('.js'))) {
    await write(posix(path.relative(path.join(ROOT, 'public'), js)), localScriptLinks(await fs.readFile(js, 'utf8')));
  }
  const built = new Set(pages.map((p) => p.route));
  const legacy = [];
  for (const f of (await walk(path.join(ROOT, 'legacy'))).filter((f) => f.endsWith('.html'))) {
    const rel = path.relative(path.join(ROOT, 'legacy'), f);
    const route = routeOf(rel);
    if (built.has(route)) continue; // rebuilt: the new page wins
    let html = localLinks(recolour(await fs.readFile(f, 'utf8')).replaceAll(LEGACY_CSS, legacyCssPath));
    html = html.replace(/<a class="skip"[^>]*>[^<]*<\/a>\s*/, '').replace(/<div class="ribbon">[\s\S]*?<\/div>\s*/, '')
      .replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/g, (m, a, css, b) => a + cssText(withoutShell(cssBlocks(css))) + b)
      .replace('</head>', `<link rel="stylesheet" href="${shellCssPath}">\n</head>`);
    // A page without the old site script (pricing) has nothing to open the menus: add just that.
    if (!/<script src="\/assets\/js\/site\./.test(html)) html = html.replace('</body>', `<script>${SHELL_MENUS}</script>\n</body>`);
    // Same rule as the new pages: our own pages and the TestAIx app open in the same tab, other sites in a new one.
    // A link to the page itself in a new tab ("Read the full privacy policy" on /privacy) only reopened the page: text.
    html = html.replace(new RegExp(`<a\\b[^>]*\\shref="${route.replace(/[/-]/g, '\\$&')}"[^>]*\\starget="_blank"[^>]*>([^<]*)</a>`, 'g'), '$1')
      .replace(/(<a\b[^>]*\shref="https:\/\/app\.testaix\.sentraix\.com[^"]*")\s+target="_blank"/g, '$1');
    // Positions last: every change above moves them.
    const h0 = html.indexOf('<header class="site-header"');
    const h1 = html.indexOf('</header>', h0);
    const f0 = html.indexOf('<footer class="site-footer"');
    const f1 = html.indexOf('</footer>', f0);
    if (h0 < 0 || h1 < 0 || f0 < 0 || f1 < 0) err(route, 'old-design page without the expected header and footer');
    else {
      html = html.slice(0, h0) + header({ route, section: sectionOf(route) }) + html.slice(h1 + 9, f0)
        + siteFooter(ctx) + html.slice(f1 + 9);
    }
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
