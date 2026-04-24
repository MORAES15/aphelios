# Identity, Symbol, Wordmark, Lockup

> The symbol is a presence. The name is a signature. They are not joined.

---

## 1. The symbol

The canonical symbol is the **Pioneer pulsar map** as delivered in `assets/brand/SVG/Asset 5.svg` (exported at `public/pulsar-map.svg` for the web, recoloured to Signal White on transparent).

Technical description:

- 14 radial lines originating from a central point (the Sun)
- Each line carries a binary encoding of its pulsar's period, drawn as segmented sub-strokes with gaps
- One long horizontal line extends to the galactic centre
- Approximate aspect ratio: 1.0 × 1.04 (near-square)

The symbol reads equally well at 32 px and at 3 metres. It must never be re-drawn, traced, or re-stylised. Use the master vector.

### Minimum size

| Medium | Minimum |
| --- | --- |
| Digital | 80 px tall |
| Print | 20 mm tall |
| Embossed / relief | 35 mm tall |

### Clear space

The symbol must be surrounded by empty space equal to or greater than the width of one radial ray on every side. No text, rule, or element may encroach on this zone.

### Colour treatments

| Treatment | When |
| --- | --- |
| Signal White on Void Black | Default digital, dark backgrounds |
| Void Black on Signal White | Print, light backgrounds |
| Aged Gold on Void Black | Exception only, seal, relief, foil stamp |
| Deep Graphite on Void Black | Subordinated applications only |

Never render the symbol in any other colour. No gradients. No shadows. No glow.

---

## 2. The wordmark

**APHELIOS GROUP**

Rendered in a neutral, elegant sans-serif, uppercase, with pronounced letter-spacing. The visual effect is cold, precise, distant.

- **Typeface (digital):** Inter, 500 weight, `letter-spacing: 0.42em`
- **Typeface (editorial alternatives):** Söhne, Suisse Int, Neue Haas Grotesk
- **Case:** uppercase only
- **Weight:** 400-500 (never heavier)
- **Tracking:** minimum `0.32em`, canonical `0.42em`
- **Size (header):** 11 px
- **Colour:** Signal White at 85% opacity; hover to 100%

The wordmark is never italic, never condensed, never expanded into display weight.

---

## 3. The lockup, and its absence

**There is no lockup.**

The symbol and the wordmark are not joined into a single mark. They appear in separate zones:

- The **symbol** dominates the canvas.
- The **wordmark** sits in the header as a small, quiet signature.

When a formal document requires both to appear together (letterhead, contract cover, presentation title slide), they must be separated by significant negative space, at least the full height of the symbol between them. Never let them touch.

### Forbidden

- Symbol placed immediately above / below the wordmark (tight stacked lockup).
- Wordmark circled around the symbol.
- Symbol used as a character inside the wordmark.
- Any "shield" or "crest" composition.

---

## 4. Tagline application

The primary phrase, **At distance, direction matters.**, is set in serif, never as part of a logo lockup. It appears as editorial typography on the page, spaced from both the symbol and the wordmark.

The triad, **Origin · Distance · Direction**, appears in mono, small caps, wide-tracked, and only as a marginal signature. Never inside the symbol. Never adjacent to the wordmark.

---

## 5. Master assets

Source files live in [`/assets/brand/SVG/`](../assets/brand/SVG):

| File | Purpose |
| --- | --- |
| `Asset 5.svg` | **Canonical symbol**, pulsar map, no text. Use this. |
| `Asset 1.svg` | Symbol with "APHELIOS" wordmark lockup, reference only; do not use as primary. |
| `Asset 2.svg` | Alternate vertical composition, archive. |
| `Asset 3.svg` | Small horizontal variant, reserved for favicon / small marks. |
| `Asset 4.svg` | Wide wordmark, reserved for print / letterhead only. |

The web copy at `public/pulsar-map.svg` is derived from `Asset 5.svg` with colours rewritten for the dark theme. Do not edit it manually, re-derive from the master if changes are needed.

---

## 6. Favicon

A favicon at 32 × 32 should use a heavily simplified version of the symbol, likely just 4-6 of the rays plus the galactic centre line, to remain legible. This has not yet been generated. When it is, it lives at `src/app/icon.svg` (Next.js App Router convention).

---

## 7. No merchandise

The symbol is not a logo for merchandise. It does not belong on mugs, t-shirts, tote bags, pins, stickers, or giveaways. The brand earns its gravity by not being consumable.
