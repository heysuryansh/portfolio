// Renders each case page into Behance-sized image modules.
// Usage: from the repo root, run `python3 -m http.server 8811` in one terminal,
// then `node tools/behance.js raven-ui near-miss-reporting raven-copilot studio`.
// Output goes to behance-exports/<page>/modules (ignored by git).
const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');
(async () => {
  const b = await puppeteer.launch();
  const pages = process.argv.slice(2);
  for (const s of pages) {
    const pg = await b.newPage();
    await pg.setViewport({ width: 1400, height: 1000, deviceScaleFactor: 2 });
    await pg.goto('http://localhost:8811/work/' + s + '.html', { waitUntil: 'networkidle0', timeout: 60000 });
    await new Promise(r => setTimeout(r, 2500));
    const n = await pg.evaluate(() => {
      document.querySelectorAll('.mnav,header,nav').forEach(e => (e.style.display = 'none'));
      document.querySelectorAll('[style*="top:20px"][style*="height:54px"]').forEach(e => (e.style.display = 'none'));
      let main = document.querySelector('main');
      while (main.children.length === 1) main = main.firstElementChild;
      let els = [];
      for (const c of main.children) {
        if (c.children.length > 2 && c.tagName === 'DIV' && !c.matches('section')) els.push(...c.children);
        else els.push(c);
      }
      els = els.filter(e => e.getBoundingClientRect().height > 60);
      els.pop(); // drop the next-case and footer block
      els.forEach((e, i) => e.setAttribute('data-bh', i));
      return els.length;
    });
    const dir = path.join('behance-exports', s, 'modules');
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    let k = 0;
    for (let i = 0; i < n; i++) {
      const el = await pg.$(`[data-bh="${i}"]`);
      const bb = await el.boundingBox();
      if (!bb || bb.height < 60) continue;
      await el.screenshot({ path: path.join(dir, String(++k).padStart(2, '0') + '.png') });
    }
    console.log(s + ': ' + k + ' modules');
    await pg.close();
  }
  await b.close();
})();
