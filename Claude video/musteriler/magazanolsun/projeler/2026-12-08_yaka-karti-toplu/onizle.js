// HTML kartlardan hızlı önizleme (1x) — kisisel/onizleme/NN.png
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1134, height: 1606 } });
  fs.mkdirSync('kisisel/onizleme', { recursive: true });
  const sec = process.argv.slice(2);
  for (const f of fs.readdirSync('kisisel/html').sort()) { if (sec.length && !sec.some(s => f.startsWith(s))) continue;
    await p.goto('file://' + path.resolve('kisisel/html/' + f)); await p.waitForFunction(() => document.body.dataset.hazir); await p.waitForTimeout(150);
    await p.evaluate(() => { const k = document.getElementById('k8'); k.style.transform = 'none'; document.documentElement.style.width = document.body.style.width = '1134px'; document.documentElement.style.height = document.body.style.height = '1606px'; });
    await (await p.$('#k8')).screenshot({ path: 'kisisel/onizleme/' + f.replace('.html', '.png') }); }
  await b.close(); })();
