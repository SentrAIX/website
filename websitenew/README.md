# SentrAIx website (new design)

The next sentraix.com. Static HTML built by `build.mjs` (Node 18+, no dependencies) into `dist/`.
Netlify builds it with the settings in `netlify.toml` (base directory `websitenew`).

```
node build.mjs                 # preview build: noindex everywhere, analytics off
node build.mjs --production    # what sentraix.com will get
```

The build fails when a page breaks a rule below. Warnings are printed but do not fail it.

## Layout

| Path | What it is |
|---|---|
| `src/site.mjs` | Origin, navigation, footer, company and product facts, structured data for TestAIx and AppAIx |
| `src/layout.mjs` | The page shell: `<head>` (SEO tags, structured data), header, breadcrumbs, footer |
| `src/pages/**.html` | One file per page: front matter, then the page content only. The path is the URL (`company/partners.html` → `/company/partners`) |
| `src/assets/` | `site.css`, `site.js`, `analytics.js`; copied to `/assets/v2/` with a content hash in the name |
| `src/redirects.txt` | Retired and renamed URLs. Never delete a line; add one whenever a URL changes |
| `public/` | Copied as is: fonts, images, downloads, `.well-known` |
| `legacy/` | Old-design pages, served until each is rebuilt in `src/pages`. A page in `src/pages` with the same URL replaces it. The build recolours them to the brand palette (`LEGACY_PALETTE` in `build.mjs`) and hides the old ribbon; the files themselves are not changed |
| `tools/og-image.html` | Source of the share image `public/assets/images/og-sentraix.png` (1200×630) |

## Adding or rebuilding a page

1. Create `src/pages/<url>.html`. Start from a page of the same kind and use the parts on `/design` (preview only).
2. Front matter:

```
---
title: TestAIx | AI end-to-end testing for web apps | SentrAIx
description: 70 to 160 characters saying what the reader gets from this page.
name: TestAIx                 # breadcrumb name (all pages except home)
section: products             # highlights a top navigation item: products, company, pricing, resources, contact
updated: 2026-12-10           # date of the last real content change; goes into the sitemap
schema: testaix               # optional: testaix, appaix (product structured data)
type: page                    # optional: page, article, faq, collection, contact, about
published: 2026-11-05         # articles only
cta: /contact | Talk to us    # optional: header button
image: /assets/images/x.png | 1200 | 630 | Alt text   # optional share image
breadcrumbs: true             # optional: show breadcrumbs on the page
noindex: true                 # optional: keep out of search and the sitemap
draft: true                   # optional: preview builds only
---
```

3. FAQ pages: write each question as `<details class="qa"><summary>Question</summary><div>Answer</div></details>`. The FAQ structured data is built from them.
4. If the old page had a different URL, add `old-url new-url 301!` to `src/redirects.txt`.
5. Run `node build.mjs`, fix every error, look at the page on the preview at desktop and phone width.

## Rules the build enforces

- Title 15 to 65 characters (aim for 60 or fewer) and unique; description 70 to 165 characters and unique.
- Exactly one `<h1>`; headings do not skip levels (warning).
- `updated` date and breadcrumb `name` present.
- Every internal link is a root path without `.html` and points at a page, a file or a redirect; anchors exist.
- Every image has `alt` (empty when decorative) and `width`/`height` (warning).
- Structured data is valid JSON; the share image exists; no `noindex` on an indexable page in production.

## What every page gets from the layout

Canonical URL on https://sentraix.com, robots meta, Open Graph and Twitter cards, favicon and touch icon,
font preload, hashed CSS/JS, and one JSON-LD graph: Organization, WebSite, WebPage (or FAQPage, ContactPage, ...),
BreadcrumbList, and the product or Article where the front matter asks for it.
The build also writes `sitemap.xml`, `robots.txt`, `_headers` (security headers, caching) and `_redirects`
(`/page.html → /page` for every page, plus `src/redirects.txt`).

## Preview and production

The callingsentraix Netlify site builds previews: every page carries `noindex`, `robots.txt` disallows all,
the `X-Robots-Tag: noindex` header is set and analytics is a stub. A Netlify production deploy whose site URL is
https://sentraix.com builds for production: indexable pages, the real robots.txt and Google Analytics with the consent banner.
The repo root's `_redirects` answers 404 for `/websitenew/*` on the live site.

## Going live (later, not yet)

1. Every page in `legacy/` rebuilt, or deliberately kept.
2. The Stripe functions (`/netlify/functions` at the repo root) moved to `websitenew/netlify/functions`, and `subscribe*` pages checked end to end.
3. The live Netlify site's base directory changed to `websitenew`; the domain stays on that site.
4. After the switch: submit `https://sentraix.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools, and spot-check old URLs for 301s.
