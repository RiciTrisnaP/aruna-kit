const ios = process.env.NEXT_PUBLIC_APP_STORE_URL || "#unduh";
const android = process.env.NEXT_PUBLIC_PLAY_STORE_URL || "#unduh";

/** Download buttons for the Aruna app (store links come from the environment). */
export function StoreButtons({ dark = false }: { dark?: boolean }) {
  const cls = `inline-flex items-center gap-3 rounded-xl px-4 py-2.5 transition hover:-translate-y-px ${
    dark ? "bg-white text-navy" : "bg-navy text-white dark:bg-white dark:text-navy"}`;
  return (
    <div className="flex flex-wrap gap-3">
      <a href={ios} className={cls}>
        <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden="true">
          <path d="M16.37 12.73c-.02-2.36 1.93-3.5 2.02-3.55-1.1-1.61-2.82-1.83-3.43-1.85-1.46-.15-2.85.86-3.59.86-.74 0-1.88-.84-3.09-.82-1.59.02-3.06.93-3.88 2.35-1.65 2.87-.42 7.12 1.19 9.45.79 1.14 1.73 2.42 2.96 2.37 1.19-.05 1.64-.77 3.07-.77 1.44 0 1.84.77 3.09.74 1.28-.02 2.09-1.16 2.87-2.3.9-1.32 1.27-2.6 1.29-2.67-.03-.01-2.48-.95-2.5-3.79zM14.02 5.79c.65-.79 1.09-1.89.97-2.98-.94.04-2.07.62-2.74 1.41-.6.7-1.13 1.81-.99 2.88 1.04.08 2.11-.53 2.76-1.31z" />
        </svg>
        <span className="text-left leading-tight"><span className="block text-[0.65rem] opacity-75">Unduh di</span><span className="block font-bold">App Store</span></span>
      </a>
      <a href={android} className={cls}>
        <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
          <path d="M4 3.2v17.6c0 .4.4.6.7.4L14 12 4.7 2.8c-.3-.2-.7 0-.7.4z" fill="#5b84e6" />
          <path d="m14 12 3 3-10.9 6.2L14 12z" fill="#e0458a" />
          <path d="M14 12 6.1 2.8 17 9l-3 3z" fill="#2fbf6c" />
          <path d="m17 9 3.2 1.8c.7.4.7 1.1 0 1.5L17 15l-3-3 3-3z" fill="#f2c230" />
        </svg>
        <span className="text-left leading-tight"><span className="block text-[0.65rem] opacity-75">Dapatkan di</span><span className="block font-bold">Google Play</span></span>
      </a>
    </div>
  );
}
