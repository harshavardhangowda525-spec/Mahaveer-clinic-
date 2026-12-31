/** The dental arch: 16 upper teeth laid along a half ellipse.
 *  It is the site's one ornament (logo, hero frame, scroll progress). */
const WIDTHS = [10.5, 11, 11.5, 8, 8, 8.5, 7.5, 9.5, 9.5, 7.5, 8.5, 8, 8, 11.5, 11, 10.5];

export type Tooth = { x: number; y: number; r: number; w: number };

export function archTeeth(cx: number, cy: number, rx: number, ry: number, fill = 0.78): Tooth[] {
  const N = 720;
  const pts = Array.from({ length: N + 1 }, (_, i) => {
    const t = Math.PI - (Math.PI * i) / N;
    return [cx + rx * Math.cos(t), cy - ry * Math.sin(t)] as const;
  });
  const lengths = [0];
  for (let i = 1; i <= N; i++)
    lengths.push(lengths[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const scale = lengths[N] / WIDTHS.reduce((a, b) => a + b, 0);
  const round = (n: number) => Math.round(n * 100) / 100;
  let walked = 0;
  return WIDTHS.map((w) => {
    const target = (walked + w / 2) * scale;
    walked += w;
    const i = Math.min(N - 1, Math.max(1, lengths.findIndex((l) => l >= target)));
    const angle = Math.atan2(pts[i + 1][1] - pts[i - 1][1], pts[i + 1][0] - pts[i - 1][0]);
    return { x: round(pts[i][0]), y: round(pts[i][1]), r: round((angle * 180) / Math.PI), w: round(w * scale * fill) };
  });
}
