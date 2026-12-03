import { yoneticiIstemci } from "@/lib/supabase/admin";

// Paket alana merdivenin üç basamağı açılır; her ürün en son aktif dönemine eklenir.
export async function erisimAc(uid: string, urunIdleri: string[]) {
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
