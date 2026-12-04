const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1134, height: 1606 } });
  for (const k of ['A','B','C','D','E']) { await p.goto('file://' + path.resolve(`kart8_alt_${k}.html`)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
    await (await p.$('#k8')).screenshot({ path: `ciktilar/alt_secenek/Yaka_Karti_9x13_${k}.png` }); }
  await b.close(); })();
