import { DEMO_MUFREDAT, DEMO_URUNLER } from "./demo";
import { sunucuIstemci, supabaseHazir } from "./supabase/server";
import type { Donem, LigSatiri, Modul, Odev, Urun, UrunTuru } from "./tipler";

export async function urunler(turler?: UrunTuru[]): Promise<Urun[]> {
  if (!supabaseHazir) {
    return DEMO_URUNLER.filter((u) => !turler || turler.includes(u.kind)).sort((a, b) => a.sort - b.sort);
  }
  const sb = await sunucuIstemci();
  let q = sb.from("products").select("*").eq("is_published", true).order("sort");
  if (turler) q = q.in("kind", turler);
  const { data } = await q;
  return (data as Urun[]) ?? [];
}

export async function urun(slug: string): Promise<Urun | null> {
  if (!supabaseHazir) return DEMO_URUNLER.find((u) => u.slug === slug) ?? null;
  const sb = await sunucuIstemci();
  const { data } = await sb.from("products").select("*").eq("slug", slug).maybeSingle();
  return (data as Urun) ?? null;
}

export async function mufredat(urunId: string, slug?: string): Promise<Modul[]> {
  if (!supabaseHazir) return DEMO_MUFREDAT[slug ?? urunId] ?? [];
  const sb = await sunucuIstemci();
  const { data } = await sb
    .from("modules")
    .select("*, lessons(*)")
    .eq("product_id", urunId)
    .order("sort")
    .order("sort", { referencedTable: "lessons" });
  return ((data as Modul[]) ?? []).map((m) => ({ ...m, lessons: [...m.lessons].sort((a, b) => a.sort - b.sort) }));
}

export async function odevler(urunId: string): Promise<Odev[]> {
  if (!supabaseHazir) return [];
  const sb = await sunucuIstemci();
  const { data } = await sb.from("assignments").select("*").eq("product_id", urunId).order("sort");
  return (data as Odev[]) ?? [];
}

export async function ligDonemleri(): Promise<(Donem & { products: { title: string; slug: string } })[]> {
  if (!supabaseHazir) return [];
  const sb = await sunucuIstemci();
  const { data } = await sb
    .from("cohorts")
    .select("*, products(title, slug)")
    .order("starts_on", { ascending: false });
  return (data as (Donem & { products: { title: string; slug: string } })[]) ?? [];
}

export async function ligTablosu(donemId: string): Promise<LigSatiri[]> {
  if (!supabaseHazir) return [];
  const sb = await sunucuIstemci();
  const { data, error } = await sb.rpc("leaderboard", { p_cohort: donemId });
  if (error) return [];
  return (data as LigSatiri[]) ?? [];
}

export function donemHaftasi(baslangic: string, simdi = new Date()) {
  const bas = new Date(baslangic + "T00:00:00+03:00");
  const gun = Math.floor((simdi.getTime() - bas.getTime()) / 86400000);
  return gun < 0 ? 0 : Math.floor(gun / 7) + 1;
}

export function sonGun(baslangic: string, hafta: number) {
  const d = new Date(baslangic + "T23:59:59+03:00");
  d.setDate(d.getDate() + hafta * 7 - 1);
  return d;
}
