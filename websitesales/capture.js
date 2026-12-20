// Prerender step, run with the Playwright MCP tool (browser_run_code_unsafe, filename=this file)
// while `node serve.mjs work 8766 spa` runs. Saves every page's rendered <main> to work/captured/.
async (page) => {
  const BASE = 'http://localhost:8766/';
  const errs = [];
  page.on('pageerror', (e) => errs.push(page.url() + ': ' + e.message));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE, { waitUntil: 'load' });
  const keys = await page.evaluate(async () => {
    const keys = Object.keys(window.__SX.PAGES);
    const titles = Object.fromEntries(keys.map((k) => [k, window.__SX.PAGES[k].t]));
    await fetch('/__save', { method: 'POST', body: JSON.stringify({ key: '__routes', keys, aliases: window.__SX.ALIASES, titles }) });
    return keys;
  });
  keys.push('__notfound');
  const bad = [];
  for (const key of keys) {
    await page.goto(BASE + key, { waitUntil: 'load' });
    await page.waitForTimeout(400);
    const r = await page.evaluate(async (key) => {
      const main = document.getElementById('main');
      const hdr = document.getElementById('hdr-main');
      const ld = document.getElementById('ld-page');
      const data = {
        key, title: document.title,
        desc: document.querySelector('meta[name="description"]').getAttribute('content'),
        main: main.innerHTML, hdr: hdr ? hdr.outerHTML : null, ld: ld ? ld.textContent : null,
        product: document.body.dataset.product || null, axPage: document.body.classList.contains('ax-page'),
        h1: main.querySelectorAll('h1').length,
        links: [...new Set([...main.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href')))],
      };
      await fetch('/__save', { method: 'POST', body: JSON.stringify(data) });
      return { key, h1: data.h1 };
    }, key);
    if (r.h1 !== 1) bad.push(r.key + ':' + r.h1);
  }
  return { pages: keys.length, badH1: bad, errs };
}
