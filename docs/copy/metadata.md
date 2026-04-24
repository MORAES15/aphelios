# Copy, Metadata

> What the search engines, link previews, and screen readers see.

Declared in [`src/app/layout.tsx`](../../src/app/layout.tsx) via the Next.js `Metadata` export, with per-page overrides in each `page.tsx`.

---

## Global (root layout)

### `<title>` template

- Default: `Aphelios Group`
- Pattern: `%s, Aphelios Group` (used when a page sets its own title)

### Description

> Aphelios Group is a privately held capital and operating group building and backing enduring companies at the frontiers of human capability.

### Open Graph

| Field | Value |
| --- | --- |
| `og:title` | Aphelios Group |
| `og:description` | A privately held capital and operating group at the frontiers of human capability. |
| `og:type` | website |
| `og:image` | `/og.png` (to be produced, 1200 × 630, Void Black background, symbol centred, wordmark below) |
| `og:locale` | en_US |
| `og:site_name` | Aphelios Group |

### Twitter / X card

| Field | Value |
| --- | --- |
| `twitter:card` | summary_large_image |
| `twitter:title` | Aphelios Group |
| `twitter:description` | A privately held capital and operating group. |
| `twitter:image` | `/og.png` |

### Robots

`index, follow`

### Theme color

`#030303` (Void Black), used by mobile browsers for the URL bar.

---

## Per-page overrides

### `/` (home)

No override, inherits the global metadata.

### `/thesis`

| Field | Value |
| --- | --- |
| `<title>` | Thesis, Aphelios Group |
| Description | Aphelios Group builds and backs enduring companies that expand the capacity to heal, learn, compute, decide, and sustain. |

### `/manifesto`

| Field | Value |
| --- | --- |
| `<title>` | Manifesto, Aphelios Group |
| Description | Aphelios takes its name from distance: the far point of an orbit, where the centre is no longer close and direction matters more than light. |

### `/contact`

| Field | Value |
| --- | --- |
| `<title>` | Contact, Aphelios Group |
| Description | For founders, operators, and aligned partners. |

---

## OG image specification

When produced, the Open Graph image at `/og.png` must:

- Be exactly 1200 × 630 px.
- Use Void Black (`#030303`) as the background.
- Render the symbol (Pioneer pulsar map) centred, at approximately 50 % of the canvas height, in Signal White.
- Include the wordmark `APHELIOS GROUP` beneath the symbol, sans-serif, uppercase, wide-tracked.
- Contain no tagline, no subtext, no URL.
- Export as a flattened PNG, sRGB.

Until it exists, link previews fall back to the default Next.js behaviour (no preview image), this is preferable to using a hastily generated image that does not meet the brand.

---

## Favicon (to be produced)

- `src/app/icon.svg`, the canonical favicon (Next.js auto-registers this).
- Simplified mark: 4-6 rays plus the galactic-centre line, rendered in `currentColor` so it adapts to light and dark browser chrome.
- Apple touch icon: `src/app/apple-icon.png` at 180 × 180 px, on a Void Black background.

---

## Sitemap and robots.txt

Both generated from Next.js conventions. Create as needed:

- `src/app/sitemap.ts`, enumerate `/`, `/thesis`, `/manifesto`, `/contact`.
- `src/app/robots.ts`, `User-agent: *`, `Allow: /`, `Sitemap: https://aphelios.group/sitemap.xml`.

Do not register paywalled, private, or internal paths in either file. Nothing is currently private, so no `Disallow` rules are needed.
