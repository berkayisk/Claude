import type { SupabaseClient } from "@supabase/supabase-js";
import type { Donem, Modul, OdulDurumu, Urun } from "./tipler";

export type Kayit = { id: string; product_id: string; cohort_id: string | null; started_at: string; products: Urun; cohorts: Donem | null };

export async function kayitlarim(sb: SupabaseClient, uid: string): Promise<Kayit[]> {
  const { data } = await sb.from("enrollments").select("id, product_id, cohort_id, started_at, products(*), cohorts(*)").eq("user_id", uid).order("created_at");
  return ((data as unknown as Kayit[]) ?? []).sort((a, b) => a.products.sort - b.products.sort);
}

export async function urunMufredati(sb: SupabaseClient, urunId: string): Promise<Modul[]> {
  const { data } = await sb.from("modules").select("*, lessons(*)").eq("product_id", urunId).order("sort");
  return ((data as Modul[]) ?? []).map((m) => ({ ...m, lessons: [...m.lessons].sort((a, b) => a.sort - b.sort) }));
}

export async function ilerlemem(sb: SupabaseClient, uid: string) {
  const { data } = await sb.from("lesson_progress").select("lesson_id, watched_sec, position_sec, completed").eq("user_id", uid);
  return new Map((data ?? []).map((r) => [r.lesson_id as string, r as { lesson_id: string; watched_sec: number; position_sec: number; completed: boolean }]));
}

export function sure(sn: number) {
  if (!sn) return "";
  const d = Math.floor(sn / 60), s = sn % 60;
  return `${d}:${String(s).padStart(2, "0")}`;
}

export async function odulDurumu(sb: SupabaseClient, uid: string, urunId: string): Promise<OdulDurumu | null> {
  const { data, error } = await sb.rpc("odul_durumu", { p_user: uid, p_product: urunId });
  if (error || !data?.length) return null;
  return data[0] as OdulDurumu;
}

// Üyenin başlangıç günü (İstanbul) "YYYY-AA-GG"
export function baslangicGunu(ts: string) {
  return new Date(ts).toLocaleDateString("en-CA", { timeZone: "Europe/Istanbul" });
}
