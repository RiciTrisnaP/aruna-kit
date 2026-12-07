/** Aruna lotus: pink petals rising from blue leaves, as on the device and the kit box. */
export function Lotus({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 56" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="lotus-pink" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6a3c8" />
          <stop offset="1" stopColor="#e0458a" />
        </linearGradient>
        <linearGradient id="lotus-blue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8fb0f4" />
          <stop offset="1" stopColor="#4f73da" />
        </linearGradient>
      </defs>
      <path d="M32 4C38 13 39 25 32 36C25 25 26 13 32 4Z" fill="url(#lotus-pink)" />
      <path d="M14 14C24 16 31 25 32 36C21 34 14 26 14 14Z" fill="url(#lotus-pink)" opacity=".85" />
      <path d="M50 14C40 16 33 25 32 36C43 34 50 26 50 14Z" fill="url(#lotus-pink)" opacity=".85" />
      <path d="M4 30C14 28 26 32 32 40C22 46 10 42 4 30Z" fill="url(#lotus-blue)" />
      <path d="M60 30C50 28 38 32 32 40C42 46 54 42 60 30Z" fill="url(#lotus-blue)" />
      <path d="M18 44C24 40 40 40 46 44C40 52 24 52 18 44Z" fill="url(#lotus-blue)" opacity=".9" />
    </svg>
  );
}

export function Wordmark({ small = false }: { small?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <Lotus className={small ? "size-8" : "size-10"} />
      <span className="leading-none">
        <span className={`block font-display font-bold tracking-wide text-ink ${small ? "text-lg" : "text-xl"}`}>ARUNA</span>
        <span className="block text-[0.62rem] font-extrabold tracking-[0.22em] text-rose">HPV HOME</span>
      </span>
    </span>
  );
}

/** Soft pink ribbons drifting across a corner, like the deck cover. Purely decorative. */
export function Ribbons({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 400" preserveAspectRatio="none" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="ribbon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f7b6d2" stopOpacity="0" />
          <stop offset=".35" stopColor="#f39ac2" stopOpacity=".75" />
          <stop offset="1" stopColor="#e86aa6" stopOpacity=".55" />
        </linearGradient>
        <linearGradient id="ribbon2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbd3e6" stopOpacity=".9" />
          <stop offset="1" stopColor="#f08cbb" stopOpacity=".2" />
        </linearGradient>
      </defs>
      <path d="M0 120C120 40 220 200 340 150S520 20 600 60V100C520 70 430 200 330 220S110 120 0 190Z" fill="url(#ribbon)" />
      <path d="M60 330C180 260 260 360 380 300S540 210 600 240V270C540 250 470 340 370 350S170 300 60 360Z" fill="url(#ribbon2)" />
    </svg>
  );
}
