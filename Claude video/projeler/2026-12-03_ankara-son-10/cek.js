const { chromium } = require('playwright');
const path = require('path');
const boy = { gonderi: { h: 1350, fh: '760px', fp: '62% 45%', ut: '64px', at: '548px' },
              hikaye:  { h: 1920, fh: '1000px', fp: '66% 45%', ut: '210px', at: '800px' } };
(async () => {
  const b = await chromium.launch();
  for (const [ad, v] of Object.entries(boy)) {
    const p = await b.newPage({ viewport: { width: 1080, height: v.h } });
    await p.goto('file://' + path.resolve('gorsel.html'));
    await p.evaluate(v => { const s = document.documentElement.style; s.setProperty('--h', v.h + 'px'); s.setProperty('--fh', v.fh); s.setProperty('--fp', v.fp); s.setProperty('--ut', v.ut); s.setProperty('--at', v.at); }, v);
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
    await p.screenshot({ path: `ciktilar/ankara_son10_${ad}.png` });
  }
  await b.close();
})();
