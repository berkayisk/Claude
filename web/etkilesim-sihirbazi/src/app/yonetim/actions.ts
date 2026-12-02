"use server";
import { revalidatePath } from "next/cache";
import { yoneticiGerekli } from "@/lib/oturum";
import { yoneticiIstemci } from "@/lib/supabase/admin";
import { SITE, whatsappLink } from "@/lib/site";

const s = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const n = (f: FormData, k: string) => (s(f, k) === "" ? null : Number(s(f, k)));
const yenile = (...yollar: string[]) => yollar.forEach((y) => revalidatePath(y));

function sifreUret() {
  const harf = "abcdefghjkmnpqrstuvwxyz";
  const r = crypto.getRandomValues(new Uint32Array(8));
  const p = Array.from(r.slice(0, 6), (x) => harf[x % harf.length]).join("");
  return `${p[0].toUpperCase()}${p.slice(1)}-${1000 + (r[6] % 9000)}`;
}

// Paket alana merdivenin üç basamağı açılır; her ürün en son aktif dönemine eklenir.
async function erisimAc(uid: string, urunIdleri: string[]) {
  const a = yoneticiIstemci();
  const { data: urunler } = await a.from("products").select("id, kind").in("id", urunIdleri);
  let hedef = (urunler ?? []).filter((u) => u.kind !== "paket").map((u) => u.id as string);
  if ((urunler ?? []).some((u) => u.kind === "paket")) {
    const { data: m } = await a.from("products").select("id").eq("kind", "merdiven");
    hedef = [...new Set([...hedef, ...(m ?? []).map((x) => x.id as string)])];
  }
  for (const pid of hedef) {
    const { data: donem } = await a.from("cohorts").select("id").eq("product_id", pid).eq("is_active", true).order("starts_on", { ascending: false }).limit(1).maybeSingle();
    await a.from("enrollments").upsert({ user_id: uid, product_id: pid, cohort_id: donem?.id ?? null }, { onConflict: "user_id,product_id", ignoreDuplicates: true });
  }
}

export type UyeSonucu = { hata?: string; eposta?: string; sifre?: string; whatsapp?: string; ad?: string };

export async function uyeOlustur(_: UyeSonucu, f: FormData): Promise<UyeSonucu> {
  await yoneticiGerekli();
  const ad = s(f, "full_name"), eposta = s(f, "email").toLowerCase(), tel = s(f, "phone");
  const urunler = f.getAll("products").map(String);
  if (ad.length < 2 || !eposta.includes("@")) return { hata: "Ad ve geçerli bir e-posta gerekli." };
  const a = yoneticiIstemci();
  const sifre = sifreUret();
  const { data, error } = await a.auth.admin.createUser({ email: eposta, password: sifre, email_confirm: true, user_metadata: { full_name: ad, phone: tel } });
  if (error || !data.user) return { hata: error?.message.includes("already") ? "Bu e-postayla bir üye zaten var. Listeden ona ürün ekleyebilirsin." : (error?.message ?? "Üye oluşturulamadı.") };
  await a.from("profiles").update({ full_name: ad, phone: tel || null }).eq("id", data.user.id);
  if (urunler.length) await erisimAc(data.user.id, urunler);
  yenile("/yonetim/uyeler");
  const mesaj = `Merhaba ${ad.split(" ")[0]}, ${SITE.ad}'na hoş geldin! 🎉\n\nGiriş: ${SITE.url}/giris\nE-posta: ${eposta}\nŞifre: ${sifre}\n\nİlk girişten sonra Hesabım sayfasından şifreni değiştirebilirsin.`;
  const no = tel.replace(/\D/g, "").replace(/^0/, "90");
  return { ad, eposta, sifre, whatsapp: no ? `https://wa.me/${no}?text=${encodeURIComponent(mesaj)}` : whatsappLink(mesaj) };
}

export async function erisimEkle(f: FormData) {
  await yoneticiGerekli();
  await erisimAc(s(f, "user_id"), [s(f, "product_id")]);
  yenile("/yonetim/uyeler");
}

export async function erisimKaldir(f: FormData) {
  await yoneticiGerekli();
  await yoneticiIstemci().from("enrollments").delete().eq("id", s(f, "id"));
  yenile("/yonetim/uyeler");
}

export async function kayitDonemi(f: FormData) {
  await yoneticiGerekli();
  await yoneticiIstemci().from("enrollments").update({ cohort_id: s(f, "cohort_id") || null }).eq("id", s(f, "id"));
  yenile("/yonetim/uyeler", "/lig");
}

export async function sifreSifirla(_: UyeSonucu, f: FormData): Promise<UyeSonucu> {
  await yoneticiGerekli();
  const sifre = sifreUret();
  const { error } = await yoneticiIstemci().auth.admin.updateUserById(s(f, "user_id"), { password: sifre });
  if (error) return { hata: error.message };
  return { sifre, eposta: s(f, "email") };
}

export async function urunKaydet(f: FormData) {
  await yoneticiGerekli();
  const veri = {
    slug: s(f, "slug"), kind: s(f, "kind"), category: s(f, "category") || null, title: s(f, "title"),
    tagline: s(f, "tagline"), description: s(f, "description"),
    bullets: s(f, "bullets").split("\n").map((x) => x.trim()).filter(Boolean),
    price: n(f, "price"), old_price: n(f, "old_price"), price_note: s(f, "price_note") || null,
    payment_url: s(f, "payment_url") || null, level: n(f, "level"), sort: n(f, "sort") ?? 0,
    has_league: f.get("has_league") === "on", is_published: f.get("is_published") === "on",
    bonus_cap: n(f, "bonus_cap") ?? 70,
  };
  const id = s(f, "id");
  const a = yoneticiIstemci();
  if (id) await a.from("products").update(veri).eq("id", id);
  else await a.from("products").insert(veri);
  yenile("/", "/merdiven", "/atolyeler", "/hazir-icerik", "/hizmetler", "/yonetim/urunler", `/egitim/${veri.slug}`);
}

export async function modulKaydet(f: FormData) {
  await yoneticiGerekli();
  const a = yoneticiIstemci(), id = s(f, "id");
  const veri = { title: s(f, "title"), sort: n(f, "sort") ?? 0 };
  if (id) await a.from("modules").update(veri).eq("id", id);
  else await a.from("modules").insert({ ...veri, product_id: s(f, "product_id") });
  yenile("/yonetim/icerik");
}

export async function modulSil(f: FormData) {
  await yoneticiGerekli();
  await yoneticiIstemci().from("modules").delete().eq("id", s(f, "id"));
  yenile("/yonetim/icerik");
}

export async function dersKaydet(f: FormData) {
  await yoneticiGerekli();
  const a = yoneticiIstemci(), id = s(f, "id");
  const veri = {
    module_id: s(f, "module_id"), code: s(f, "code") || null, title: s(f, "title"), summary: s(f, "summary"),
    points: n(f, "points") ?? 1, sort: n(f, "sort") ?? 0, video_path: s(f, "video_path") || null,
    duration_sec: n(f, "duration_sec") ?? 0,
  };
  if (id) await a.from("lessons").update(veri).eq("id", id);
  else await a.from("lessons").insert(veri);
  yenile("/yonetim/icerik");
}

export async function dersVideosu(dersId: string, yol: string) {
  await yoneticiGerekli();
  await yoneticiIstemci().from("lessons").update({ video_path: yol, duration_sec: 0 }).eq("id", dersId);
  yenile("/yonetim/icerik");
}

export async function dersSil(f: FormData) {
  await yoneticiGerekli();
  await yoneticiIstemci().from("lessons").delete().eq("id", s(f, "id"));
  yenile("/yonetim/icerik");
}

export async function odevKaydet(f: FormData) {
  await yoneticiGerekli();
  const a = yoneticiIstemci(), id = s(f, "id");
  const veri = {
    product_id: s(f, "product_id"), module_id: s(f, "module_id") || null, code: s(f, "code"), title: s(f, "title"),
    description: s(f, "description"), proof_hint: s(f, "proof_hint"), proof_kind: s(f, "proof_kind") || "herhangi",
    points: n(f, "points") ?? 10, required: f.get("required") === "on", due_week: n(f, "due_week") ?? 1, sort: n(f, "sort") ?? 0,
  };
  if (id) await a.from("assignments").update(veri).eq("id", id);
  else await a.from("assignments").insert(veri);
  yenile("/yonetim/icerik");
}

export async function odevSil(f: FormData) {
  await yoneticiGerekli();
  await yoneticiIstemci().from("assignments").delete().eq("id", s(f, "id"));
  yenile("/yonetim/icerik");
}

// Yönetici oturumuyla yapılır ki puan tetikleyicisi yöneticiyi tanısın
export async function teslimGuncelle(f: FormData) {
  const { sb } = await yoneticiGerekli();
  const durum = s(f, "status");
  const guncel: Record<string, unknown> = { status: durum, admin_note: s(f, "admin_note") || null };
  const puan = n(f, "points");
  if (puan != null && durum === "onaylandi") guncel.points = puan;
  await sb.from("submissions").update(guncel).eq("id", s(f, "id"));
  yenile("/yonetim/odevler", "/lig");
}

export async function donemKaydet(f: FormData) {
  await yoneticiGerekli();
  const a = yoneticiIstemci(), id = s(f, "id");
  const veri = { product_id: s(f, "product_id"), name: s(f, "name"), starts_on: s(f, "starts_on"), weeks: n(f, "weeks") ?? 4, is_active: f.get("is_active") === "on" };
  if (id) await a.from("cohorts").update(veri).eq("id", id);
  else await a.from("cohorts").insert(veri);
  yenile("/yonetim/donemler", "/lig");
}

export async function bonusEkle(f: FormData) {
  const { kullanici } = await yoneticiGerekli();
  await yoneticiIstemci().from("bonuses").insert({ user_id: s(f, "user_id"), cohort_id: s(f, "cohort_id"), points: n(f, "points") ?? 0, reason: s(f, "reason"), created_by: kullanici.id });
  yenile("/yonetim/puanlar", "/lig");
}

export async function bonusSil(f: FormData) {
  await yoneticiGerekli();
  await yoneticiIstemci().from("bonuses").delete().eq("id", s(f, "id"));
  yenile("/yonetim/puanlar", "/lig");
}

export async function talepIsaretle(f: FormData) {
  await yoneticiGerekli();
  await yoneticiIstemci().from("leads").update({ handled: f.get("handled") === "1" }).eq("id", s(f, "id"));
  yenile("/yonetim/talepler", "/yonetim");
}
