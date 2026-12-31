import { archTeeth } from "@/lib/arch";

export function ArchTeeth({ cx, cy, rx, ry, depth, className, animated = false, fill }: {
  cx: number; cy: number; rx: number; ry: number; depth: number; className?: string; animated?: boolean; fill?: number;
}) {
  return archTeeth(cx, cy, rx, ry, fill).map((t, i) => (
    <rect
      key={i}
      x={-t.w / 2} y={-depth / 2} width={t.w} height={depth} rx={Math.min(t.w, depth) * 0.36}
      transform={`translate(${t.x} ${t.y}) rotate(${t.r})`}
      className={`${className ?? ""} ${animated ? "tooth-in" : ""}`}
      style={animated ? ({ "--i": Math.abs(i - 7.5) } as React.CSSProperties) : undefined}
    />
  ));
}

/** Logo mark: the arch cradling a single point of light. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 56" className={className} aria-hidden fill="currentColor">
      <ArchTeeth cx={32} cy={48} rx={24} ry={38} depth={7.5} fill={0.8} />
      <circle cx="32" cy="40" r="4.5" />
    </svg>
  );
}
