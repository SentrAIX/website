# websitesales

The sales team's single-file site (`source/Sentraix_Website_v11_1_aligned.html`, hash routes like `#/pricing`)
turned into a static site with one real page per URL. Same look, colours, menus, tools and wording as the source.

## Build

```
node build.mjs prepare             # source -> work/ (assets/site.css, assets/site.js, assets/img/*, shell)
node serve.mjs work 8766 spa       # in a second terminal
# run capture.js with the Playwright MCP tool (browser_run_code_unsafe, filename=capture.js)
#   -> work/captured/<page>.json, one per page, plus __routes.json
# stop the server
node build.mjs assemble            # work/captured -> dist/
node serve.mjs dist 8766           # preview at http://localhost:8766/
```

## What the build changes from the source

- `#/x` routes become `/x` pages (`dist/x.html`); old `#/x` links redirect in the browser; the source's aliases become 301s in `_redirects`.
- Every page gets its own title, description, canonical URL, Open Graph tags and BreadcrumbList JSON-LD; the home page gets Organization; FAQ pages keep their FAQPage JSON-LD. The rendered content is in the HTML, so it reads without JavaScript.
- One h1 per page: later h1s become `h2.xh1`, styled exactly like h1 by copied CSS rules.
- Embedded images and fonts are pulled out to `assets/img/`.
- Left out: competitor pages (`/compare`, `/vs/<competitor>`, `/appaix/vs-lovable`, `/appaix/vs-emergent`), their menu links, and the side-by-side competitor sections on `/testaix` and `/appaix`. `/vs/playwright` and `/vs/manual-qa-contractor` stay.
- Preview build: `noindex` on every page, `X-Robots-Tag` in `_headers`, `robots.txt` disallows all. Set `PRODUCTION = true` in build.mjs to go live.

## Not done yet

- Claims are the sales site's wording, unchecked. They get verified, and our wording from websitenew applied, later.
- `/appaix/fit-check` still names Lovable and Emergent in its questions and answer.
