import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Horizon",
  description:
    "The time unit of Aphelios is the decade, not the quarter.",
};

export default function HorizonPage() {
  return (
    <article className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-6 py-20 sm:py-28">
      <header
        className="flex items-baseline justify-between"
        data-enter="one"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.42em] text-signal/55">
          Horizon
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.36em] text-signal/35">
          IV / V
        </p>
      </header>

      <h1
        data-enter="two"
        className="mt-10 font-serif text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.08] tracking-[-0.01em] text-balance text-signal"
      >
        The time unit is the decade.
      </h1>

      <div
        data-enter="three"
        className="mt-12 space-y-6 font-serif text-[1.0625rem] leading-[1.72] text-signal/78"
      >
        <p>
          The standard unit of account in modern capital is the quarter.
          The standard unit of account in civilisational improvement is
          considerably longer. Aphelios operates on the longer clock.
        </p>

        <p>
          A decade is the minimum honest interval for measuring whether an
          institution has built something. Anything shorter is weather, not
          climate.
        </p>

        <p className="text-signal">
          We build and back enduring companies at the frontiers of human
          capability. We organise around primitives rather than sectors.
        </p>
      </div>

      <Section numeral="I" title="Capital">
        <p>
          Our capital is private, patient, and our own. We do not raise
          from third parties. We do not pool, gate, or return on a schedule
          external to the work itself.
        </p>
        <p>
          Patience is not a virtue here. It is a structural property of the
          vehicle. Without patience, the vehicle would not be honest to
          its own thesis.
        </p>
      </Section>

      <Section numeral="II" title="Role">
        <p>
          Our role, in order, is allocation, construction, and operating
          discipline. The order is not decorative. Each step presupposes
          the ones before it.
        </p>
        <p>
          Allocation without construction is speculation. Construction
          without operating discipline is expensive theatre. All three,
          applied across a decade, is an institution.
        </p>
      </Section>

      <Section numeral="III" title="Commitment">
        <p>
          We take minority and majority positions. We sit on boards where
          we can contribute and stay out of them where we cannot. We do
          not publish portfolio lists. We do not announce. A commitment
          that requires announcement to exist is usually not a commitment.
        </p>
        <p>
          We prefer to work with founders and operators who share the same
          clock. The alignment on horizon precedes the alignment on terms.
        </p>
      </Section>

      <section
        data-reveal
        className="mt-20 border-t border-signal/10 pt-12"
      >
        <p className="font-serif italic text-signal/85">
          A longer clock is the only clock honest enough to report whether
          anything has been built.
        </p>

        <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.42em] text-signal/55">
          Origin · Distance · Direction
        </p>
      </section>

      <nav
        data-reveal
        aria-label="Page"
        className="mt-16 flex items-center justify-between border-t border-signal/10 pt-6 font-mono text-[10px] uppercase tracking-[0.36em] text-signal/50"
      >
        <Link
          href="/iconography"
          className="transition-colors hover:text-signal"
        >
          ← Iconography
        </Link>
        <Link
          href="/contact"
          className="transition-colors hover:text-signal"
        >
          Contact →
        </Link>
      </nav>
    </article>
  );
}

function Section({
  numeral,
  title,
  children,
}: {
  numeral: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      data-reveal
      className="mt-16 border-t border-signal/[0.07] pt-10"
    >
      <div className="flex items-baseline gap-5">
        <span className="font-mono text-[10px] uppercase tracking-[0.42em] text-signal/40">
          {numeral}
        </span>
        <span
          aria-hidden="true"
          className="h-px w-12 bg-signal/15"
        />
        <span className="font-mono text-[11px] uppercase tracking-[0.42em] text-signal/65">
          {title}
        </span>
      </div>

      <div className="mt-6 space-y-5 font-serif text-[1rem] leading-[1.7] text-signal/75">
        {children}
      </div>
    </section>
  );
}
