import { yoneticiIstemci } from "@/lib/supabase/admin";

// Paket alana merdivenin üç basamağı açılır. Kişisel 30 gün kayıt anında başlar; lig grubu (başladığı ay) veritabanında atanır.
export async function erisimAc(uid: string, urunIdleri: string[]) {
  const a = yoneticiIstemci();
  const { data: urunler } = await a.from("products").select("id, kind").in("id", urunIdleri);
  let hedef = (urunler ?? []).filter((u) => u.kind !== "paket").map((u) => u.id as string);
  if ((urunler ?? []).some((u) => u.kind === "paket")) {
    const { data: m } = await a.from("products").select("id").eq("kind", "merdiven");
    hedef = [...new Set([...hedef, ...(m ?? []).map((x) => x.id as string)])];
  }
  for (const pid of hedef) {
    await a.from("enrollments").upsert({ user_id: uid, product_id: pid }, { onConflict: "user_id,product_id", ignoreDuplicates: true });
  }
}
