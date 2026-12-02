import { createClient } from "@supabase/supabase-js";

// Sadece sunucuda: kullanıcı oluşturma, süreli video linki. RLS'i atlar, dikkatli kullan.
export function yoneticiIstemci() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error("SUPABASE_SERVICE_ROLE_KEY tanımlı değil");
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
