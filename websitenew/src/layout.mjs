// Page shell: <head> with all SEO tags and structured data, header, footer.
// Every page in src/pages goes through render(); a change here changes every page.
import { site, nav, footer, legal, products } from './site.mjs';

export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const abs = (p) => (/^https?:/.test(p) ? p : site.origin + p);
const chev = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

// ---------- structured data ----------
function graph(page, crumbs) {
  const url = abs(page.route);
  const org = {
    '@type': 'Organization', '@id': site.origin + '/#organization', name: site.name, url: site.origin,
    logo: { '@type': 'ImageObject', url: abs(site.logo), width: 512, height: 512 },
    address: { '@type': 'PostalAddress', ...site.address }, sameAs: site.sameAs,
  };
  const web = { '@type': 'WebSite', '@id': site.origin + '/#website', name: site.name, url: site.origin, publisher: { '@id': org['@id'] }, inLanguage: 'en' };
  const pageType = { faq: 'FAQPage', collection: 'CollectionPage', contact: 'ContactPage', about: 'AboutPage' }[page.type] || 'WebPage';
  const webpage = {
    '@type': pageType, '@id': url + '#webpage', url, name: page.title, description: page.description,
    isPartOf: { '@id': web['@id'] }, inLanguage: 'en', dateModified: page.updated,
  };
  const g = [org, web, webpage];
  if (crumbs.length > 1) {
    const bc = { '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.route) })) };
    webpage.breadcrumb = { '@id': bc['@id'] };
    g.push(bc);
  }
  for (const key of page.schema) {
    if (products[key]) { g.push(products[key]); webpage.about = { '@id': products[key]['@id'] }; }
  }
  if (page.type === 'article') {
    g.push({
      '@type': 'Article', '@id': url + '#article', headline: page.title, description: page.description,
      datePublished: page.published || page.updated, dateModified: page.updated, mainEntityOfPage: { '@id': webpage['@id'] },
      author: { '@id': org['@id'] }, publisher: { '@id': org['@id'] }, image: abs(page.image?.src || site.ogImage.src),
    });
  }
  if (page.faq?.length) {
    webpage.mainEntity = page.faq.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a } }));
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': g }, null, 1).replace(/</g, '\\u003c');
}

// ---------- head ----------
function head(page, crumbs, ctx) {
  const url = abs(page.route);
  const img = page.image || site.ogImage;
  const robots = ctx.production && !page.noindex ? 'index, follow, max-image-preview:large' : 'noindex, nofollow';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="${site.themeColor}">
<meta property="og:site_name" content="${site.name}">
<meta property="og:locale" content="${site.locale}">
<meta property="og:type" content="${page.type === 'article' ? 'article' : 'website'}">
<meta property="og:title" content="${esc(page.ogTitle || page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${abs(img.src)}">
<meta property="og:image:width" content="${img.width}">
<meta property="og:image:height" content="${img.height}">
<meta property="og:image:alt" content="${esc(img.alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@SentrAIx">
<meta name="twitter:title" content="${esc(page.ogTitle || page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="twitter:image" content="${abs(img.src)}">
<link rel="icon" href="/assets/images/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/images/favicon.png" type="image/png" sizes="any">
<link rel="apple-touch-icon" href="/assets/images/sentraix-logo-512.png">
<link rel="preload" href="/assets/fonts/manrope-400.ttf" as="font" type="font/ttf" crossorigin>
<link rel="preload" href="/assets/fonts/manrope-700.ttf" as="font" type="font/ttf" crossorigin>
<script>document.documentElement.className='js'</script>
<link rel="stylesheet" href="${ctx.asset('site.css')}">
<script type="application/ld+json">${graph(page, crumbs)}</script>
${ctx.production ? `<script src="${ctx.asset('analytics.js')}" defer></script>\n` : ''}</head>`;
}

// ---------- header ----------
// Also put on the old-design pages by build.mjs, so the menu is the same on every page.
export function header(page) {
  const items = nav.map((n) => {
    const current = page.section === n.id ? ' aria-current="page"' : '';
    if (n.href) return `<a href="${n.href}"${current}>${esc(n.label)}</a>`;
    const card = (it) => `<a href="${it.href}"${it.href === page.route ? ' aria-current="page"' : ''}><b>${esc(it.title)}${it.chip ? ` <span class="chip ${it.chip[0]}"><i></i>${esc(it.chip[1])}</span>` : ''}</b><span>${esc(it.text)}</span></a>`;
    let links;
    if (n.columns) {
      // one column per product: the product card, then links into its page
      links = n.columns.map((c) => `<div class="menu-col">${card(c)}<div class="menu-sub">${c.links.map(([h, t]) => `<a href="${h}">${esc(t)}</a>`).join('')}</div></div>`).join('\n          ');
    } else if (n.groups) {
      links = n.groups.map((g) => `<div class="menu-col"><p class="menu-label">${esc(g.label)}</p>${g.items.map(card).join('')}</div>`).join('\n          ');
    } else {
      links = n.items.map(card).join('\n          ');
    }
    const foot = n.foot ? `\n          <div class="menu-foot">${n.foot.map((f) => `<a href="${f.href}">${esc(f.label)}</a>`).join('')}</div>` : '';
    return `<div class="nav-group">
        <button class="nav-trigger" type="button" aria-expanded="false" aria-controls="m-${n.id}"${page.section === n.id ? ' data-current' : ''}>${esc(n.label)} ${chev}</button>
        <div class="menu${n.wide ? '' : ' narrow'}" id="m-${n.id}" hidden>
          ${links}${foot}
        </div>
      </div>`;
  }).join('\n      ');
  const cta = page.cta || ['/contact', 'Talk to us'];
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <nav class="wrap nav" aria-label="Main">
    <a class="brand" href="/" aria-label="SentrAIx home"><img src="/assets/images/sentraix-logo.svg" alt="SentrAIx" width="112" height="32"></a>
    <div class="nav-items" id="nav-items">
      ${items}
    </div>
    <div class="nav-cta">
      <a class="signin" href="${site.signIn}" rel="noopener">Sign in</a>
      <a class="btn sm" href="${cta[0]}">${esc(cta[1])}</a>
    </div>
    <button class="menu-btn" id="menu-btn" type="button" aria-expanded="false" aria-controls="nav-items">Menu</button>
  </nav>
</header>`;
}

// ---------- breadcrumbs (visible) ----------
function breadcrumbs(crumbs) {
  if (crumbs.length < 2) return '';
  const li = crumbs.map((c, i) => (i === crumbs.length - 1 ? `<li aria-current="page">${esc(c.name)}</li>` : `<li><a href="${c.route}">${esc(c.name)}</a></li>`)).join('');
  return `<nav class="crumbs wrap" aria-label="Breadcrumb"><ol>${li}</ol></nav>\n`;
}

// ---------- footer ----------
// Also put on the old-design pages by build.mjs. Keep id="year": the old pages' script writes the year into it.
export function siteFooter(ctx) {
  const cols = footer.map((c) => `<div><p class="foot-h">${esc(c.title)}</p>${c.links.map(([h, t]) => `<a href="${h}">${esc(t)}</a>`).join('')}</div>`).join('\n    ');
  return `<footer class="site-footer"><div class="wrap">
  <div class="foot">
    <div class="fbrand">
      <img src="/assets/images/sentraix-logo.svg" alt="SentrAIx" width="112" height="32" loading="lazy">
      <p>${esc(site.tagline)}</p>
      <div class="socials">
        <a href="https://www.linkedin.com/company/sentraix/" target="_blank" rel="noopener" aria-label="SentrAIx on LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg></a>
        <a href="https://twitter.com/SentrAIx" target="_blank" rel="noopener" aria-label="SentrAIx on X"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg></a>
        <a href="https://www.youtube.com/@SentrAIxllc" target="_blank" rel="noopener" aria-label="SentrAIx on YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6z"/></svg></a>
      </div>
    </div>
    ${cols}
  </div>
  <div class="foot-bottom"><span>&copy; <span id="year">${ctx.year}</span> SentrAIx, Aurora, Illinois. U.S. patent pending.</span>
    <nav aria-label="Legal">${legal.map(([h, t]) => `<a href="${h}">${esc(t)}</a>`).join('')}</nav></div>
</div></footer>`;
}

function foot(ctx) {
  return `${siteFooter(ctx)}
<script src="${ctx.asset('site.js')}" defer></script>
</body>
</html>
`;
}

export function render(page, crumbs, ctx) {
  return `${head(page, crumbs, ctx)}
<body>
${header(page)}

<main id="main" tabindex="-1">
${page.breadcrumbs ? breadcrumbs(crumbs) : ''}${page.body.trim()}
</main>

${foot(ctx)}`;
}
