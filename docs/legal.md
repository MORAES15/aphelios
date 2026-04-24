# Legal

> A minimum disclaimer protects the brand without weighing on it. Everything else requires counsel.

This document is **not legal advice**. It summarises the current public-surface position. Engage qualified counsel in the operating jurisdiction before publishing any structural, offering, or regulatory language.

---

## 1. The public disclaimer

The canonical disclaimer, rendered on every page in the footer:

> © {year} Aphelios Group. This website is for informational purposes only and does not constitute an offer to sell securities or investment advice.

This single sentence does four things:

1. Asserts copyright on the compiled work (the site, its copy, its design).
2. Declares the **informational** intent of the site.
3. Pre-empts reading the content as a **solicitation of investment**.
4. Pre-empts reading the content as **personalised advice**.

The disclaimer is rendered in mono microtype at reduced opacity, present, not theatrical.

---

## 2. Why the disclaimer is the minimum, and why it is usually enough

Because Aphelios Group:

- Deploys **its own capital** (no third-party LPs, no regulated vehicle, no public fund offering).
- Does **not solicit** investment from the public.
- Publishes **no returns, AUM, or performance data** on the site.
- Publishes **no investment opinions** on specific securities, industries, or issuers.
- Operates with a **by-introduction-only** inbound filter (see [`copy/contact.md`](./copy/contact.md)).

The exposure that typical legal disclaimers on financial sites cover, offering material, investment advice liability, FINRA-adjacent content, is largely outside the Aphelios public surface by construction. The disclaimer is still present as a belt on a belt-and-braces posture.

---

## 3. What must not appear on the public site without counsel review

- Specific **return figures** (IRR, multiples, percentages).
- **AUM** or total capital under management.
- Named **portfolio companies** (even as press mentions) until an explicit release-consent is in place with each company.
- **Forward-looking statements** about investment activity or results.
- Any phrasing that could be construed as **offering securities** (use of words like *invest with us*, *subscribe*, *capital raise*, *fundraise*).
- **Jurisdiction-specific** language (e.g. "registered with…") that implies regulatory status the group does not hold.

---

## 4. Privacy

The current site:

- Collects **no personal data** from visitors directly.
- Sets **no cookies** from the application layer.
- Does **not embed** third-party trackers (no Google Analytics, no Meta Pixel, no LinkedIn Insight, no Hotjar, etc.).

Vercel, as the hosting provider, may log IP addresses and request metadata in its edge infrastructure for operational purposes. This is covered by Vercel's own data-processing agreement with Aphelios Group as the customer. If Vercel Analytics or Web Analytics is ever enabled, a short privacy note becomes required, add it at `/privacy` and link it from the footer. Until that happens, no privacy page is needed.

### When Vercel Analytics / Web Analytics is enabled

Add a `/privacy` page containing, at minimum:

- What data is collected (aggregated pageviews, device category, country, no personal identifiers).
- Who processes it (Vercel Inc., the hosting provider).
- The retention window (per Vercel's documentation).
- The legal basis (legitimate interest under GDPR, operational site measurement).
- The contact email for privacy questions.

If EU traffic is expected, add a cookie banner **only** if analytics require cookies. Vercel's first-party analytics, at the time of writing, is cookieless and may not require a banner. Verify against current Vercel and EU guidance before deciding.

---

## 5. Intellectual property

- The **copy** (thesis, manifesto, tagline, tríade, descriptive paragraphs) is original to Aphelios Group and protected by copyright.
- The **site design** and **code** are original to Aphelios Group.
- The **Pioneer pulsar map** is in the public domain (NASA, 1972). The Aphelios application of it, recoloured, stripped of ancillary plaque imagery, integrated into the brand system, is a derivative creative work whose compiled form is copyright of Aphelios Group. The underlying symbol is not trademarked by the group and is not protected against others using the same public-domain plate.

### Trademarks to consider registering

- **APHELIOS GROUP**, word mark, in relevant classes for financial services and related operating activities in the group's primary operating jurisdictions.
- The wordmark as **stylised (wide-tracked uppercase sans)**, design mark.
- The **pulsar map as rendered in the Aphelios system**, design mark (noting the underlying plate is public domain).

Coordinate with IP counsel before filing. Do not file without first confirming that registration will not surface brand-conflict issues with unrelated trademarks in the target jurisdictions.

---

## 6. Domain and identifier stewardship

See also [`roadmap.md § 1`](./roadmap.md#1-immediate-next-7-days).

- Register domains under a centralised registrar account owned by the group (not a personal account of a single principal).
- Enable registrar lock and 2FA on the domain account.
- Register, at minimum, `aphelios.group` (canonical) plus defensive TLDs `.com`, `.co`, and geographically relevant ccTLDs.
- Reserve social handles as protective placeholders (with **no activity**) to prevent impersonation. The account does not need content, does not need a profile picture, does not need a bio. This is solely defensive.

---

## 7. Inbound handling and confidentiality

When a founder or counterparty contacts `contact@aphelios.group`, treat everything received as **confidential by default**, even if no NDA is in place. This is a matter of posture, not just law. Never forward, quote, screenshot, or publish inbound contents outside the small team authorised to handle them.

---

## 8. Change control for legal-touching copy

Any change to the following text requires approval from counsel:

- The footer disclaimer.
- Any copy on `/contact` that invites a particular class of counterparty.
- Any public description of the group's structure, capital base, or investment activities beyond the three approved descriptions in [`voice.md § 5`](./voice.md#5-how-to-describe-what-we-do).

Tag these files in the repository so changes are caught in review:

```
src/app/thesis/page.tsx
src/app/manifesto/page.tsx
src/app/contact/page.tsx
src/components/site-footer.tsx
docs/copy/thesis.md
docs/copy/manifesto.md
docs/copy/contact.md
docs/legal.md
```

A CODEOWNERS entry under `.github/CODEOWNERS` would make this mechanical. Not yet configured, worth adding when the repository accepts multiple contributors.

---

## 9. Jurisdiction

The group's **operating jurisdiction(s)** and **governing law** for the site's terms are intentionally not declared here, because they are a matter for counsel and for the formal entity structure, not for the brand system. When declared, the appropriate location is a `/terms` page linked from the footer, not the disclaimer itself.
