import { NextResponse } from "next/server";
import { yoneticiIstemci } from "@/lib/supabase/admin";
import { imzaGecerli, resCoz } from "@/lib/shopier";
import { siparisIsle } from "@/lib/siparis";

export const dynamic = "force-dynamic";

// Shopier → Entegrasyonlar → Otomatik Sipariş Bildirimi: bu adres (https://alanadin.com/api/shopier) girilir.
export async function POST(istek: Request) {
  const kullanici = process.env.SHOPIER_OSB_KULLANICI ?? "";
  const anahtar = process.env.SHOPIER_OSB_ANAHTAR ?? "";
  if (!kullanici || !anahtar) return NextResponse.json({ hata: "OSB ayarlı değil" }, { status: 503 });

  let res = "", hash = "";
  try {
    const f = await istek.formData();
    const degerler = [...f.values()].map(String);
    res = String(f.get("res") ?? degerler[0] ?? "");
    hash = String(f.get("hash") ?? degerler[1] ?? "");
  } catch {
    return NextResponse.json({ hata: "Eksik parametre" }, { status: 400 });
  }
  if (!imzaGecerli(res, hash, kullanici, anahtar)) return NextResponse.json({ hata: "İmza geçersiz" }, { status: 401 });

  let raw: Record<string, unknown>;
  try { raw = resCoz(res); } catch { return NextResponse.json({ hata: "Veri okunamadı" }, { status: 400 }); }
  const no = String(raw.orderid ?? "");
  if (!no) return NextResponse.json({ hata: "Sipariş no yok" }, { status: 400 });

  // Aynı sipariş tekrar gelirse (Shopier yeniden dener) ikinci kez işlenmez
  const { data: onceki } = await yoneticiIstemci().from("shopier_orders").select("status").eq("order_id", no).maybeSingle();
  if (!onceki || onceki.status === "hata") {
    try { await siparisIsle(raw); } catch (e) {
      console.error("Shopier siparişi işlenemedi", no, e);
      return NextResponse.json({ hata: "İşlenemedi" }, { status: 500 }); // Shopier yeniden dener
    }
  }
  return new Response("success", { headers: { "content-type": "text/plain" } });
}
