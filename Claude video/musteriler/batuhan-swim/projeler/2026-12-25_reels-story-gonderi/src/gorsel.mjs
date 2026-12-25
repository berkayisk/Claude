// node gorsel.mjs <g klasörü> : kapaklar, story'ler, gönderiler → <g>/out
import { createRequire } from "module"; import fs from "fs";
const { chromium } = createRequire("/opt/")("playwright");
const G = process.argv[2], sadece = process.argv[3];
const FN = "/home/user/Claude/Claude video/node_modules/@fontsource/montserrat/files/";
const css = [700, 800, 900].flatMap((w) => ["latin", "latin-ext"].map((s) => `@font-face{font-family:M;font-weight:${w};src:url("file://${FN}montserrat-${s}-${w}-normal.woff2");unicode-range:${s === "latin" ? "U+0000-00FF,U+0131,U+2000-206F,U+20AC" : "U+0100-0130,U+0132-02FF,U+1E00-1EFF"}}`)).join("") + `
*{margin:0;box-sizing:border-box}body{font-family:M,'Noto Color Emoji';color:#fff;position:relative;overflow:hidden;background:#062B3F}
.f{position:absolute;inset:0;background-size:cover}.g{position:absolute;left:0;right:0}
.k{position:absolute;left:60px;right:60px;text-align:center;font-weight:900;line-height:1.06;letter-spacing:-2px}
.ko{-webkit-text-stroke:16px #062B3F;paint-order:stroke fill;filter:drop-shadow(0 8px 20px rgba(0,0,0,.35))}
.e{-webkit-text-stroke:0;letter-spacing:0}.h{display:inline-block;background:#FFD60A;color:#062B3F;font-weight:900;border-radius:20px;padding:12px 34px}
.p{position:absolute;left:70px;right:70px;font-weight:700;line-height:1.32}
.kart{background:rgba(6,43,63,.9);border-radius:34px;padding:38px 44px}.no{position:absolute;font-weight:900;color:#FFD60A}`;
const e = (t) => t.replace(/\p{Extended_Pictographic}\uFE0F?/gu, (m) => `<span class=e>${m}</span>`).replace(/\n/g, "<br>");
// foto: dosya, kadraj (background-position), zoom
const F = (f, pos = "50% 50%", z = 1) => `<div class=f style="background-image:url('file://${G}/foto/${f}.jpg');background-position:${pos};transform:scale(${z});transform-origin:${pos}"></div>`;
const ust = (h = 900) => `<div class=g style="top:0;height:${h}px;background:linear-gradient(#062B3Ff0,#062B3F99 55%,transparent)"></div>`;
const alt = (h = 900) => `<div class=g style="bottom:0;height:${h}px;background:linear-gradient(transparent,#062B3Fd9 45%,#062B3F)"></div>`;
const imza = (t = "@batuhan.swim97") => `<div class=k style="bottom:46px;font-size:30px;font-weight:800;letter-spacing:0;opacity:.85">${t}</div>`;
const J = {};
// ---- Reels kapakları (ızgara 3:4 görünür alan: y 240–1680)
const kapak = (id, foto, pos, z, satir, vurgu, y = 330) => (J["kapak/" + id] = [1080, 1920, F(foto, pos, z) + `<div class="k ko" style="top:${y}px;font-size:128px">${e(satir)}</div><div class=k style="top:${y + 128 * 1.06 * satir.split("\n").length + 34}px;font-size:58px;letter-spacing:-1px"><span class=h style="transform:rotate(-3deg)">${e(vurgu)}</span></div>`]);
kapak("1_suda-siparis", "6806_3.2", "48% 78%", 1.55, "Suda\nsipariş", "yola çıktı 🥤");
kapak("2_gunluk-rutin-2", "6834_0.9", "50% 50%", 1, "Günlük\nrutin", "bölüm 2 🐥", 252);
kapak("3_atlar-mi", "6831_4.75", "60% 62%", 1.3, "Atlar mı?", "atlamaz mı? 🤔");
kapak("4_havuz-basketbolu", "6812_2.35", "50% 40%", 1, "Son atış", "havuz basketbolu 🏀", 1020);
kapak("5_pipet-yontemi", "6807_8.6", "50% 50%", 1, "Pipet\nyöntemi", "suda nefes 🥤", 1180);
kapak("6_bardak-testi", "6822_8", "42% 58%", 1.45, "Bardak\ntesti", "kıpırdayan kaybeder", 1190);
kapak("7_onemli-toplanti", "6830_9.3", "50% 36%", 1.2, "Önemli\ntoplantı", "ders öncesi 🤝", 1010);
kapak("8_oyun-saniyorsunuz", "6832_33.6", "55% 60%", 1.15, "Oyun mu\nders mi?", "ikisi de 😄");
kapak("9_yeni-transfer", "6800_0.2", "38% 86%", 1.9, "Yeni\ntransfer", "sarı bone 🏐");
kapak("10_el-ele", "6850_15.6", "42% 60%", 1.1, "Bunu\nunutacak mı?", "el ele 💙", 1130);
kapak("11_kopekbaligi-belgeseli", "6807_4.4", "55% 50%", 1.05, "Köpekbalığı\nbelgeseli", "Ankara, havuz kenarı 🎥", 1100);
kapak("12_firlatma", "6832_33.35", "55% 60%", 1.15, "3, 2, 1…\nfırlatma!", "görev: kaydırak 🚀", 1200);
// ---- Story
const S = (id, ic) => (J["story/" + id] = [1080, 1920, ic]);
const bas = (y, t, s = 104) => `<div class="k ko" style="top:${y}px;font-size:${s}px">${e(t)}</div>`;
S("01_anket_atlar-mi", F("6831_3.2", "55% 60%", 1.3) + bas(290, "Sence\natlar mı?"));
S("02_anket_hangi-oyun", `<div style="position:absolute;inset:0 0 50% 0;overflow:hidden">${F("6812_2.35", "50% 14%")}</div><div style="position:absolute;inset:50% 0 0 0;overflow:hidden;border-top:10px solid #fff">${F("6822_8", "50% 48%", 1.15)}</div>` + `<div class=k style="top:905px;font-size:64px;z-index:3"><span class=h>Hangisini oynarsın?</span></div><div class="k ko" style="top:770px;font-size:76px">${e("🏀 Basket")}</div><div class="k ko" style="top:1090px;font-size:76px">${e("🥤 Bardak")}</div>`);
S("03_soru-kutusu", F("6805_10", "50% 62%") + ust(1000) + bas(290, "Yüzmeyle ilgili\nne merak\nediyorsun?", 100));
S("04_yeni-reels", F("6806_4.75", "42% 66%", 1.4) + bas(290, "Teslimatta\nküçük bir kaza\noldu 😂", 100));
const oc = (id, foto, pos, z, b, ic, gy = 800) => S(id, F(foto, pos, z) + ust(720) + `<div class=g style="bottom:0;height:900px;background:linear-gradient(transparent,#062B3Fb0)"></div>` + `<div class=k style="top:280px;font-size:92px">${e(b)}</div><div class="p" style="top:${gy}px;font-size:46px">${ic}</div>`);
const satir = (a, b) => `<div class=kart style="margin-bottom:24px"><div style="font-weight:900;font-size:52px;color:#FFD60A;line-height:1.15;margin-bottom:8px">${e(a)}</div>${e(b)}</div>`;
oc("05_hoca-kim", "6850_15", "42% 60%", 1.25, "Merhaba,\nben Batuhan Hoca", satir("3. Kademe Yüzme Antrenörü", "Ankara Üniversitesi Spor Bilimleri") + satir("Ankara", "Çocuk ve yetişkin yüzme dersleri"), 1080);
oc("06_ders-nasil", "6803_9", "45% 62%", 1.4, "Dersler nasıl\nişliyor?", satir("1. Suya alışma", "Oyunla başlıyoruz, zorlama yok.") + satir("2. Nefes", "Önce bardakta, sonra havuzda.") + satir("3. Yüzme", "Denge, ayak vuruşu, kulaç."), 830);
oc("07_ne-getirilir", "6801_1.6", "50% 55%", 1.1, "İlk derse\nne getirilir?", `<div class=kart style="font-size:56px;font-weight:800;line-height:1.62">${e("🩱 Mayo\n🏊 Bone\n🥽 Yüzücü gözlüğü\n🧖 Havlu ya da bornoz\n🩴 Kaymayan terlik")}</div>`, 900);
oc("08_sik-sorulanlar", "6841_7.5", "70% 50%", 1.2, "Sık sorulanlar", satir("Çocuğum sudan korkuyor, olur mu?", "Olur. Önce suya alıştırıyoruz.") + satir("Yetişkinler de öğrenebilir mi?", "Evet, yetişkin dersleri de var.") + satir("Bire bir ders var mı?", "Evet, özel ve grup dersi veriyoruz."), 790);
oc("09_ozel-grup", "6804_6", "50% 60%", 1.5, "Özel ders mi,\ngrup dersi mi?", satir("Özel ders", "Hoca sadece seninle. Tempo sana göre.") + satir("Grup dersi", "Arkadaşlarla birlikte, daha hareketli."), 980);
oc("10_kayit", "6815_5.9", "40% 30%", 1.2, "Kayıt nasıl\noluyor?", satir("1. DM'den “YÜZME” yaz", "Kimin için olduğunu ve yaşını ekle.") + satir("2. Konuşalım", "Uygun gün ve dersi birlikte seçelim.") + satir("3. Havuzda görüşürüz", "Çantanı hazırla, gerisi bizde."), 850);
// ---- Gönderiler 1080x1350
const P = (id, ic) => (J["gonderi/" + id] = [1080, 1350, ic]);
const slayt = (kl, n, foto, pos, z, b, m) => P(`${kl}/${n}`, F(foto, pos, z) + alt(760) + `<div class=no style="left:70px;bottom:${m.includes("\n") ? 392 : 340}px;font-size:120px;line-height:1">${n - 1}</div><div style="position:absolute;left:70px;right:70px;bottom:120px;height:${m.includes("\n") ? 250 : 200}px"><div style="font-weight:900;font-size:70px;letter-spacing:-1.5px;line-height:1.1;margin-bottom:14px">${e(b)}</div><div style="font-weight:700;font-size:42px;line-height:1.3">${e(m)}</div></div>` + imza());
const kap = (kl, foto, pos, z, b, v) => P(`${kl}/1`, F(foto, pos, z) + alt(900) + `<div class=k style="bottom:250px;font-size:90px">${e(b)}</div><div class=k style="bottom:125px;font-size:44px;letter-spacing:0"><span class=h>${e(v)}</span></div>` + imza());
const son = (kl, n, foto, pos, z, b, m) => P(`${kl}/${n}`, F(foto, pos, z) + alt(1000) + `<div class=k style="bottom:400px;font-size:84px">${e(b)}</div><div class=k style="bottom:250px;font-size:42px;font-weight:700;letter-spacing:0;line-height:1.3">${e(m)}</div><div class=k style="bottom:125px;font-size:48px;letter-spacing:0"><span class=h>DM'den “YÜZME” yaz</span></div>` + imza());
let k = "1_oyun-gibi-5-egzersiz";
kap(k, "6812_2.35", "50% 10%", 1, "Oyun gibi görünen\n5 yüzme egzersizi", "Kaydır 👉");
slayt(k, 2, "6805_10", "50% 66%", 1.05, "Bardak taşımak", "Tahtayı düz tutmaya çalışırken\ndengesini ve ayak vuruşunu çalışıyor.");
slayt(k, 3, "6807_8.6", "50% 52%", 1, "Pipetle üflemek", "Suya nefes vermeyi önce bardakta,\nsonra havuzda öğreniyor.");
slayt(k, 4, "6812_2.35", "50% 0%", 1.25, "Basket atmak", "Kollarını sudan çıkardığında\ndengede kalmayı öğreniyor.");
slayt(k, 5, "6831_4.75", "60% 70%", 1.05, "Halkaya atlamak", "Suya kendi isteğiyle girdikçe\ncesareti artıyor.");
slayt(k, 6, "6832_33.6", "50% 78%", 1, "Kaydıraktan inmek", "Suya bir anda girmenin\nkorkulacak bir şey olmadığını görüyor.");
son(k, 7, "6841_7.5", "60% 55%", 1, "Oynarken\nöğreniyorlar", "Ankara'da çocuk ve yetişkin yüzme dersleri");
k = "2_cantada-ne-olmali";
kap(k, "6834_0.9", "50% 45%", 1, "Havuz çantasında\nne olmalı?", "Kaydet, lazım olur 📌");
slayt(k, 2, "6807_8.6", "72% 42%", 1.7, "Bone", "Saçı toplar, suyun içinde rahat ettirir.\nSevdiği karakter olursa takması kolay.");
slayt(k, 3, "6812_2.35", "22% 6%", 1.7, "Yüzücü gözlüğü", "Suyun altında gözünü açabilen çocuk\ndaha rahat eder.");
slayt(k, 4, "6801_1.6", "50% 58%", 1.25, "Havlu ya da bornoz", "Sudan çıkınca üşümesin.\nKapüşonlu olanı en pratiği.");
slayt(k, 5, "6834_0.9", "45% 100%", 1.7, "Kaymayan terlik", "Havuz kenarı ıslak olur.\nTabanı kaymayan bir terlik seç.");
son(k, 6, "6834_0.9", "50% 60%", 1.1, "Mayoyu da\nunutma 😄", "Listeyi kaydet, derse gelecek birine gönder");
k = "3_sabit_batuhan-hoca-kim";
kap(k, "6850_15", "45% 68%", 1.05, "Merhaba,\nben Batuhan Hoca", "Yüzme antrenörü · Ankara");
P(`${k}/2`, F("6804_6", "45% 62%", 1.35) + alt(1250) + `<div class=k style="bottom:660px;font-size:80px">Kimlere ders<br>veriyorum?</div><div class=p style="bottom:120px;font-size:42px">${satir("Çocuklar", "Suya alışmaktan yüzmeye kadar.")}${satir("Yetişkinler", "Sıfırdan başlayanlar da gelebilir.")}</div>` + imza());
P(`${k}/3`, F("6830_9.3", "50% 30%", 1.1) + alt(1250) + `<div class=k style="bottom:660px;font-size:80px">Kısaca<br>ben</div><div class=p style="bottom:120px;font-size:42px">${satir("3. Kademe Yüzme Antrenörü", "Özel ve grup dersleri veriyorum.")}${satir("Ankara Üniversitesi", "Spor Bilimleri.")}</div>` + imza());
son(k, 4, "6815_5.9", "40% 30%", 1, "Havuzda\ngörüşelim", "Özel ve grup dersleri için");

const br = await chromium.launch(); const pg = await br.newPage();
for (const [ad, [w, h, ic]] of Object.entries(J)) {
  if (sadece && !ad.match(sadece)) continue;
  await pg.setViewportSize({ width: w, height: h }); const f = `${G}/s.html`;
  fs.writeFileSync(f, `<meta charset=utf8><style>${css}body{width:${w}px;height:${h}px}</style>${ic}`);
  await pg.goto("file://" + f); await pg.evaluate(() => document.fonts.ready);
  const o = `${G}/out/${ad}.jpg`; fs.mkdirSync(o.replace(/\/[^/]*$/, ""), { recursive: true });
  await pg.screenshot({ path: o, type: "jpeg", quality: 93 });
}
await br.close();
