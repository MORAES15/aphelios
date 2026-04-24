/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Iconography",
  description:
    "The four glyphs that organise the Aphelios Group brand, drawn from the Pioneer archive.",
};

export default function IconographyPage() {
  return (
    <article className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-6 py-20 sm:py-28">
      <header
        className="flex items-baseline justify-between"
        data-enter="one"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.42em] text-signal/55">
          Iconography
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.36em] text-signal/35">
          III / V
        </p>
      </header>

      <h1
        data-enter="two"
        className="mt-10 font-serif text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.08] tracking-[-0.01em] text-balance text-signal"
      >
        Four glyphs. One archive.
      </h1>

      <div
        data-enter="three"
        className="mt-12 space-y-6 font-serif text-[1.0625rem] leading-[1.72] text-signal/78"
      >
        <p>
          The Aphelios Group identity is organised around four glyphs. Each is
          drawn from the same source: the plaques affixed to the Pioneer 10
          and Pioneer 11 spacecraft in 1972 and 1973, and the covers of the
          Voyager Golden Records sent in 1977. Those artefacts were the first
          attempts by any institution to describe the origin of a human
          object to a reader yet unknown.
        </p>

        <p>
          We keep the same archive. Four glyphs. Each represents a movement
          in the institution's grammar.
        </p>
      </div>

      <Glyph
        numeral="i"
        caption="The atom"
        src="/asset-3.svg"
        title="A shared constant."
        body="The hyperfine transition of neutral hydrogen is the universe's most common physical event. Its wavelength and frequency are the units in which the Pioneer plaque encodes everything else. Before coordinate, before orbit, before figure, there is a shared constant. For Aphelios, that constant is patience written in decades."
      />

      <Glyph
        numeral="ii"
        caption="The coordinate"
        src="/pulsar-map.svg"
        title="A direction chosen at the least light."
        body="Fourteen radial lines encode the position of the sun relative to fourteen pulsars. Each line carries its pulsar's rotation period in binary. A single longer line extends to the galactic centre. The map is a coordinate written for strangers, in a language they have not yet learned. It is the primary mark of Aphelios Group because it remains true regardless of time, audience, or address."
      />

      <Glyph
        numeral="iii"
        caption="The orbit"
        src="/asset-4.svg"
        title="The return is slow."
        body="A system of nine bodies, one sun, and a trajectory that departs. For Aphelios, the orbit describes the relationship between the institution and the companies it builds and backs. The orbit is long. The return is slow. The aphelion is the discipline. Capital at the aphelion is not escape capital. It is the most disciplined point of a long orbit."
        wide
      />

      <Glyph
        numeral="iv"
        caption="The figures"
        src="/asset-2.svg"
        title="A record of capability."
        body="Two silhouettes. Not ornament, not demographic. A record that something capable of building sent the object outward. Aphelios backs those who can still recognise a primitive when they see one. The figures are the only glyph that addresses whom the institution is for."
      />

      <section
        data-reveal
        className="mt-20 border-t border-signal/10 pt-12"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.42em] text-signal/55">
          On use
        </p>
        <div className="mt-6 space-y-5 font-serif text-[1rem] leading-[1.7] text-signal/72">
          <p>
            The symbol and the wordmark are never tightened into a single
            lockup. They occupy separate zones: the symbol dominates the
            canvas; the wordmark sits as a quiet signature. Each glyph is
            used once per surface, never together.
          </p>
          <p>
            The coordinate is primary. The atom, the orbit, and the figures
            are subordinate, used only in long-form surfaces where the
            institution is being explained.
          </p>
        </div>
      </section>

      <nav
        data-reveal
        aria-label="Page"
        className="mt-20 flex items-center justify-between border-t border-signal/10 pt-6 font-mono text-[10px] uppercase tracking-[0.36em] text-signal/50"
      >
        <Link
          href="/manifesto"
          className="transition-colors hover:text-signal"
        >
          ← Manifesto
        </Link>
        <Link
          href="/horizon"
          className="transition-colors hover:text-signal"
        >
          Horizon →
        </Link>
      </nav>
    </article>
  );
}

function Glyph({
  numeral,
  caption,
  title,
  body,
  src,
  wide = false,
}: {
  numeral: string;
  caption: string;
  title: string;
  body: string;
  src: string;
  wide?: boolean;
}) {
  return (
    <figure
      data-reveal
      className="mt-20 border-t border-signal/[0.07] pt-10 first-of-type:mt-24"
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
          {caption}
        </span>
      </div>

      <div
        className={`mt-10 flex items-center ${
          wide ? "justify-center" : "justify-start"
        }`}
      >
        <img
          src={src}
          alt={caption}
          className={`h-auto ${
            wide ? "w-full max-w-[560px]" : "w-[min(44vmin,280px)]"
          } text-signal`}
          draggable={false}
        />
      </div>

      <figcaption className="mt-10 flex flex-col gap-5">
        <h2 className="font-serif text-[clamp(1.25rem,2.4vw,1.6rem)] leading-[1.18] tracking-[-0.005em] text-signal">
          {title}
        </h2>
        <p className="font-serif text-[1rem] leading-[1.7] text-signal/75">
          {body}
        </p>
      </figcaption>
    </figure>
  );
}
