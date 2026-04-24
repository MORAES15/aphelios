# Copy, Contact

> A filter, not a form.

Rendered at [`src/app/contact/page.tsx`](../../src/app/contact/page.tsx). This file is the canonical source.

---

## Strings

### Eyebrow

> CONTACT

### Heading (serif display)

> For founders, operators, and aligned partners.

### Email (canonical)

> contact@aphelios.group

The email address is injected at runtime via the `NEXT_PUBLIC_CONTACT_EMAIL` environment variable. The default is `contact@aphelios.group`. When unset, the page falls back to the quiet placeholder:

> Channel opening shortly.

### Technical microtype

> Messages are read. Replies are selective.

---

## Notes

- There is no form. There is no "send us a message." There is an email link and a short statement of intent.
- The heading, *For founders, operators, and aligned partners.*, doubles as both qualifier and invitation. "Aligned partners" is vague on purpose: it admits co-investors, institutions, families, advisors, and others without naming any class.
- The statement *Messages are read. Replies are selective.* is the filter. It establishes that silence from Aphelios is not a failure mode, it is a feature of the selection process.

---

## Email handling (operational, not copy)

- Inbox should be monitored by a small group. First replies should be written by a human, never an autoresponder.
- Standard reply (see [`voice.md § 7`](../voice.md)):

  > We are a privately held capital and operating group. We build and back enduring companies at the frontiers of human capability. Happy to explore if there is an alignment.

- Do not request a pitch deck in the first reply. Do not schedule a call in the first reply. Ask one question.

---

## What the contact page must never contain

- A contact form with name / company / message fields
- Phone numbers
- Physical addresses (until there is a permanent one worth publishing)
- Calendly / Cal.com / meeting-scheduler links
- WhatsApp, Telegram, Signal, Discord, or other chat channels
- Maps
- "Office hours" statements
- Team photos or named inboxes ("email jane@…")
