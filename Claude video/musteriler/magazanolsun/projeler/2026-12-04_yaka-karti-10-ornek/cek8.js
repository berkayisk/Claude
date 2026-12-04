const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1134, height: 1606 } });
  await p.goto('file://' + path.resolve('kart8_9x13.html')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  await (await p.$('#k8')).screenshot({ path: 'ciktilar/Yaka_Karti_Berkay_Isik_9x13.png' }); await b.close(); })();
