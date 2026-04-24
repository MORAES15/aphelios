import Link from "next/link";

const links = [
  { href: "/thesis", label: "Thesis", numeral: "I" },
  { href: "/manifesto", label: "Manifesto", numeral: "II" },
  { href: "/iconography", label: "Iconography", numeral: "III" },
  { href: "/horizon", label: "Horizon", numeral: "IV" },
  { href: "/contact", label: "Contact", numeral: "V" },
];

export function SiteFooter() {
  return (
    <footer className="w-full border-t border-signal/10">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-10 px-6 py-10 sm:flex-row sm:items-end sm:justify-between sm:gap-16 sm:px-10">
        <nav
          aria-label="Site sections"
          className="flex flex-wrap gap-x-10 gap-y-4"
        >
          {links.map(({ href, label, numeral }) => (
            <Link
              key={href}
              href={href}
              className="group inline-flex items-baseline gap-2 font-mono text-[11px] uppercase tracking-[0.32em] text-signal/70 transition-colors duration-300 hover:text-signal"
            >
              <span className="text-signal/40 transition-colors duration-300 group-hover:text-signal/70">
                {numeral}
              </span>
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <p className="font-mono text-[10px] uppercase tracking-[0.36em] text-signal/50 sm:text-right">
          © {new Date().getFullYear()} Aphelios Group
        </p>
      </div>
    </footer>
  );
}
