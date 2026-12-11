"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import parts from "@/data/kit-parts.json";
import { KIT_PARTS } from "@/lib/product";

type Key = (typeof KIT_PARTS)[number]["k"];
const COLOURS = parts.colours as Record<string, number[]>;
const CENTRES = parts.centres as Record<string, number[]>;
const [W, H] = parts.size;

/**
 * The opened kit in 2D with every part findable: click a part in the picture, its pin or its name in the
 * list, and it lights up while the rest fades and its description opens; click it again to close. Which part is under the pointer comes from an id map rendered with the
 * picture (kit-2d-ids.png, one flat colour per part), so the outline follows the real shape.
 */
export function KitExplorer() {
  const [active, setActive] = useState<Key | null>(null);
  const [hover, setHover] = useState<Key | null>(null);
  const lit = hover ?? active;                       // what the picture and the titles highlight
  const toggle = useCallback((k: Key | null) => setActive((cur) => (k && cur !== k ? k : null)), []);
  const ids = useRef<Uint8ClampedArray | null>(null);
  const overlay = useRef<HTMLCanvasElement>(null);
  const masks = useRef<Record<string, Uint8Array>>({});

  // read the id map once and split it into one mask per part
  useEffect(() => {
    const img = new window.Image();
    img.src = "/kit-2d-ids.png";
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = W;
      c.height = H;
      const x = c.getContext("2d", { willReadFrequently: true })!;
      x.drawImage(img, 0, 0);
      const d = x.getImageData(0, 0, W, H).data;
      ids.current = d;
      const m: Record<string, Uint8Array> = {};
      for (const k of Object.keys(COLOURS)) m[k] = new Uint8Array(W * H);
      for (let i = 0; i < W * H; i++) {
        const k = keyAt(d, i);
        if (k) m[k][i] = 1;
      }
      masks.current = m;
    };
  }, []);

  // draw: the active part tinted with a pink edge, everything else faded toward the page colour
  useEffect(() => {
    const cv = overlay.current;
    if (!cv) return;
    const x = cv.getContext("2d")!;
    x.clearRect(0, 0, W, H);
    if (!lit || !masks.current[lit]) return;
    const page = getComputedStyle(document.documentElement).getPropertyValue("--color-sky").trim() || "#eef0fb";
    const [pr, pg, pb] = hex(page);
    const out = x.createImageData(W, H);
    const o = out.data;
    const me = masks.current[lit];
    for (let i = 0; i < W * H; i++) {
      const any = ids.current && keyAt(ids.current, i);
      if (me[i]) {
        const edge = !me[i - 1] || !me[i + 1] || !me[i - W] || !me[i + W];
        o.set(edge ? [224, 69, 138, 255] : [224, 69, 138, 40], i * 4);
      } else if (any) {
        o.set([pr, pg, pb, 175], i * 4);
      }
    }
    x.putImageData(out, 0, 0);
  }, [lit]);

  const partAt = useCallback((e: React.MouseEvent<HTMLDivElement>): Key | null => {
    if (!ids.current) return null;
    const r = e.currentTarget.getBoundingClientRect();
    const px = Math.floor(((e.clientX - r.left) / r.width) * W);
    const py = Math.floor(((e.clientY - r.top) / r.height) * H);
    if (px < 0 || py < 0 || px >= W || py >= H) return null;
    return (keyAt(ids.current, py * W + px) as Key) ?? null;
  }, []);

  const info = KIT_PARTS.find((p) => p.k === active);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-start">
      <div className={`relative select-none ${hover ? "cursor-pointer" : ""}`}
        onClick={(e) => toggle(partAt(e))} onMouseMove={(e) => setHover(partAt(e))} onMouseLeave={() => setHover(null)}>
        <Image src="/kit-2d.webp" alt="Isi kit Aruna: alat, vial, penampung urine dalam kantong, kartu kit, petunjuk pakai, baki dan kotak"
          width={W} height={H} unoptimized className="w-full" />
        <canvas ref={overlay} width={W} height={H} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />
        {KIT_PARTS.map((p, i) => CENTRES[p.k] && (
          <button key={p.k} type="button" aria-label={p.t} aria-pressed={active === p.k}
            onClick={(e) => { e.stopPropagation(); toggle(p.k); }}
            onMouseEnter={() => setHover(p.k)} onMouseLeave={() => setHover(null)}
            className={`absolute grid size-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-[10px] font-bold shadow-md transition sm:size-7 sm:text-xs ${
              lit === p.k ? "scale-110 bg-rose text-white" : "bg-white text-navy ring-1 ring-navy/20"}`}
            style={{ left: `${CENTRES[p.k][0]}%`, top: `${CENTRES[p.k][1]}%` }}>
            {i + 1}
          </button>
        ))}
      </div>

      <div>
        <ol className="grid content-start gap-1">
          {KIT_PARTS.map((p, i) => (
            <li key={p.k}>
              <button type="button" aria-expanded={active === p.k} onClick={() => toggle(p.k)}
                onMouseEnter={() => setHover(p.k)} onMouseLeave={() => setHover(null)}
                className={`flex w-full items-start gap-3 rounded-2xl px-3 py-2 text-left transition ${active === p.k ? "bg-rose/10" : ""}`}>
                <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold ${lit === p.k ? "bg-rose text-white" : "bg-ink/10 text-ink"}`}>{i + 1}</span>
                <span>
                  <span className={`flex items-center gap-2 font-semibold transition-colors ${lit === p.k ? "text-rose" : "text-ink"}`}>
                    {p.t}
                    <svg viewBox="0 0 12 12" className={`size-3 text-mist transition-transform ${active === p.k ? "rotate-180" : ""}`} aria-hidden>
                      <path d="M2 4.5 6 8l4-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className={`grid text-sm text-mist transition-[grid-template-rows,padding] duration-200 ${active === p.k ? "grid-rows-[1fr] pt-1" : "grid-rows-[0fr]"}`}>
                    <span className="overflow-hidden">{p.d}</span>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ol>
        <p className="sr-only" aria-live="polite">{info ? `${info.t}: ${info.d}` : ""}</p>
      </div>
    </div>
  );
}

function keyAt(d: Uint8ClampedArray, i: number): string | undefined {
  const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2];
  for (const [k, c] of Object.entries(COLOURS)) {
    if (Math.abs(c[0] - r) < 12 && Math.abs(c[1] - g) < 12 && Math.abs(c[2] - b) < 12) return k;
  }
  return undefined;
}

function hex(s: string): [number, number, number] {
  const m = s.replace("#", "");
  const n = parseInt(m.length === 3 ? m.split("").map((c) => c + c).join("") : m, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
