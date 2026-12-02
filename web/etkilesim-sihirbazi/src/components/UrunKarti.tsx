import Link from "next/link";
import { Fiyat } from "./Fiyat";
import type { Urun } from "@/lib/tipler";

export function UrunKarti({ u, href }: { u: Urun; href?: string }) {
  return (
    <Link href={href ?? `/egitim/${u.slug}`} className="kart flex flex-col p-6">
      <h3 className="text-lg font-semibold">{u.title}</h3>
      <p className="mt-1 text-sm text-soluk">{u.tagline}</p>
      {u.bullets.length > 0 && (
        <ul className="mt-4 space-y-1.5 text-sm text-soluk">
          {u.bullets.slice(0, 4).map((b) => <li key={b} className="flex gap-2"><span aria-hidden>→</span>{b}</li>)}
        </ul>
      )}
      <div className="mt-auto pt-6"><Fiyat fiyat={u.price} eski={u.old_price} not={u.price_note} /></div>
    </Link>
  );
}
