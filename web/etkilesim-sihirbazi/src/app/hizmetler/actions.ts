"use server";
import { sunucuIstemci, supabaseHazir } from "@/lib/supabase/server";

export type TalepDurumu = { tamam?: boolean; hata?: string; alanlar?: Record<string, string> };

export async function talepGonder(_: TalepDurumu, form: FormData): Promise<TalepDurumu> {
  const v = (k: string) => String(form.get(k) ?? "").trim();
  const alanlar: Record<string, string> = {};
  if (v("name").length < 2) alanlar.name = "Adını yaz.";
  if (v("phone").replace(/\D/g, "").length < 10) alanlar.phone = "Telefon numaranı başında 0 ile yaz.";
  if (!form.get("kvkk")) alanlar.kvkk = "Devam etmek için aydınlatma metnini onayla.";
  if (Object.keys(alanlar).length) return { alanlar };
  if (!supabaseHazir) return { hata: "Form henüz bağlı değil. WhatsApp'tan yazabilirsin." };
  const sb = await sunucuIstemci();
  const { error } = await sb.from("leads").insert({
    name: v("name"), phone: v("phone"), email: v("email") || null, business: v("business") || null,
    service: v("service") || null, message: v("message") || null, kvkk_ok: true,
  });
  if (error) return { hata: "Gönderilemedi, lütfen tekrar dene." };
  return { tamam: true };
}
