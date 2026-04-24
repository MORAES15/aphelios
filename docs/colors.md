# Colors, Palette and Usage

> Restrict before enriching. Black and white are the identity. Everything else is an exception.

---

## 1. The primary palette

### Void Black, `#030303`

The foundational background. Not pure black (`#000`), pure black is inert. `#030303` is deep but has just enough life to hold printed reproduction and to sit correctly next to Signal White.

- CSS token: `--color-void`
- Tailwind: `bg-void`, `text-void`
- Use: default page background, canvas for the symbol, all dark applications.

### Signal White, `#F4F1E8`

A slightly warm white. Not stark. Carries the feel of aged paper, engraved metal, film grain. This is the colour of the mark, the text, and the symbol on dark surfaces.

- CSS token: `--color-signal`
- Tailwind: `bg-signal`, `text-signal`
- Use: all lines, text, the symbol. This is the primary mark colour.

### Deep Graphite, `#171717`

Near-black grey. Used for divisions, borders, and elements that must be present but subordinate.

- CSS token: `--color-graphite`
- Tailwind: `bg-graphite`, `text-graphite`
- Use: card surfaces (if ever needed), hairline borders, subdued structural dividers.

---

## 2. The secondary palette, used sparingly

### Deep Space Blue, `#071426`

An almost-black blue. Reserved for rare digital detail, interior pages that need a different register, data-dense documents, night-time applications.

- CSS token: `--color-deep-space`
- Use: exception only. Never on the home page. Never as a background for the primary symbol.

### Aged Gold, `#B89B5E`

A warm, aged brass. For seal-like applications only, foil, relief, emboss, wax, pressed paper. On screen it is a rare accent, never a heading colour, never a button.

- CSS token: `--color-gold`
- Use: exception, print-first. A single gold element per document. Never together with more than one other secondary colour.

---

## 3. Usage rules

1. **B&W is the identity.** Every canonical surface is Void Black + Signal White. If a surface requires a third colour, question the surface.
2. **Opacity is permitted; hue is not.** Text and lines may be shown at 40 %, 70 %, 85 % of Signal White, this is how hierarchy is created. Introducing a new *colour* for emphasis is forbidden.
3. **Aged Gold is never a brand signature.** It is a moment of ceremony. At most once per document. Never in the web header. Never in navigation. Never in buttons.
4. **No gradients.** Ever.
5. **No shadows, glows, or coloured halos.** Negative space is the only way to create depth.

---

## 4. Accessibility

On Void Black (`#030303`), Signal White (`#F4F1E8`) achieves a contrast ratio of approximately 18.9 : 1, WCAG AAA for all text sizes.

Reduced-emphasis text uses Signal White at opacity 0.70, giving an effective contrast ratio of roughly 13.2 : 1 on Void Black, still AAA. Opacity 0.45 (the ritual "tríade" / small mono labels) falls to approximately 8.5 : 1, AA for normal text, AAA for large text. Do not take opacity below 0.40 for body or navigational text.

---

## 5. Tokens

Declared in [`src/app/globals.css`](../src/app/globals.css):

```css
@theme {
  --color-void:        #030303;
  --color-signal:      #F4F1E8;
  --color-graphite:    #171717;
  --color-deep-space:  #071426;
  --color-gold:        #B89B5E;
}
```

These map automatically to Tailwind utilities (`bg-void`, `text-signal`, etc.). Add no other colours to the theme without updating this document first.

---

## 6. Print mapping

| Token | Pantone suggestion | CMYK suggestion |
| --- | --- | --- |
| Void Black | Pantone Black 6 C | 75 / 68 / 67 / 90 |
| Signal White | Uncoated natural | Paper stock, no ink |
| Aged Gold | Pantone 874 C (metallic) or 873 C | 22 / 32 / 68 / 9 |
| Deep Space Blue | Pantone 5395 C | 93 / 85 / 44 / 54 |
| Deep Graphite | Pantone 419 C | 72 / 64 / 63 / 70 |

Always proof on uncoated stock first. Coated stock makes the palette feel cosmetic; uncoated makes it feel permanent.
