"use server";
import { redirect } from "next/navigation";
import { sunucuIstemci, supabaseHazir } from "@/lib/supabase/server";

export async function sifreBelirle(_: { hata?: string }, f: FormData): Promise<{ hata?: string }> {
  if (!supabaseHazir) return { hata: "Site henüz veritabanına bağlı değil." };
  const s1 = String(f.get("password") ?? ""), s2 = String(f.get("password2") ?? "");
  if (s1.length < 8) return { hata: "Şifre en az 8 karakter olmalı." };
  if (s1 !== s2) return { hata: "Şifreler aynı değil." };
  const sb = await sunucuIstemci();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return { hata: "Linkin süresi dolmuş. Şifremi unuttum sayfasından yeni link iste." };
  const { error } = await sb.auth.updateUser({ password: s1 });
  if (error) return { hata: "Şifre kaydedilemedi, tekrar dene." };
  redirect("/panel");
}

export async function sifirlamaLinki(_: { tamam?: boolean; hata?: string }, f: FormData): Promise<{ tamam?: boolean; hata?: string }> {
  if (!supabaseHazir) return { hata: "Site henüz veritabanına bağlı değil." };
  const eposta = String(f.get("email") ?? "").trim().toLowerCase();
  if (!eposta.includes("@")) return { hata: "Geçerli bir e-posta yaz." };
  const sb = await sunucuIstemci();
  await sb.auth.resetPasswordForEmail(eposta); // hesap olsa da olmasa da aynı cevap
  return { tamam: true };
}
