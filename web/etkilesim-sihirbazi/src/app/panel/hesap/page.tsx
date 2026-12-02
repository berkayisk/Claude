import { uyeGerekli } from "@/lib/oturum";
import { HesapFormu, SifreFormu } from "./Formlar";

export const dynamic = "force-dynamic";

export default async function Hesap() {
  const { profil, kullanici } = await uyeGerekli();
  return (
    <div className="grid max-w-4xl gap-5 md:grid-cols-2">
      <div>
        <HesapFormu p={profil} />
        <p className="mt-3 text-sm text-soluk">Giriş e-postan: {kullanici.email}</p>
      </div>
      <SifreFormu />
    </div>
  );
}
