# Site plan (for approval)

Menu (12-18): Products (a TestAIx column and an AppAIx column), Teams (TestAIx by team and industry), Resources (Blog, QnA, Customers), Company (About, Partners, Careers, Security, Contact), Pricing. Buttons: TestAIx "Start testing free" and "Book a demo", AppAIx "Become a design partner", plans "Talk to sales", anything else "Talk to us".

One SentrAIx site with two products. Every URL that exists today keeps working: it is rebuilt in place, or it gets a 301.

## Pages

| URL | Page | Today | Plan |
|---|---|---|---|
| `/` | Home: the SentrAIx vision, a short card per product | **Rebuilt** | Done; rewritten 12-18: vision first, product detail only on the product pages |
| `/appaix` | AppAIx | **New** | Done; rewritten 12-10 from the deck and the AppAIx copy doc (design partners). 12-18: "Works with what you already have" (sign-in providers, databases, APIs, files, email, repositories), confirmed by you and built in the development build |
| `/testaix` | TestAIx | **Rebuilt** | Done (12-10). Moved from `/product` on 12-18 (301). Old anchors `#overview`, `#how-it-works`, `#capabilities` kept |
| `/testaix/integrations` (was `/product/integrations`) | TestAIx integrations: CI/CD, CLI, Claude | Old design | Rebuild |
| `/testaix/azure` (was `/product/azure`) | TestAIx on Azure | **Rebuilt** | Done (12-10); TestAIx only since 12-18 (AppAIx deployment is on `/appaix`) |
| `/testaix/governed-autonomy` (was `/product/governed-autonomy`) | TestAIx governed autonomy | Old design | Rebuild as a TestAIx page (decided 12-18) |
| `/pricing` | TestAIx plans | **Rebuilt** | Done (12-18). AppAIx only as one question at the end |
| `/use-cases` | Who TestAIx is for | Old design | Rebuild |
| `/solutions/engineering`, `/solutions/qa`, `/solutions/b2b-saas` | TestAIx by team and industry | Old design | Rebuild |
| `/case-studies` | Customers | Old design | Rebuild |
| `/company` | About SentrAIx | **Rebuilt** | Done (12-18): both products, the principles, the founder |
| `/company/partners` | Partners | Old design | Rebuild |
| `/company/join-the-team` | Careers | Old design | Rebuild |
| `/resources` | Blog index | Old design | Rebuild (type collection) |
| `/resources/*` (3 articles) | Articles | Old design | Rebuild (type article, with dates) |
| `/faq` | QnA | **Rebuilt** | Done (12-18), type faq, sections per topic and an AppAIx section |
| `/security` | Security | **Rebuilt** | Done (12-10): AppAIx section, vulnerability disclosure (`security.txt` points here) |
| `/contact` | Contact form | **Rebuilt** | Done (12-10). `?interest=AppAIx` shows the design-partner version. Netlify form name `contact` unchanged |
| `/privacy`, `/terms`, `/disclaimer` | Legal | Old design | Restyle only; wording is yours or your lawyer's |
| `/subscribe`, `/subscribe-return`, `/testsubscribe*` | Stripe checkout (noindex) | Old design | Restyle last; need the Stripe functions at go-live |
| `/404` | Not found | **Rebuilt** | Done |
| `/design` | Design system | **New**, preview only | Grows with each new part |

## Decisions for you

1. ~~TestAIx URL~~: decided 12-18, TestAIx lives at `/testaix`; every `/product` URL answers 301.
2. **Legal pages.** Privacy, Terms and Responsible use speak only of TestAIx. Do they need AppAIx wording before go-live?
3. **Order.** Next: the old-design pages, each marked as TestAIx where it is (teams, customers, integrations, governed autonomy, blog), then partners and careers.

## Rule: AppAIx claims need a source (decided 12-10)

Every AppAIx claim on the site must be in the AppAIx pre-seed deck (v3), or in copy you have confirmed. Customer logos: CreditLink stays; GoBro is not shown.

## AppAIx copy doc (12-10): left out until you confirm

- **What IT controls**, from the product brief: keys stored encrypted and never shown to builders or AI; limits on AI models, budgets and rate limits; sign-in with Entra ID or Okta and roles; GitHub or Azure DevOps by name; "each environment keeps its own data, settings and connections". The page and `/security` show only the deck-backed lines.
- **Design partners**: the benefit beyond "a direct say in the first release" (pricing?), the time you ask for, whether partners pay, and "one app built with our team".
- **Reply time** ("within [n] business days") and the 30-minute call: the contact page says "we reply by email" and "a call" until you give numbers.
- **A contact email** for the form failure message: it gives the phone number until then.
- **Founder**: no photo; headline is "Who is behind AppAIx" (the doc's "lived the IT queue" was marked to check). LinkedIn link is the one from the old footer.
- **Video**: the hero panel is a recreation, captioned as one. Swap in a 60 to 90 second video of the development build when it exists.
- **"Past releases ready to restore"** (Run step): not in the deck, so the step says "release history and an audit trail".

## At go-live

- The "Powered by Netlify" badge covers text on phones. It comes from Netlify, not from this code: switch it off in the Netlify site settings.
- Search hiding: the production build (sentraix.com URL) already drops `noindex`, the `X-Robots-Tag` header and the block-all robots.txt. Previews keep them.

## Found while checking

- `/.well-known/security.txt`: expiry moved to 2027-12-31 and `Policy:` to `/security` (12-10, live and new). Renew it again before December 2027.
- Free plan wording differs: `site.mjs` and the home page say "Free forever", the old pricing page says "Free trial". `/testaix` says "Free plan". Decided by the rebuilt `/pricing` (12-18): "Free forever" everywhere.
- Old-design pages were cream and navy next to the white new pages. Since 12-10 the build recolours them to the brand palette; their old menu (Teams, Resources, Plans, Login) stays until each is rebuilt. `/pricing` has three `<h1>`s: fix in the rebuild.
- `/appaix` and the AppAIx parts of `/` rewritten from the pre-seed deck (v3) on 12-10. The three figures on `/appaix` are copied from the deck, not checked against the reports.
- The cookie banner (`src/assets/analytics.js`) used the old navy colours; restyled to Ink on 12-10.
- Fonts are TTF (about 90 KB each). WOFF2 would be about half that; worth doing before go-live.


## 2026-12-18: old-design pages rebuilt
Rebuilt in src/pages, each marked as TestAIx where it is about TestAIx: solutions/qa, solutions/engineering, solutions/b2b-saas, use-cases (Teams hub, #everyone), testaix/integrations, testaix/governed-autonomy, case-studies, resources (blog) and its 3 articles (published 2026-11-05), company/partners, company/join-the-team. Still old design on purpose: privacy, terms, disclaimer, subscribe, subscribe-return, testsubscribe, testsubscribe-return. CI/CD, CLI and MCP are stated as Team and Enterprise (plan feature ciCd: team + standard in the product).
