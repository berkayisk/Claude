const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1252, height: 1724 } });
  await p.goto('file://' + path.resolve('kartlar.html')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  for (let i = 1; i <= 10; i++) await (await p.$('#k' + i)).screenshot({ path: `ciktilar/Ornek_${String(i).padStart(2, '0')}.png` });
  await b.close(); })();
