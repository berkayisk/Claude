"use server";
import { revalidatePath } from "next/cache";
import { uyeGerekli } from "@/lib/oturum";

export type Sonuc = { tamam?: boolean; hata?: string };

export async function odevTeslim(_: Sonuc, form: FormData): Promise<Sonuc> {
  const { kullanici, sb } = await uyeGerekli();
  const odev = String(form.get("assignment_id") ?? "");
  const link = String(form.get("link") ?? "").trim() || null;
  const not = String(form.get("note") ?? "").trim() || null;
  const dosya = String(form.get("file_path") ?? "").trim() || null;
  if (dosya && !dosya.startsWith(`${kullanici.id}/`)) return { hata: "Dosya yolu geçersiz." };
  if (link && !/^https?:\/\//.test(link)) return { hata: "Link https:// ile başlamalı." };
  if (!link && !not && !dosya) return { hata: "Link, dosya ya da açıklama ekle." };

  // Reddedilmiş teslim varsa silinir, yenisi gönderilir
  await sb.from("submissions").delete().eq("user_id", kullanici.id).eq("assignment_id", odev).eq("status", "reddedildi");
  const { error } = await sb.from("submissions").insert({ user_id: kullanici.id, assignment_id: odev, link, note: not, file_path: dosya });
  if (error) {
    if (error.code === "23505") return { hata: "Bu ödevi zaten teslim ettin." };
    return { hata: error.message || "Teslim edilemedi." };
  }
  revalidatePath("/panel/odevler");
  revalidatePath("/lig");
  return { tamam: true };
}

export async function hesapGuncelle(_: Sonuc, form: FormData): Promise<Sonuc> {
  const { kullanici, sb } = await uyeGerekli();
  const ad = String(form.get("full_name") ?? "").trim();
  if (ad.length < 2) return { hata: "Adını yaz." };
  const { error } = await sb.from("profiles").update({
    full_name: ad,
    phone: String(form.get("phone") ?? "").trim() || null,
    instagram: String(form.get("instagram") ?? "").trim().replace(/^@/, "") || null,
    show_on_leaderboard: form.get("show_on_leaderboard") === "on",
  }).eq("id", kullanici.id);
  if (error) return { hata: "Kaydedilemedi." };
  revalidatePath("/panel");
  return { tamam: true };
}

export async function sifreDegistir(_: Sonuc, form: FormData): Promise<Sonuc> {
  const { sb } = await uyeGerekli();
  const s1 = String(form.get("password") ?? "");
  const s2 = String(form.get("password2") ?? "");
  if (s1.length < 8) return { hata: "Şifre en az 8 karakter olmalı." };
  if (s1 !== s2) return { hata: "Şifreler aynı değil." };
  const { error } = await sb.auth.updateUser({ password: s1 });
  if (error) return { hata: "Şifre değiştirilemedi." };
  return { tamam: true };
}

// Günlük görev: bugünün içeriği (link) ya da 3 story (ekran görüntüsü). Gün ve puanı veritabanı belirler.
export async function gunlukTeslim(_: Sonuc, form: FormData): Promise<Sonuc> {
  const { kullanici, sb } = await uyeGerekli();
  const urun = String(form.get("product_id") ?? "");
  const tur = String(form.get("kind") ?? "");
  if (tur !== "icerik" && tur !== "story") return { hata: "Geçersiz görev." };
  const link = String(form.get("link") ?? "").trim() || null;
  const dosya = String(form.get("file_path") ?? "").trim() || null;
  if (dosya && !dosya.startsWith(`${kullanici.id}/`)) return { hata: "Dosya yolu geçersiz." };
  if (link && !/^https?:\/\//.test(link)) return { hata: "Link https:// ile başlamalı." };
  if (tur === "icerik" && !link) return { hata: "İçeriğin linkini ekle." };
  if (tur === "story" && !dosya && !link) return { hata: "Story arşivinin ekran görüntüsünü yükle." };

  await sb.from("daily_tasks").delete().eq("user_id", kullanici.id).eq("product_id", urun).eq("kind", tur).eq("status", "reddedildi")
    .eq("day", new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Istanbul" }));
  const { error } = await sb.from("daily_tasks").insert({ user_id: kullanici.id, product_id: urun, kind: tur, link, file_path: dosya, note: String(form.get("note") ?? "").trim() || null });
  if (error) {
    if (error.code === "23505") return { hata: "Bugünün bu görevini zaten girdin." };
    return { hata: error.message || "Kaydedilemedi." };
  }
  revalidatePath("/panel/gunluk");
  revalidatePath("/panel");
  revalidatePath("/lig");
  return { tamam: true };
}
