# Typography

> History for meaning. Precision for form. A mono for the technical.

Three families, three registers, no fourth.

---

## 1. The type system

### Serif, EB Garamond

Used for the manifesto, the thesis, the primary tagline, and any passage where the brand is doing *thinking* rather than *operating*. A serif from the 16th-century Garamond lineage; carries history, memory, and civilisational weight.

- Imported via `next/font/google` as the `--font-eb-garamond` variable.
- Tailwind: `font-serif`.
- Styles used: regular 400, italic 400.

### Sans, Inter

Used for navigation, the wordmark, body interface copy, and anything doing *work*. Neutral, precise, contemporary, absent of personality. That absence is the point.

- Imported via `next/font/google` as `--font-inter`.
- Tailwind: `font-sans`.
- Weights used: 400 (body), 500 (wordmark / emphasis).

### Mono, IBM Plex Mono

Used for technical microtype: the tríade signature, labels, the legal disclaimer, navigational hints, and footer metadata. Discreet, rhythmic, machine-adjacent.

- Imported via `next/font/google` as `--font-plex-mono`.
- Tailwind: `font-mono`.
- Weights used: 400, 500.

---

## 2. Alternatives (editorial or premium upgrade path)

These are licensed or commercial alternatives. The current site uses the free tier; these are the upgrade targets when budget permits.

| Role | Current (open) | Editorial upgrade |
| --- | --- | --- |
| Serif | EB Garamond | Canela · Tiempos · GT Sectra · Editorial New |
| Sans | Inter | Neue Haas Grotesk · Söhne · Suisse Int |
| Mono | IBM Plex Mono | (no upgrade, Plex Mono is already canonical) |

Do not mix foundries within a single live surface during migration. If the serif upgrades, the sans upgrades in the same release.

---

## 3. Scale

The site uses fluid scales via `clamp()`. Defined inline for now; canonical breakpoints for future extraction:

| Role | Technique | Size range |
| --- | --- | --- |
| Display (tagline) | `clamp(2rem, 5vw, 3.75rem)` | 32 px - 60 px |
| Heading (section title) | `clamp(1.75rem, 3.6vw, 2.75rem)` | 28 px - 44 px |
| Serif body | `1.125rem` - `1.15rem` | 18 - 18.4 px |
| Sans body | `0.9375rem` - `1rem` | 15 - 16 px |
| Mono microtype | `0.6875rem` - `0.75rem` | 11 - 12 px |

Line height is always conservative:
- Display: 1.05
- Headings: 1.10
- Body serif: 1.65
- Body sans: 1.55
- Mono microtype: 1.40 - 1.50

---

## 4. Tracking (letter-spacing)

The brand is recognised by its tracking discipline.

| Element | Tracking | Case |
| --- | --- | --- |
| Wordmark `APHELIOS GROUP` | `0.42em` | UPPERCASE |
| Section eyebrow (e.g. `THESIS`) | `0.42em` | UPPERCASE |
| Footer nav labels | `0.32em` | UPPERCASE |
| Tríade `ORIGIN · DISTANCE · DIRECTION` | `0.42em` | UPPERCASE |
| Legal disclaimer | `0.12em` | Sentence case |
| Serif body / manifesto | `-0.005em` to `0` | Sentence case |
| Display tagline | `-0.01em` | Sentence case |

---

## 5. Punctuation and typographic hygiene

- **Never use em-dashes or en-dashes (the long horizontal stroke characters).** Ever. Use commas, periods, or colons for clause breaks. Use the middle dot (`·`) for lists and typographic separation. Use the hyphen (`-`) for ranges.
- Use **typographic quotes** (`"…"`, `'…'`), never straight quotes.
- Use **middle dots** (`·`) for the tríade and for any list-style separation. Never periods, never slashes.
- Numerals in editorial copy: **spell out** through nine; **use digits** from 10 onward.
- No **exclamation marks**. Ever.
- **Question marks** only where a genuine question is being posed to the reader.

---

## 6. Rules

1. **Never mix serif and sans within a single sentence.** Switch by block, not by word.
2. **Never use italics for emphasis in interface copy.** Italics are reserved for serif editorial, manifesto, thesis.
3. **Never use all-caps for running text.** All-caps is a signal for labels, wordmarks, and eyebrows only.
4. **Never use drop shadows on type.** Always flat.
5. **Never underline except on links where the underline is the affordance.** Decorative underlines are forbidden.
6. **Never letter-space body serif.** The tracking rules above apply to labels and display only.
