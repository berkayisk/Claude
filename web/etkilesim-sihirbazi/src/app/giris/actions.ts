"use server";
import { redirect } from "next/navigation";
import { sunucuIstemci, supabaseHazir } from "@/lib/supabase/server";

export async function girisYap(_: { hata?: string }, form: FormData): Promise<{ hata?: string }> {
  if (!supabaseHazir) return { hata: "Site henüz veritabanına bağlı değil." };
  const eposta = String(form.get("email") ?? "").trim().toLowerCase();
  const sifre = String(form.get("password") ?? "");
  if (!eposta || !sifre) return { hata: "E-posta ve şifreni yaz." };
  const sb = await sunucuIstemci();
  const { error } = await sb.auth.signInWithPassword({ email: eposta, password: sifre });
  if (error) return { hata: "E-posta ya da şifre hatalı." };
  const sonra = String(form.get("sonra") ?? "");
  redirect(sonra.startsWith("/") && !sonra.startsWith("//") ? sonra : "/panel");
}

export async function cikisYap() {
  if (supabaseHazir) {
    const sb = await sunucuIstemci();
    await sb.auth.signOut();
  }
  redirect("/");
}
