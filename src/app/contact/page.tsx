import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description: "For founders, operators, and aligned partners.",
};

const EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";

export default function ContactPage() {
  return (
    <article className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-6 py-20 sm:py-28">
      <header className="flex items-baseline justify-between" data-enter="one">
        <p className="font-mono text-[11px] uppercase tracking-[0.42em] text-signal/55">
          Contact
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.36em] text-signal/35">
          V / V
        </p>
      </header>

      <h1
        data-enter="two"
        className="mt-10 font-serif text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.08] tracking-[-0.01em] text-balance text-signal"
      >
        For founders, operators, and aligned partners.
      </h1>

      <div data-enter="three" className="mt-14 flex flex-col gap-6">
        {EMAIL ? (
          <a
            href={`mailto:${EMAIL}`}
            className="group inline-flex w-fit items-baseline gap-3 font-serif text-[clamp(1.35rem,2.4vw,1.85rem)] text-signal"
          >
            <span className="border-b border-signal/30 pb-1 transition-colors duration-300 group-hover:border-signal">
              {EMAIL}
            </span>
            <span
              aria-hidden="true"
              className="font-mono text-[11px] uppercase tracking-[0.32em] text-signal/45 transition-all duration-300 group-hover:translate-x-1 group-hover:text-signal/85"
            >
              →
            </span>
          </a>
        ) : (
          <p className="font-serif text-[clamp(1.35rem,2.4vw,1.85rem)] text-signal/60">
            Channel opening shortly.
          </p>
        )}

        <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-signal/40">
          Messages are read. Replies are selective.
        </p>
      </div>

      <nav
        data-enter="four"
        aria-label="Page"
        className="mt-20 flex items-center justify-between border-t border-signal/10 pt-6 font-mono text-[10px] uppercase tracking-[0.36em] text-signal/50"
      >
        <Link
          href="/horizon"
          className="transition-colors hover:text-signal"
        >
          ← Horizon
        </Link>
        <Link href="/" className="transition-colors hover:text-signal">
          Index →
        </Link>
      </nav>
    </article>
  );
}
