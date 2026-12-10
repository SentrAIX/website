# Site plan (for approval)

One SentrAIx site with two products. Every URL that exists today keeps working: it is rebuilt in place, or it gets a 301.

## Pages

| URL | Page | Today | Plan |
|---|---|---|---|
| `/` | Home: SentrAIx, TestAIx and AppAIx | **Rebuilt** | Done |
| `/appaix` | AppAIx | **New** | Done |
| `/product` | TestAIx | **Rebuilt** | Done (12-10). Old anchors `#overview`, `#how-it-works`, `#capabilities` kept |
| `/product/integrations` | TestAIx integrations: CI/CD, CLI, Claude | Old design | Rebuild |
| `/product/azure` | Azure deployment | Old design | Rebuild as SentrAIx-wide (TestAIx today, AppAIx next) |
| `/product/governed-autonomy` | Governed autonomy | Old design | Rebuild as SentrAIx-wide: it is the rule behind both products |
| `/pricing` | TestAIx plans | Old design | Rebuild; AppAIx shown as "early access, talk to us" |
| `/use-cases` | Who TestAIx is for | Old design | Rebuild |
| `/solutions/engineering`, `/solutions/qa`, `/solutions/b2b-saas` | TestAIx by team and industry | Old design | Rebuild |
| `/case-studies` | Customers | Old design | Rebuild |
| `/company` | About SentrAIx | Old design | Rebuild; two products, the principles |
| `/company/partners` | Partners | Old design | Rebuild |
| `/company/join-the-team` | Careers | Old design | Rebuild |
| `/resources` | Blog index | Old design | Rebuild (type collection) |
| `/resources/*` (3 articles) | Articles | Old design | Rebuild (type article, with dates) |
| `/faq` | QnA | Old design | Rebuild (type faq); add an AppAIx section |
| `/security` | Security | Old design | Rebuild |
| `/contact` | Contact form | Old design (AppAIx option added) | Rebuild |
| `/privacy`, `/terms`, `/disclaimer` | Legal | Old design | Restyle only; wording is yours or your lawyer's |
| `/subscribe`, `/subscribe-return`, `/testsubscribe*` | Stripe checkout (noindex) | Old design | Restyle last; need the Stripe functions at go-live |
| `/404` | Not found | **Rebuilt** | Done |
| `/design` | Design system | **New**, preview only | Grows with each new part |

## Decisions for you

1. **TestAIx URL.** Keep `/product` (recommended: it has the search history and links) or move it to `/testaix` with a 301.
2. **Legal pages.** Privacy, Terms and Responsible use speak only of TestAIx. Do they need AppAIx wording before go-live?
3. **Order.** Recommended: `/product`, `/pricing`, `/contact`, `/company`, `/faq`, then the rest.

## Found while checking

- `/.well-known/security.txt`: expiry moved to 2027-12-31 and `Policy:` to `/security` (12-10, live and new). Renew it again before December 2027.
- Free plan wording differs: `site.mjs` and the home page say "Free forever", the old pricing page says "Free trial". `/product` says "Free plan" until you pick one; fix it on all pages when `/pricing` is rebuilt.
- The cookie banner (`src/assets/analytics.js`) used the old navy colours; restyled to Ink on 12-10.
- Fonts are TTF (about 90 KB each). WOFF2 would be about half that; worth doing before go-live.
