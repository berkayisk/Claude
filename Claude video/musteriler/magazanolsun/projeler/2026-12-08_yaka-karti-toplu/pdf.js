// HTML → RGB vektör PDF (95x135 mm, Ege CMYK PDF'iyle aynı yol)
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  const sec = process.argv.slice(2);
  for (const f of fs.readdirSync('kisisel/html').sort()) { if (sec.length && !sec.some(s => f.startsWith(s))) continue;
    await p.goto('file://' + path.resolve('kisisel/html/' + f)); await p.waitForFunction(() => document.body.dataset.hazir); await p.waitForTimeout(200);
    await p.pdf({ path: 'kisisel/pdf_rgb/' + f.replace('.html', '.pdf'), width: '95mm', height: '135mm', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 }, pageRanges: '1' }); }
  await b.close(); })();
