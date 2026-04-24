# Architecture

> The site is a coordinate. The code should be as spare as the design.

---

## 1. Stack

| Layer | Choice | Version | Rationale |
| --- | --- | --- | --- |
| Framework | Next.js | 16.x (App Router) | Static-first rendering, convention-driven, stable. |
| Language | TypeScript | 5.x, `strict: true` | No runtime surprises. |
| UI runtime | React | 19.x | Stable Server Components, no client JS on content pages. |
| Styling | Tailwind CSS | 4.x (CSS-first `@theme`) | Tokens live in CSS, not in a JS config, aligns with our palette discipline. |
| Type system | `next/font/google` | n/a | Self-hosted fonts, no CLS, no external requests at runtime. |
| Bundler | Turbopack (bundled) | n/a | Default with Next 16; fast dev cycles. |
| Hosting | Vercel | n/a | Edge delivery, preview URLs, zero-configuration Next.js. |

No state library. No CSS-in-JS. No component library. No analytics SDK (until a specific, justified reason emerges). No A/B testing framework. No CMS.

---

## 2. Directory layout

```
src/
├── app/
│   ├── layout.tsx              Root layout: fonts, metadata, header, footer.
│   ├── page.tsx                Home: PulsarMap + tagline + subtext + tríade.
│   ├── globals.css             Tailwind import + @theme tokens.
│   ├── thesis/page.tsx         Thesis page.
│   ├── manifesto/page.tsx      Manifesto page.
│   └── contact/page.tsx        Contact page.
└── components/
    ├── pulsar-map.tsx          Renders /public/pulsar-map.svg via <img>.
    ├── site-header.tsx         APHELIOS GROUP wordmark + EST. mark.
    └── site-footer.tsx         Thesis · Manifesto · Contact + disclaimer.

public/
├── pulsar-map.svg              Recoloured derivative of Asset 5.svg.
└── (future: og.png, favicon, …)

assets/brand/SVG/               Source brand assets, never imported at runtime.
└── Asset 1-5.svg

docs/                            Brand and architecture documentation.
```

Never put components inside `src/app/` unless they are route segments. Never put routes inside `src/components/`. The boundary is a law.

---

## 3. Routing

- `/`, Home (composition: *signal*).
- `/thesis`, Thesis (composition: *document*).
- `/manifesto`, Manifesto (composition: *document*).
- `/contact`, Contact (composition: *document*).

All four routes are **statically prerendered** at build time. No dynamic rendering, no fetch-on-request, no ISR. The site has no data source beyond its own source code and one environment variable.

### Not now, possibly later (all must be justified)

- `/press`, only if the brand has received press worth curating.
- `/principles`, only if governance language is formally adopted.
- `/observatory`, reserved name for a future editorial channel (if ever).

Never create:

- `/about`, `/team`, `/careers`, `/blog`, `/news`, `/portfolio`, `/clients`, `/services`.

---

## 4. Design tokens

All tokens live in [`src/app/globals.css`](../src/app/globals.css) under the Tailwind v4 `@theme` block. The canonical set:

```css
@theme {
  /* Palette */
  --color-void:        #030303;
  --color-signal:      #F4F1E8;
  --color-graphite:    #171717;
  --color-deep-space:  #071426;
  --color-gold:        #B89B5E;

  /* Fonts (populated by next/font/google) */
  --font-sans:  var(--font-inter);
  --font-serif: var(--font-eb-garamond);
  --font-mono:  var(--font-plex-mono);
}
```

Adding a token requires updating both this file and [`colors.md`](./colors.md) or [`typography.md`](./typography.md) in the same commit.

### Arbitrary values

We use Tailwind's arbitrary value syntax (`text-[clamp(…)]`, `tracking-[0.42em]`) for values that are intentionally bespoke, fluid typography, hand-tuned tracking. Do not add these to the theme; they are one-offs and should read as one-offs at the call site.

---

## 5. Fonts

Loaded via `next/font/google` in [`src/app/layout.tsx`](../src/app/layout.tsx). Each font is attached to a CSS variable and applied to the `<html>` element.

```ts
const inter     = Inter({         subsets: ["latin"], variable: "--font-inter",       display: "swap" });
const garamond  = EB_Garamond({   subsets: ["latin"], variable: "--font-eb-garamond", display: "swap", style: ["normal","italic"] });
const plexMono  = IBM_Plex_Mono({ subsets: ["latin"], variable: "--font-plex-mono",   weight: ["400","500"], display: "swap" });
```

`display: "swap"` is acceptable here because the fallback cascade uses system serif / sans / mono, which visually rhymes with the brand fonts. For the wordmark specifically, consider adding `size-adjust` fallback metrics if FOUT becomes objectionable.

---

## 6. Components

Three components. Each is a pure Server Component (no `"use client"`). No state, no effects.

### `PulsarMap`

Renders `/public/pulsar-map.svg` via a native `<img>`. The SVG is served as-is by the `public/` static handler, no runtime transformation. `loading="eager"` and `fetchPriority="high"` set on the home page to keep the LCP fast.

### `SiteHeader`

Wordmark (left) + `EST. MMXXVI` (right). Monospace, wide-tracked, quiet opacity. The wordmark links to `/`.

### `SiteFooter`

Footer nav (Thesis · Manifesto · Contact) + © line + disclaimer. No other content in the footer, ever.

---

## 7. Metadata

Canonical metadata strings and the OG specification live in [`copy/metadata.md`](./copy/metadata.md). The implementation uses Next.js's [`Metadata` export](https://nextjs.org/docs/app/api-reference/functions/generate-metadata) from each page and a global default in the root layout.

Per-page metadata is declared in its own `page.tsx` via:

```ts
export const metadata: Metadata = { title: "…", description: "…" };
```

The root layout sets the title template (`%s, Aphelios Group`) so pages only need to supply the leading segment.

---

## 8. Environment variables

| Variable | Scope | Default | Source of truth |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public (baked into client bundle) | `contact@aphelios.group` | `.env.local` (gitignored) locally; Vercel Project Settings in production. |

No secrets currently exist in this project. If and when they do (e.g. an API key for a contact webhook), they are:

- Named without the `NEXT_PUBLIC_` prefix.
- Set in Vercel, not in source.
- Never logged to the console or committed to the repository.

---

## 9. Deployment

The repo is linked to the Vercel project `moraes15s-projects/aphelios`. The link data lives in `.vercel/project.json`, which is gitignored.

```bash
# Ephemeral preview
npx vercel@latest deploy

# Production
npx vercel@latest deploy --prod
```

Production deployments should also tag the Git commit (`git tag -a v0.x -m "…"`) so rollbacks have a human-readable target.

### CI

Not yet configured. When added, the CI pipeline should, at minimum:

1. Run `npm install --frozen-lockfile`.
2. Run `npm run lint`.
3. Run `npm run build`.
4. Fail the job if any step is non-zero.

No tests yet exist. Visual regression, if introduced, should use Playwright with screenshots diffed against a baseline committed under `tests/visual/__screenshots__`.

---

## 10. Performance budget

The institutional site has no excuse to be heavy.

| Metric | Budget | Notes |
| --- | --- | --- |
| JS transferred to the client (home) | < 60 KB gzipped | Only Next's runtime + tiny layout code. |
| Largest Contentful Paint | < 1.5 s on 4G | The symbol is the LCP. |
| Cumulative Layout Shift | 0 | No late-loading images outside the symbol. |
| Total Blocking Time | < 150 ms | No client components. |

If a change pushes any of these beyond budget, the change is wrong or the budget needs a written exception in the PR description.

---

## 11. Accessibility

- All interactive elements have accessible names (either visible text or `aria-label`).
- Colour contrast is AAA (see [`colors.md § 4`](./colors.md#4-accessibility)).
- The page has a single `<h1>` per route.
- The symbol has an `alt` / `aria-label`.
- Keyboard navigation is native; we do not override `:focus` styles except to keep them visible (do not remove `outline` without replacing it).

---

## 12. Linting and formatting

ESLint via `eslint-config-next`. No additional plugins yet. Prettier is not configured, Next's default formatting is acceptable at this stage. Keep files formatted by editor-on-save.

---

## 13. What we do *not* do

- We do not hydrate the home. There is no client JS running on the home page.
- We do not load analytics scripts on the home page. If web analytics is ever justified, it is loaded on interior pages only and only server-side where possible.
- We do not load fonts from Google's CDN at runtime, `next/font/google` inlines and self-hosts them at build time.
- We do not use third-party UI libraries. The current surface does not warrant them.
