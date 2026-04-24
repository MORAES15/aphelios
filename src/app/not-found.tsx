import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Out of orbit",
};

export default function NotFound() {
  return (
    <article className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-start justify-center px-6 py-20 sm:py-28">
      <p
        data-enter="one"
        className="font-mono text-[11px] uppercase tracking-[0.42em] text-signal/55"
      >
        404 · Out of orbit
      </p>

      <h1
        data-enter="two"
        className="mt-10 font-serif text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.08] tracking-[-0.01em] text-signal"
      >
        No signal at this coordinate.
      </h1>

      <p
        data-enter="three"
        className="mt-6 max-w-lg font-serif text-[1.125rem] leading-[1.68] text-signal/72"
      >
        The path requested is not part of this surface. Every canonical
        coordinate is reachable from the index.
      </p>

      <Link
        data-enter="four"
        href="/"
        className="mt-12 font-mono text-[11px] uppercase tracking-[0.42em] text-signal/75 transition-colors hover:text-signal"
      >
        ← Return to index
      </Link>
    </article>
  );
}
