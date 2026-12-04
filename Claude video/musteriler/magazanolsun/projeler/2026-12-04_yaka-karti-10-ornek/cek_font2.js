const { chromium } = require('playwright'); const path = require('path');
const F = [["Poppins (şu an)", null, 900], ["Montserrat ExtraBold", "Montserrat.ttf", 800], ["Montserrat Black", "Montserrat.ttf", 900], ["Montserrat Bold", "Montserrat.ttf", 700]];
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1134, height: 1606 } });
  for (let i = 0; i < F.length; i++) {
    const [ad, dosya, w] = F[i];
    await p.goto('file://' + path.resolve('kart8_alt_B2.html')); await p.evaluate(() => document.fonts.ready);
    await p.evaluate(async ([dosya, w]) => {
      const el = document.querySelector('.ad'); el.style.display = 'inline-block';
      const hedef = el.getBoundingClientRect().width;
      if (dosya) {
        const f = new FontFace('OV', `url(girdiler/fonts/oval/${dosya})`, { weight: '100 1000' }); await f.load(); document.fonts.add(f);
        el.style.fontFamily = 'OV'; el.style.fontWeight = w; el.querySelector('b').style.fontWeight = w;
        let fs = parseFloat(getComputedStyle(el).fontSize);
        for (let k = 0; k < 3; k++) { fs *= hedef / el.getBoundingClientRect().width; el.style.fontSize = fs + 'px'; }
      }
    }, [dosya, w]);
    await p.waitForTimeout(300);
    await (await p.$('#k8')).screenshot({ path: `ciktilar/font_secenek/mont_${i}.png` });
  }
  await b.close(); })();
