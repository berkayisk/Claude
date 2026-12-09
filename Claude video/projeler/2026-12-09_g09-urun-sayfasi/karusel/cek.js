const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.goto('file://' + __dirname + '/karusel.html'); await p.waitForTimeout(800);
  const s = await p.$$('section');
  for (let i = 0; i < s.length; i++) await s[i].screenshot({ path: __dirname + `/../ciktilar/k${String(i + 1).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 92 });
  await b.close(); console.log(s.length);
})();
