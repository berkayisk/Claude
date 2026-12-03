import { yoneticiIstemci } from "@/lib/supabase/admin";
import { erisimAc } from "@/lib/erisim";
import { SITE } from "@/lib/site";
import { linktenUrunNo, siparisiOku } from "@/lib/shopier";

const PANELLI = ["merdiven", "paket", "atolye"]; // üye paneli olan ürünler; içerik paketi ve hizmet elle teslim edilir
const kucuk = (x: string) => x.toLocaleLowerCase("tr").replace(/\s+/g, " ").trim();

type Sonuc = { status: string; message: string; user_id: string | null };

// Shopier siparişini işler: ürünleri eşleştirir, üyeyi bulur ya da davet eder, erişimi açar, kaydı günceller.
export async function siparisIsle(raw: Record<string, unknown>, ayar: { testiDeIsle?: boolean } = {}): Promise<Sonuc> {
  const s = siparisiOku(raw);
  const a = yoneticiIstemci();
  const kaydet = async (r: Sonuc) => {
    await a.from("shopier_orders").upsert({
      order_id: s.siparisNo, email: s.eposta, buyer_name: s.ad, product_ids: s.urunNolari, product_names: s.urunAdlari,
      price: s.fiyat, is_test: s.test, raw, ...r, updated_at: new Date().toISOString(),
    });
    return r;
  };

  if (s.test && !ayar.testiDeIsle) return kaydet({ status: "test", message: "Shopier test bildirimi alındı; bağlantı çalışıyor. Üye açılmadı.", user_id: null });
  if (!s.eposta.includes("@")) return kaydet({ status: "hata", message: "Siparişte e-posta yok.", user_id: null });

  // Ürün eşleştirme: Shopier no → ürünün shopier_id alanı ya da Shopier linkindeki numara; olmazsa ürün adı
  const { data: urunler } = await a.from("products").select("id, kind, title, shopier_id, payment_url");
  const tum = urunler ?? [];
  const bulunan = new Map<string, (typeof tum)[number]>();
  const eslesmeyen: string[] = [];
  for (const no of s.urunNolari) {
    const u = tum.find((x) => x.shopier_id === no || linktenUrunNo(x.payment_url) === no);
    if (u) bulunan.set(u.id, u); else eslesmeyen.push(no);
  }
  let addanEslesti = false;
  if (bulunan.size === 0 && s.urunAdlari) {
    for (const ad of s.urunAdlari.split(",").map(kucuk).filter(Boolean)) {
      const u = tum.find((x) => kucuk(x.title) === ad);
      if (u) { bulunan.set(u.id, u); addanEslesti = true; }
    }
  }
  const acilacak = [...bulunan.values()].filter((u) => PANELLI.includes(u.kind));
  const elle = [...bulunan.values()].filter((u) => !PANELLI.includes(u.kind)).map((u) => u.title);
  const notlar: string[] = [];
  if (eslesmeyen.length) notlar.push(addanEslesti
    ? `Ürün adından eşleştirildi; sonraki siparişler için ürüne Shopier no ${eslesmeyen.join(", ")} gir.`
    : `Eşleşmeyen Shopier ürün no: ${eslesmeyen.join(", ")} (Ürünler sayfasında ilgili ürüne bu numarayı gir, sonra "Tekrar işle").`);
  if (elle.length) notlar.push(`Elle teslim edilecek: ${elle.join(", ")}.`);
  if (acilacak.length === 0) return kaydet({ status: "manuel", message: notlar.join(" ") || "Panelde açılacak ürün bulunamadı.", user_id: null });

  // Üye: e-postayla bul, yoksa davet et (kendi şifresini belirleyeceği e-posta gider)
  const { data: var_ } = await a.from("profiles").select("id").eq("email", s.eposta).maybeSingle();
  let uid = var_?.id as string | undefined;
  let yeni = false;
  if (!uid) {
    const { data, error } = await a.auth.admin.inviteUserByEmail(s.eposta, {
      data: { full_name: s.ad },
      redirectTo: `${SITE.url}/sifre-belirle`,
    });
    if (error || !data.user) return kaydet({ status: "hata", message: `Davet e-postası gönderilemedi: ${error?.message ?? "bilinmeyen hata"}. Üyeyi Üyeler sayfasından elle aç.`, user_id: null });
    uid = data.user.id;
    yeni = true;
    await a.from("profiles").update({ full_name: s.ad }).eq("id", uid);
  }
  await erisimAc(uid, acilacak.map((u) => u.id));
  const acilan = acilacak.map((u) => u.title).join(", ");
  return kaydet({
    status: yeni ? "acildi" : "erisim_eklendi",
    message: [`${yeni ? "Yeni üye davet edildi" : "Mevcut üyeye eklendi"}: ${acilan}.`, ...notlar].join(" "),
    user_id: uid,
  });
}
