import type { Light } from "@/lib/product";

const LEDS: { k: Light; x: number; y: number; label: string; lx: number; anchor: "start" | "end" }[] = [
  { k: "ready", x: 18, y: 20, label: "Ready", lx: 28, anchor: "start" },
  { k: "done", x: 142, y: 20, label: "Done", lx: 132, anchor: "end" },
  { k: "1618", x: 18, y: 66, label: "16/18", lx: 28, anchor: "start" },
  { k: "other", x: 142, y: 66, label: "Other", lx: 132, anchor: "end" },
  { k: "negative", x: 50, y: 88, label: "Negative", lx: 60, anchor: "start" },
];

/** The device's result panel, drawn flat, with the given lights on (blinking ones pulse). */
export function ResultPanel({ lit = [], blink = [], className = "w-40" }: { lit?: Light[]; blink?: Light[]; className?: string }) {
  return (
    <svg viewBox="0 0 160 104" className={className} role="img"
      aria-label={`Panel hasil: ${[...lit, ...blink].join(", ") || "tidak ada lampu"} menyala`}>
      <rect x="1" y="1" width="158" height="102" rx="14" fill="#fff" stroke="rgb(28 42 110 / .14)" />
      <text x="80" y="47" textAnchor="middle" fontFamily="var(--font-lora), Georgia, serif" fontWeight="700" fontSize="18" fill="#e0458a">HPV</text>
      {LEDS.map((l) => {
        const on = lit.includes(l.k), bl = blink.includes(l.k);
        const col = l.k === "other" ? "#ff9a2e" : "#2fbf6c";
        return (
          <g key={l.k}>
            {(on || bl) && <circle cx={l.x} cy={l.y} r="10" fill={col} opacity=".25" className={bl ? "animate-pulse" : ""} />}
            <circle cx={l.x} cy={l.y} r="5" fill={on || bl ? col : "#e4e6ee"} stroke={on || bl ? "#fff" : "#c9cdd9"}
              className={bl ? "animate-pulse" : ""} />
            <text x={l.lx} y={l.y + 4} textAnchor={l.anchor} fontSize="11" fontWeight="700" fill="#1c2a6e">{l.label}</text>
          </g>
        );
      })}
    </svg>
  );
}
