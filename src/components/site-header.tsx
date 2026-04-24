import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="w-full">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-8 sm:px-10 sm:py-10">
        <Link
          href="/"
          aria-label="Aphelios Group · home"
          className="font-mono text-[11px] uppercase tracking-[0.42em] text-signal/85 transition-colors duration-300 hover:text-signal"
        >
          Aphelios Group
        </Link>

        <div className="hidden items-center gap-3 sm:flex">
          <span
            aria-hidden="true"
            className="h-px w-10 bg-signal/20"
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.36em] text-signal/35">
            Est. MMXXVI
          </span>
        </div>

        <span
          aria-hidden="true"
          className="font-mono text-[10px] uppercase tracking-[0.36em] text-signal/35 sm:hidden"
        >
          MMXXVI
        </span>
      </div>
    </header>
  );
}
