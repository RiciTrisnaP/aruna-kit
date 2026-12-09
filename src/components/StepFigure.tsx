import Image from "next/image";
import anchors from "@/data/step-anchors.json";
import type { Mark } from "@/lib/product";

const A = anchors as Record<string, Record<string, number[]>>;
const POS = {
  above: "-translate-x-1/2 -translate-y-[140%]",
  below: "-translate-x-1/2 translate-y-[45%]",
  left: "-translate-x-[115%] -translate-y-1/2",
  right: "translate-x-[15%] -translate-y-1/2",
} as const;
const TONE = { pink: "bg-rose text-white", navy: "bg-navy text-white", green: "bg-[#2fbf6c] text-white" } as const;

/** A step picture with its callouts placed where the 3D scene put them (anchors projected in Blender). */
export function StepFigure({ src, render, marks = [], n, priority = false }: {
  src: string; render?: string; marks?: Mark[]; n?: string; priority?: boolean;
}) {
  const at = (k: string) => (render ? A[render]?.[k] : undefined);
  return (
    <div className="step-stage relative overflow-hidden rounded-[26px]">
      <Image src={src} alt="" width={960} height={720} unoptimized priority={priority} className="w-full" />
      {marks.map((m, i) => {
        if (m.kind === "chip") {
          const p = at(m.at);
          if (!p) return null;
          return (
            <span key={i} className={`absolute whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold shadow-md sm:text-sm ${POS[m.pos ?? "above"]} ${TONE[m.tone ?? "pink"]}`}
              style={{ left: `${clamp(p[0])}%`, top: `${p[1]}%` }}>{m.label}</span>
          );
        }
        const a = at(m.from), b = at(m.to);
        if (!a || !b) return null;
        // a measuring bar alongside the swab: offset a little off the shaft, with end ticks
        const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
        const ox = (-dy / len) * 6, oy = (dx / len) * 6 * (4 / 3);
        return (
          <svg key={i} viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
            <g stroke="#e0458a" strokeWidth="0.5" vectorEffect="non-scaling-stroke" fill="none">
              <line x1={a[0] - ox} y1={a[1] - oy} x2={b[0] - ox} y2={b[1] - oy} strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeDasharray="6 4" />
              <line x1={a[0] - ox * 0.4} y1={a[1] - oy * 0.4} x2={a[0] - ox * 1.6} y2={a[1] - oy * 1.6} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
              <line x1={b[0] - ox * 0.4} y1={b[1] - oy * 0.4} x2={b[0] - ox * 1.6} y2={b[1] - oy * 1.6} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            </g>
          </svg>
        );
      })}
      {marks.filter((m) => m.kind === "span").map((m, i) => {
        if (m.kind !== "span") return null;
        const a = at(m.from), b = at(m.to);
        if (!a || !b) return null;
        const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
        const cx = (a[0] + b[0]) / 2 + (dy / len) * 6 * 1.9, cy = (a[1] + b[1]) / 2 - (dx / len) * 6 * 2.5;
        return (
          <span key={`l${i}`} className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose px-3 py-1 text-xs font-bold text-white shadow-md sm:text-sm"
            style={{ left: `${cx}%`, top: `${cy}%` }}>{m.label}</span>
        );
      })}
      {n && <span className="absolute left-4 top-4 grid size-10 place-items-center rounded-full bg-navy font-display text-base font-bold text-white">{n}</span>}
    </div>
  );
}

const clamp = (x: number) => Math.min(88, Math.max(12, x));
