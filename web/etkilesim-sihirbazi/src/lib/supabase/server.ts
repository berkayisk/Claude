import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export const supabaseHazir = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

export async function sunucuIstemci() {
  const depo = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => depo.getAll(),
        setAll: (liste) => {
          try {
            liste.forEach(({ name, value, options }) => depo.set(name, value, options));
          } catch {
            // Sunucu bileşeninden çağrıldığında çerez yazılamaz; middleware oturumu tazeler.
          }
        },
      },
    },
  );
}
