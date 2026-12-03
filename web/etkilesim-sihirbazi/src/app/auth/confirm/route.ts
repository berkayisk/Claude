import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { sunucuIstemci } from "@/lib/supabase/server";

// Davet ve şifre sıfırlama e-postalarındaki link buraya gelir (Supabase e-posta şablonlarında ayarlanır).
export async function GET(istek: NextRequest) {
  const u = istek.nextUrl;
  const token_hash = u.searchParams.get("token_hash");
  const type = u.searchParams.get("type") as EmailOtpType | null;
  const sonra = u.searchParams.get("next") ?? "/sifre-belirle";
  const hedef = u.clone();
  hedef.search = "";
  if (token_hash && type) {
    const sb = await sunucuIstemci();
    const { error } = await sb.auth.verifyOtp({ type, token_hash });
    if (!error) {
      hedef.pathname = sonra.startsWith("/") && !sonra.startsWith("//") ? sonra : "/sifre-belirle";
      return NextResponse.redirect(hedef);
    }
  }
  hedef.pathname = "/sifremi-unuttum";
  hedef.search = "?gecersiz=1";
  return NextResponse.redirect(hedef);
}
