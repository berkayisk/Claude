"use client";
import { useEffect, useRef, useState } from "react";
import { tarayiciIstemci } from "@/lib/supabase/client";

// İzlenen gerçek süreyi sayar (ileri sarma sayılmaz) ve ~10 sn'de bir sunucuya yazar.
export function Oynatici({ dersId, kaynak, baslangic, tamam }: { dersId: string; kaynak: string | null; baslangic: number; tamam: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const birikim = useRef(0);
  const son = useRef<number | null>(null);
  const [bitti, setBitti] = useState(tamam);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const sb = tarayiciIstemci();
    let gonderiliyor = false;

    const gonder = async () => {
      if (gonderiliyor || birikim.current < 1) return;
      gonderiliyor = true;
      const izlenen = Math.round(birikim.current);
      birikim.current -= izlenen;
      const { data } = await sb.rpc("track_progress", {
        p_lesson: dersId,
        p_position: Math.floor(v.currentTime),
        p_watched: izlenen,
        p_duration: Number.isFinite(v.duration) ? Math.round(v.duration) : null,
      });
      const satir = Array.isArray(data) ? data[0] : null;
      if (satir?.completed) setBitti(true);
      gonderiliyor = false;
    };

    const zaman = () => {
      const t = v.currentTime;
      if (son.current != null && !v.seeking) {
        const fark = t - son.current;
        if (fark > 0 && fark < 2.5) birikim.current += fark / Math.max(v.playbackRate, 1);
      }
      son.current = t;
    };
    const atla = () => { son.current = v.currentTime; };
    const yuklendi = () => { if (baslangic > 5 && baslangic < v.duration - 5) v.currentTime = baslangic; };

    v.addEventListener("timeupdate", zaman);
    v.addEventListener("seeked", atla);
    v.addEventListener("loadedmetadata", yuklendi);
    v.addEventListener("pause", gonder);
    v.addEventListener("ended", gonder);
    const aralik = setInterval(gonder, 10000);
    const ayril = () => { void gonder(); };
    window.addEventListener("pagehide", ayril);
    return () => {
      clearInterval(aralik);
      void gonder();
      v.removeEventListener("timeupdate", zaman);
      v.removeEventListener("seeked", atla);
      v.removeEventListener("loadedmetadata", yuklendi);
      v.removeEventListener("pause", gonder);
      v.removeEventListener("ended", gonder);
      window.removeEventListener("pagehide", ayril);
    };
  }, [dersId, baslangic]);

  if (!kaynak) {
    return (
      <div className="grid aspect-video place-items-center rounded-2xl bg-murekkep p-6 text-center text-white/70">
        Bu dersin videosu yakında eklenecek.
      </div>
    );
  }
  return (
    <div>
      <video
        ref={video}
        src={kaynak}
        controls
        playsInline
        preload="metadata"
        controlsList="nodownload"
        onContextMenu={(e) => e.preventDefault()}
        className="aspect-video w-full rounded-2xl bg-black"
      />
      <p className={`mt-3 text-sm font-medium ${bitti ? "text-yesil" : "text-soluk"}`}>
        {bitti ? "✓ Bu ders izlendi olarak işaretlendi, puanın eklendi." : "Dersin %90'ını izlediğinde izlendi olarak işaretlenir ve puanın eklenir."}
      </p>
    </div>
  );
}
