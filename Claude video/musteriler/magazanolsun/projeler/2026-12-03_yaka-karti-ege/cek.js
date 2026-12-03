const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1252, height: 1724 }, deviceScaleFactor: 1 });
  await p.goto('file://' + process.cwd() + '/kart.html');
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  await p.screenshot({ path: 'ciktilar/Yaka_Karti_Ege_Isik.png' });
  await b.close();
})();
