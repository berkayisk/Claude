// Matbaa ölçüsü: net 90x130 mm, taşmalı 95x135 mm (2,5 mm taşma), yazı/logo güvenli alanı 80x125 mm (ortalı).
// HTML 1134x1606 (96x136 mm) tuvalde çizilir; her kenardan 6 px kırpılarak 1122x1594 px (95x135 mm @300 dpi) yapılır.
const { chromium } = require('playwright'); const path = require('path');
const K = [['kart8_alt_B2.html', 'Berkay_Isik'], ['kart8_ege.html', 'Ege_Isik']];
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1134, height: 1606 } });
  for (const [h, ad] of K) { await p.goto('file://' + path.resolve(h)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
    await (await p.$('#k8')).screenshot({ path: `ciktilar/baski/_ham_${ad}.png` }); }
  await b.close(); })();
