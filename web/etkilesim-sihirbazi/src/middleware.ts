import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.next();

  let response = NextResponse.next({ request });
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (liste) => {
        liste.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        liste.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const yol = request.nextUrl.pathname;
  if (!user && (yol.startsWith("/panel") || yol.startsWith("/yonetim"))) {
    const hedef = request.nextUrl.clone();
    hedef.pathname = "/giris";
    hedef.search = `?sonra=${encodeURIComponent(yol)}`;
    return NextResponse.redirect(hedef);
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|img|icon.png|favicon.ico|api/shopier).*)"],
};
