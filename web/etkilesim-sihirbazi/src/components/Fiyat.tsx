import { tl } from "@/lib/site";

export function Fiyat({ fiyat, eski, not, buyuk }: { fiyat: number | null; eski?: number | null; not?: string | null; buyuk?: boolean }) {
  if (fiyat == null) return <p className="text-sm font-semibold text-soluk">Teklif al</p>;
  return (
    <p className="flex flex-wrap items-baseline gap-x-2.5">
      {eski ? <s className={`text-kirmizi decoration-2 ${buyuk ? "text-xl" : "text-base"}`}>{tl(eski)}</s> : null}
      <span className={`baslik ${buyuk ? "text-5xl" : "text-3xl"}`}>{tl(fiyat)}</span>
      {not ? <span className="text-sm text-soluk">{not}</span> : null}
    </p>
  );
}
