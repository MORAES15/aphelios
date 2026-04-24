import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thesis",
  description:
    "The name, the symbol, and the civilisational premise of Aphelios Group.",
};

export default function ThesisPage() {
  return (
    <article className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-6 py-20 sm:py-28">
      <header
        className="flex items-baseline justify-between"
        data-enter="one"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.42em] text-signal/55">
          Thesis
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.36em] text-signal/35">
          I / V
        </p>
      </header>

      <Section numeral="I" title="Frontier">
        <h1 className="font-serif text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.08] tracking-[-0.01em] text-balance text-signal">
          Human capability is the frontier.
        </h1>

        <p>
          The frontier is not a place, a decade, or an industry. It is the
          collective capacity of a civilisation to heal, to learn, to
          compute, to decide, and to sustain. Each of these verbs expands.
          None of them is finished.
        </p>

        <p>
          Aphelios Group builds and backs the companies that expand this
          capacity. We do not organise ourselves around sectors. We look for
          primitives: knowledge, health, infrastructure, software,
          intelligence, and the systems that remain useful across cycles.
        </p>

        <p className="text-signal">
          We seek signals before they become consensus.
        </p>
      </Section>

      <Section numeral="II" title="The name">
        <p>
          <em>Aphelios</em> is Greek in form. <em>Apo</em> means <em>away
          from</em>. <em>Hēlios</em> means <em>sun</em>. In celestial
          mechanics the aphelion is the point of an elliptical orbit farthest
          from its primary body. Earth reaches its aphelion in July each
          year, at roughly one hundred and fifty two million kilometres from
          the sun.
        </p>

        <p>
          The aphelion is not escape velocity. It is not exit. It is the
          most disciplined point of a long orbit, the moment when direction
          must be chosen with the least light. Aphelios is named for that
          discipline.
        </p>
      </Section>

      <Section numeral="III" title="The symbol">
        <p>
          The mark is the Pioneer pulsar map. Frank Drake and Carl Sagan
          drew it in 1971, for plaques affixed to the Pioneer 10 and Pioneer
          11 spacecraft, to identify the origin of the craft to any
          civilisation that might one day recover it. The same diagram
          appeared on the cover of the Voyager Golden Record in 1977. The
          two Voyager probes remain the most distant human objects in
          existence.
        </p>

        <p>
          Fourteen radial lines encode the position of the sun relative to
          fourteen pulsars. Each line carries its pulsar's rotation period
          in binary, drawn as segmented ticks. A single longer line extends
          to the centre of the galaxy.
        </p>

        <p>
          The map is a coordinate written for strangers, in a language they
          have not yet learned. It is the mark of Aphelios Group because it
          remains true regardless of time, audience, or address.
        </p>
      </Section>

      <Section numeral="IV" title="Cosmos">
        <p>
          Every durable institution is eventually read against the history
          of civilisation. Every civilisational step is eventually read
          against the cosmos.
        </p>

        <p>
          Aphelios operates on a premise: the improvement of terrestrial
          capability, in medicine, in infrastructure, in intelligence, in
          how humans learn and decide, is the prerequisite for any further
          step outward. There is no cosmic trajectory without a stable
          orbit first.
        </p>

        <p>
          We do not write the cosmic chapter. We back the capability that
          makes it possible to keep writing at all.
        </p>
      </Section>

      <Section numeral="V" title="Coda" last>
        <div className="font-serif text-[clamp(1.25rem,2.4vw,1.65rem)] leading-[1.4] text-signal">
          <p>Signals before consensus.</p>
          <p className="mt-2">Systems over trends.</p>
          <p className="mt-2">Permanence over noise.</p>
          <p className="mt-2">Conviction over movement.</p>
        </div>

        <p className="mt-10 font-serif italic text-signal/85">
          The frontier is not a place. It is a discipline of thought.
        </p>

        <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.42em] text-signal/55">
          Origin · Distance · Direction
        </p>
      </Section>

      <nav
        data-reveal
        aria-label="Page"
        className="mt-16 flex items-center justify-between border-t border-signal/10 pt-6 font-mono text-[10px] uppercase tracking-[0.36em] text-signal/50"
      >
        <Link href="/" className="transition-colors hover:text-signal">
          ← Index
        </Link>
        <Link
          href="/manifesto"
          className="transition-colors hover:text-signal"
        >
          Manifesto →
        </Link>
      </nav>
    </article>
  );
}

function Section({
  numeral,
  title,
  children,
  last = false,
}: {
  numeral: string;
  title: string;
  children: React.ReactNode;
  last?: boolean;
}) {
  return (
    <section
      data-reveal
      className={`mt-20 ${last ? "" : "border-b border-signal/[0.07] pb-20"}`}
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

      <div className="mt-8 space-y-6 font-serif text-[1.0625rem] leading-[1.72] text-signal/78">
        {children}
      </div>
    </section>
  );
}
