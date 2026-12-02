import { redirect } from "next/navigation";
import { sunucuIstemci, supabaseHazir } from "./supabase/server";
import type { Profil } from "./tipler";

export async function oturum() {
  if (!supabaseHazir) return { kullanici: null, profil: null as Profil | null };
  const sb = await sunucuIstemci();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) return { kullanici: null, profil: null as Profil | null };
  const { data } = await sb.from("profiles").select("*").eq("id", user.id).maybeSingle();
  return { kullanici: user, profil: (data as Profil) ?? null };
}

export async function uyeGerekli() {
  if (!supabaseHazir) redirect("/giris");
  const o = await oturum();
  if (!o.kullanici || !o.profil) redirect("/giris");
  return { kullanici: o.kullanici, profil: o.profil, sb: await sunucuIstemci() };
}

export async function yoneticiGerekli() {
  const o = await uyeGerekli();
  if (o.profil.role !== "admin") redirect("/panel");
  return o;
}
