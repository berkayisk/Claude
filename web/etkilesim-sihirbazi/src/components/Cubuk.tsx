export function Cubuk({ yuzde, etiket }: { yuzde: number; etiket?: string }) {
  const y = Math.max(0, Math.min(100, Math.round(yuzde)));
  return (
    <div>
      {etiket && (
        <div className="mb-1.5 flex justify-between text-xs font-medium text-soluk">
          <span>{etiket}</span>
          <span>%{y}</span>
        </div>
      )}
      <div className="h-2 overflow-hidden rounded-full bg-cizgi" role="progressbar" aria-valuenow={y} aria-valuemin={0} aria-valuemax={100} aria-label={etiket ?? "İlerleme"}>
        <div className="h-full rounded-full bg-murekkep transition-[width] duration-500" style={{ width: `${y}%` }} />
      </div>
    </div>
  );
}
