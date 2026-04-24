# Roadmap

> Most of this document is what we will *not* do. That is the point.

Status as of the current commit: site is built, statically rendered, linked to Vercel, not yet deployed to a canonical domain.

---

## 1. Immediate (next 7 days)

### Domain

- [ ] Register **`aphelios.group`** (primary).
- [ ] Register defensive domains: `aphelios.com`, `apheliosgroup.com`, `apheliosglobal.com`.
- [ ] Point `aphelios.group` to the Vercel project (DNS A/AAAA or `CNAME` per Vercel's current instructions).
- [ ] Configure `www.aphelios.group` to redirect to the apex.

### Email

- [ ] Stand up `contact@aphelios.group` on Google Workspace or Fastmail.
- [ ] Configure SPF, DKIM, DMARC records on the domain.
- [ ] Set `NEXT_PUBLIC_CONTACT_EMAIL` in Vercel production environment.
- [ ] Remove `.env.local`'s contact email if the prod value differs; keep local-only overrides for development testing.

### Deployment

- [ ] First production deploy: `npx vercel@latest deploy --prod`.
- [ ] Verify static generation: all four routes should pre-render at build time.
- [ ] Verify HTTPS, HSTS, and the canonical redirect (`www` → apex).
- [ ] Confirm 404 page renders with the brand layout (inherits from `layout.tsx`).

### Metadata completion

- [ ] Produce the Open Graph image (`public/og.png`, 1200 × 630) per spec in [`copy/metadata.md`](./copy/metadata.md).
- [ ] Create the favicon (`src/app/icon.svg`) and Apple touch icon (`src/app/apple-icon.png`).
- [ ] Add `src/app/sitemap.ts` and `src/app/robots.ts`.

---

## 2. Near-term (next 30 days)

### Copy sign-off

- [ ] Legal review of the footer disclaimer for the operating jurisdiction.
- [ ] Final founder sign-off on the thesis and the manifesto.
- [ ] Translation reserve: Portuguese (BR) is *not* a current priority; brand ships in English only for now.

### Observability (minimum only)

- [ ] Vercel's built-in analytics, pageview count, no user tracking. Decision: enable or abstain.
- [ ] No third-party analytics (GA4, Plausible, Fathom) until there is a specific reason.

### Performance

- [ ] Run Lighthouse on production; target 100 / 100 / 100 / 100.
- [ ] Measure LCP on the home against the 1.5 s budget on throttled 4G.

### Legal

- [ ] Add a `/legal` or `/terms` page only if the jurisdiction requires it. Default: no.
- [ ] Privacy notice: required if any form of logging is enabled. See [`legal.md`](./legal.md).

---

## 3. Mid-term (next 90 days)

### Content, only if genuinely warranted

- [ ] **Observatory** (`/observatory`), an editorial channel for long-form writing. Only if there is material that meets the voice bar (see [`voice.md`](./voice.md)). Default: postpone indefinitely.
- [ ] **Documents page** (`/documents`), letterhead, Thesis PDF, Manifesto PDF. Only if requested by counterparties.

### Infrastructure

- [ ] Decide on CMS, default answer is *no*. Copy lives in code until there is an editorial cadence that would justify a CMS (which, by design, there probably will not be).

### Signatures and ceremony

- [ ] Produce the institutional letterhead (PDF template) using the wordmark and the symbol per [`identity.md`](./identity.md).
- [ ] Produce a one-page PDF of the Thesis.
- [ ] Produce a one-page PDF of the Manifesto.

---

## 4. Forbidden (permanent no-list)

These items will be proposed by outside advisors, agencies, and growth consultants. The project refuses them in advance.

- Social media accounts (Twitter / X, LinkedIn Company Page, Instagram).
- "Press" page with logos of publications.
- Client / portfolio / "companies we back" public listing.
- Team page with named principals, biographies, or photographs.
- Careers or "join us" page.
- Newsletter sign-up.
- Chat widget, Intercom, Drift.
- A / B testing infrastructure.
- Pop-up cookie banner beyond the absolute legal minimum.
- "Powered by" or "Built with" attribution in the footer.
- Chrome / Safari dark-mode toggle (the brand is permanently dark; there is no light mode).
- Language switcher (until the brand is explicitly launched in more than one locale).
- Email gating of the Thesis or Manifesto.

---

## 5. Governance of this document

The roadmap is the one document in `docs/` that is expected to evolve. When an item is completed, do not delete the checkbox, strike through the line and link the shipped artefact:

```markdown
- [x] ~~Register `aphelios.group`.~~ Registered 2026-04-25; DNS pointing to Vercel.
```

Keep the forbidden list intact. New items may be *added* to the forbidden list; items may never be *removed* without explicit architectural review.
