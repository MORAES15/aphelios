/* eslint-disable @next/next/no-img-element */
import { PulsarMap } from "@/components/pulsar-map";

export default function HomePage() {
  return (
    <>
      {/* ············· SECTION I · COORDINATE ············· */}
      <section className="relative flex min-h-[88vh] flex-col px-6 pt-6 pb-32 sm:px-10 sm:pt-10 sm:pb-40">
        <SectionLabel numeral="I" title="Coordinate" />

        <div className="mx-auto mt-16 grid w-full max-w-[1500px] grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-20">
          <div
            data-enter="symbol"
            className="flex items-center justify-center lg:col-span-6 lg:justify-start"
          >
            <PulsarMap
              className="h-auto w-[min(60vmin,620px)] object-contain text-signal"
              title="Aphelios Group"
            />
          </div>

          <div className="flex flex-col items-start lg:col-span-6">
            <h1
              data-enter="one"
              className="hero-mass font-serif text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.04] tracking-[-0.015em] text-balance text-signal"
            >
              At distance, direction matters.
            </h1>

            <div
              data-enter="two"
              className="mt-8 flex max-w-lg flex-col gap-2 font-serif text-[clamp(1rem,1.35vw,1.25rem)] leading-[1.55]"
            >
              <p className="text-signal/82">
                A privately held capital and operating group.
              </p>
              <p className="text-signal/55">
                For builders at the frontiers of human capability.
              </p>
            </div>

            <p
              data-enter="three"
              aria-label="Origin. Distance. Direction."
              className="mt-16 font-mono text-[11px] uppercase tracking-[0.42em] text-signal/50"
            >
              Origin · Distance · Direction
            </p>
          </div>
        </div>
      </section>

      <SectionRule />

      {/* ············· SECTION II · ORIGIN (HYDROGEN) ············· */}
      <section className="relative grid grid-cols-1 gap-16 px-6 py-32 sm:px-10 sm:py-48 lg:grid-cols-12 lg:gap-24">
        <SectionLabel numeral="II" title="Origin" className="lg:col-span-12" />

        <div
          data-reveal
          className="flex items-center justify-center lg:col-span-5 lg:col-start-1"
        >
          <img
            src="/asset-3.svg"
            alt="Hydrogen hyperfine transition"
            className="h-auto w-[min(42vmin,320px)] text-signal"
            draggable={false}
          />
        </div>

        <div
          data-reveal
          className="flex max-w-xl flex-col justify-center lg:col-span-6 lg:col-start-7"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.42em] text-signal/55">
            The unit of measure
          </p>
          <h2 className="mt-6 font-serif text-[clamp(1.75rem,3.6vw,2.5rem)] leading-[1.1] tracking-[-0.01em] text-signal">
            Every frontier begins with a shared constant.
          </h2>
          <div className="mt-8 space-y-5 font-serif text-[1.0625rem] leading-[1.7] text-signal/75">
            <p>
              The Pioneer plaques opened with the hyperfine transition of
              neutral hydrogen, the most abundant atom in the universe, a
              rhythm any observer would know. It was the first line of a
              letter written to strangers.
            </p>
            <p>
              Aphelios operates from a similar premise. Before direction,
              before distance, before thesis, there is a shared constant.
              Ours is patience measured in decades, not quarters.
            </p>
          </div>
        </div>
      </section>

      <SectionRule />

      {/* ············· SECTION III · SIGNAL (PULSAR) ············· */}
      <section className="relative flex flex-col items-center px-6 py-32 text-center sm:py-48">
        <SectionLabel numeral="III" title="Signal" centered />

        <p
          data-reveal
          className="mt-16 max-w-3xl font-serif text-[clamp(1.625rem,3.2vw,2.25rem)] leading-[1.2] tracking-[-0.01em] text-balance text-signal/90"
        >
          Fourteen pulsars. One origin. The discipline to point in a direction
          when the centre is no longer close.
        </p>

        <div
          data-reveal
          className="mt-20 flex w-full max-w-[1400px] justify-center"
        >
          <img
            src="/pulsar-map.svg"
            alt="Pulsar map"
            className="h-auto w-[min(70vmin,760px)] object-contain opacity-80"
            draggable={false}
          />
        </div>

        <p
          data-reveal
          className="mt-20 max-w-xl font-mono text-[11px] uppercase leading-relaxed tracking-[0.36em] text-signal/45"
        >
          Source · Pioneer 10 & 11 · 1972 / 1973 · echoed by Voyager 1 & 2 ·
          1977
        </p>
      </section>

      <SectionRule />

      {/* ············· SECTION IV · ORBIT (SOLAR SYSTEM) ············· */}
      <section className="relative flex flex-col px-6 py-32 sm:px-10 sm:py-48">
        <SectionLabel numeral="IV" title="Orbit" />

        <div className="mx-auto mt-16 flex w-full max-w-4xl flex-col items-start">
          <h2
            data-reveal
            className="font-serif text-[clamp(1.75rem,3.6vw,2.5rem)] leading-[1.1] tracking-[-0.01em] text-balance text-signal"
          >
            The aphelion is not escape.
            <br />
            It is the most disciplined point of a long orbit.
          </h2>
        </div>

        <div
          data-reveal
          className="mx-auto mt-20 w-full max-w-[1600px]"
        >
          <img
            src="/asset-4.svg"
            alt="Solar system diagram with trajectory"
            className="h-auto w-full"
            draggable={false}
          />
        </div>

        <div className="mx-auto mt-20 grid w-full max-w-4xl gap-12 sm:grid-cols-3">
          <TriadCell
            label="Origin"
            body="Consciousness of where we come from. Civilisational memory. The point of departure."
          />
          <TriadCell
            label="Distance"
            body="The capacity to operate far from the centre, far from consensus, far from noise."
          />
          <TriadCell
            label="Direction"
            body="The discipline that turns distance into trajectory. Without it, distance is isolation."
          />
        </div>
      </section>

      <SectionRule />

      {/* ············· SECTION V · WHO (FIGURES) ············· */}
      <section className="relative grid grid-cols-1 gap-16 px-6 py-32 sm:px-10 sm:py-48 lg:grid-cols-12 lg:gap-24">
        <SectionLabel numeral="V" title="Who" className="lg:col-span-12" />

        <div
          data-reveal
          className="flex max-w-xl flex-col justify-center lg:col-span-6 lg:col-start-1 lg:row-start-2"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.42em] text-signal/55">
            For founders, operators, and aligned partners
          </p>
          <h2 className="mt-6 font-serif text-[clamp(1.75rem,3.6vw,2.5rem)] leading-[1.1] tracking-[-0.01em] text-signal">
            We build and back those who build.
          </h2>
          <div className="mt-8 space-y-5 font-serif text-[1.0625rem] leading-[1.7] text-signal/75">
            <p>
              The Pioneer plaque carried two silhouettes, not as an ornament,
              but as a record that the craft was sent by something capable of
              making one.
            </p>
            <p>
              The institutions that last are built by people who can still
              recognise a primitive when they see one: a shared constant, a
              durable system, a signal before it becomes consensus.
            </p>
            <p className="text-signal">
              Messages are read. Replies are selective.
            </p>
          </div>
        </div>

        <div
          data-reveal
          className="flex items-center justify-center lg:col-span-5 lg:col-start-8 lg:row-start-2"
        >
          <img
            src="/asset-2.svg"
            alt="Human figures"
            className="h-auto w-[min(52vmin,420px)] text-signal"
            draggable={false}
          />
        </div>
      </section>

      <SectionRule />

      {/* ············· SECTION VI · DISTILLATION ············· */}
      <section className="relative flex flex-col items-center px-6 py-32 text-center sm:py-48">
        <SectionLabel numeral="VI" title="Discipline" centered />

        <p
          data-reveal
          className="mt-20 max-w-4xl font-serif text-[clamp(2rem,5.6vw,4.25rem)] leading-[1.02] tracking-[-0.02em] text-balance text-signal"
        >
          Signals before consensus.
          <br />
          Systems over trends.
          <br />
          Permanence over noise.
          <br />
          Conviction over movement.
        </p>

        <p
          data-reveal
          className="mt-20 max-w-xl text-balance font-serif italic text-[clamp(1.0625rem,1.6vw,1.25rem)] leading-[1.6] text-signal/80"
        >
          The frontier is not a place. It is a discipline of thought.
        </p>
      </section>

      <SectionRule />

      {/* ············· SECTION VII · SIGNATURE (WORDMARK LOCKUP) ············· */}
      <section className="relative flex flex-col items-center px-6 py-32 sm:py-48">
        <SectionLabel numeral="VII" title="Signature" centered />

        <div
          data-reveal
          className="mt-16 flex w-full max-w-[1400px] justify-center"
        >
          <img
            src="/asset-1.svg"
            alt="Aphelios symbol and wordmark"
            className="h-auto w-[min(72vmin,780px)] object-contain text-signal"
            draggable={false}
          />
        </div>

        <p
          data-reveal
          className="mt-20 max-w-xl text-balance text-center font-serif text-[1.0625rem] leading-[1.75] text-signal/72"
        >
          A privately held capital and operating group for long-horizon
          builders at the frontiers of human capability.
        </p>

        <p
          data-reveal
          className="mt-16 font-mono text-[11px] uppercase tracking-[0.42em] text-signal/50"
        >
          Origin · Distance · Direction
        </p>
      </section>
    </>
  );
}

/* ───────── helpers ───────── */

function SectionLabel({
  numeral,
  title,
  className = "",
  centered = false,
}: {
  numeral: string;
  title: string;
  className?: string;
  centered?: boolean;
}) {
  return (
    <div
      className={`mx-auto flex w-full max-w-[1400px] items-baseline gap-6 ${
        centered ? "justify-center" : ""
      } ${className}`}
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.42em] text-signal/40">
        {numeral}
      </span>
      <span
        aria-hidden="true"
        className="h-px w-16 bg-signal/15"
      />
      <span className="font-mono text-[11px] uppercase tracking-[0.42em] text-signal/65">
        {title}
      </span>
    </div>
  );
}

function SectionRule() {
  return (
    <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10">
      <div className="rule" aria-hidden="true" />
    </div>
  );
}

function TriadCell({ label, body }: { label: string; body: string }) {
  return (
    <div className="flex flex-col">
      <p className="font-mono text-[11px] uppercase tracking-[0.42em] text-signal/65">
        {label}
      </p>
      <span
        aria-hidden="true"
        className="mt-4 block h-px w-10 bg-signal/25"
      />
      <p className="mt-5 font-serif text-[1rem] leading-[1.65] text-signal/75">
        {body}
      </p>
    </div>
  );
}
