import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Manifesto",
  description:
    "Aphelios takes its name from distance. The aphelion is not escape. It is the most disciplined point of a long orbit.",
};

export default function ManifestoPage() {
  return (
    <article className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-6 py-20 sm:py-28">
      <header className="flex items-baseline justify-between" data-enter="one">
        <p className="font-mono text-[11px] uppercase tracking-[0.42em] text-signal/55">
          Manifesto
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.36em] text-signal/35">
          II / V
        </p>
      </header>

      <div
        data-enter="two"
        className="mt-12 space-y-7 font-serif text-[1.15rem] leading-[1.7] text-signal/85"
      >
        <p className="text-signal">
          Human progress has always depended on orientation.
        </p>

        <p>
          We crossed frontiers before certainty existed. We mapped seas
          before they had coasts. We built institutions before there were
          laws for them. We sent instruments into deep space carrying signs
          of our origin, written in the only language common to all
          possible readers: the rhythm of an atom, the turning of a star.
        </p>

        <p>
          Some of those instruments are still travelling. They carry a
          coordinate meant for strangers and a record that someone capable
          of building sent them outward. The coordinate remains true.
          Distance only clarifies it.
        </p>

        <p className="font-serif italic text-signal">
          The frontier is not a place. It is a discipline of thought.
        </p>

        <p>
          Aphelios takes its name from distance. The aphelion is the far
          point of an orbit, where the centre is no longer close and
          direction matters more than light. It is not escape. It is not
          exit. It is the moment in a long trajectory when the hand must be
          steadiest and the eye most exact.
        </p>

        <p>
          Institutions that last are built at this distance. They are read
          across decades, not quarters. What endures is what was built
          quietly, long enough ago that its origin no longer needs
          defending.
        </p>

        <p>
          We prefer what is slow enough to compound. We do not move at the
          speed of announcements. A commitment that would dissolve before
          its first decade is not a commitment we recognise.
        </p>

        <p>
          Human capability is the frontier. Every verb that matters, to
          heal, to learn, to compute, to decide, to sustain, is still
          expanding. None of them is finished. The work is not to hurry
          them. The work is to keep the orbit honest.
        </p>
      </div>

      <p
        data-enter="three"
        className="mt-16 font-mono text-[11px] uppercase tracking-[0.42em] text-signal/55"
      >
        Origin · Distance · Direction
      </p>

      <nav
        data-enter="four"
        aria-label="Page"
        className="mt-16 flex items-center justify-between border-t border-signal/10 pt-6 font-mono text-[10px] uppercase tracking-[0.36em] text-signal/50"
      >
        <Link href="/thesis" className="transition-colors hover:text-signal">
          ← Thesis
        </Link>
        <Link
          href="/iconography"
          className="transition-colors hover:text-signal"
        >
          Iconography →
        </Link>
      </nav>
    </article>
  );
}
