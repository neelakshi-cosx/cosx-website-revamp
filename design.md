# Wrangle.ai — Extracted Design System

> Extracted from `https://wrangle.ai/` on 2026-05-25.
> Source: automated token extraction + Playwright computed-style inspection + visual analysis.
> Scope: landing page only. Dynamic routes, product UI, and dark mode (if any) are not covered.

---

## 1. Brand Identity

**Product:** Wrangle — AI-powered outbound recruiting OS
**Tagline:** "From Search to Shortlist in Minutes"
**Aesthetic:** Clean, airy, minimal. White-first. Single accent colour. Soft gradients for warmth without noise.

### Logo
- Mark: a stylised bracket/puzzle-piece glyph rendered in brand green
- Logotype: "Wrangle" in Geist Medium alongside the mark
- Brand green: `#33d54b` (see Colours → Accent)

---

## 2. Colour Palette

### Core semantic colours

| Token | Hex / Value | Usage |
|---|---|---|
| `--color-bg` | `#ffffff` | Page background, card surface |
| `--color-surface` | `#f7f7f7` | Subtle surface, hover states |
| `--color-surface-mid` | `#f8f8f8` | Section dividers, alternate rows |
| `--color-text-primary` | `rgba(0,0,0,0.80)` ≈ `#1a1a1a` | Headings, bold body copy |
| `--color-text-secondary` | `rgba(0,0,0,0.60)` ≈ `#666666` | Sub-labels, CTA labels, muted headings |
| `--color-text-body` | `rgba(0,0,0,0.50)` ≈ `#808080` | Paragraph body copy |
| `--color-text-muted` | `rgba(0,0,0,0.30)` ≈ `#b3b3b3` | Placeholder, disabled |
| `--color-border` | `rgba(0,0,0,0.10)` ≈ `#e6e6e6` | Dividers, card borders |
| `--color-border-strong` | `rgba(0,0,0,0.60)` | Button outlines, focused states |
| `--color-ink` | `#3a3a3a` | Body copy fallback (dark mode prep) |

### Accent

| Token | Value | Usage |
|---|---|---|
| `--color-accent` | `#33d54b` | Logo, "Get started" CTA, status badges, interactive highlights |
| `--color-accent-light` | `rgb(0,255,38)` | Hover / glow variant of accent |
| `--color-accent-muted` | `rgba(51,213,75,0.15)` | Soft background tints (e.g. badge fill) |

### Gradient palette
Used for hero and section backgrounds — always white-to-pastel, never opaque.

| Token | Value | Typical use |
|---|---|---|
| `--gradient-hero-lavender` | `linear-gradient(#fff 19%, rgb(217,227,250) 100%)` | Hero section background |
| `--gradient-hero-periwinkle` | `linear-gradient(#fff 24%, rgb(218,218,246) 75%)` | Feature section background |
| `--gradient-hero-sky` | `linear-gradient(#fff 28%, rgb(198,229,248) 81%)` | Alternate section backgrounds |
| `--gradient-surface` | `linear-gradient(#f7f7f7 0%, #fff 50%)` | Card hover/surface lift |
| `--gradient-fade-out` | `linear-gradient(#fff 0%, #fff 61%, transparent 100%)` | Fade-to-transparent overlays |

**Extracted gradient stops (periwinkle):** `#dadadf` · **Sky:** `#c6e5f8` · **Lavender:** `#d9e3fa`

---

## 3. Typography

### Typeface

| Role | Family | Source |
|---|---|---|
| Everything | **Geist** | Vercel open-source font (`fonts.googleapis.com` or self-hosted) |
| System fallback | `Geist Placeholder`, `sans-serif` | Loaded via `@font-face` swap |

Wrangle uses **Geist exclusively** — no serif, no mono. All weight variation comes from `font-weight: 400` (regular) and `font-weight: 500` (medium).

### Type scale

| Step | Size | Weight | Line height | Letter spacing | Usage |
|---|---|---|---|---|---|
| `display` | 48px / 3rem | 500 | 1.00 | −1.92px (−0.04em) | H1 hero headline |
| `heading-1` | 32px / 2rem | 500 | 1.00 | −0.64px (−0.02em) | Section titles, stat numbers |
| `heading-2` | 24px / 1.5rem | 500 | 1.00 | −0.48px (−0.02em) | Feature names, card headings |
| `heading-3` | 20px / 1.25rem | 500 | 1.00 | −0.40px (−0.02em) | Sub-feature titles |
| `subheading` | 18px / 1.125rem | 500 | 1.40 | −0.18px (−0.01em) | Intro copy, testimonial pull quotes |
| `body-lg` | 16px / 1rem | 400 | 1.30 | 0 | Hero body, testimonial body |
| `body` | 14px / 0.875rem | 400 | 1.40 | 0 | Card descriptions, general prose |
| `label` | 14px / 0.875rem | 500 | ~0.98 | −0.28px (−0.02em) | Button labels, person names, tags |
| `caption` | 12px / 0.75rem | 500 | ~0.98 | −0.24px (−0.02em) | Nav labels, announcement text, badges |
| `micro` | 12px / 0.75rem | 400 | 1.40 | 0 | Footer links, legal copy |

**Key pattern:** Headings use `line-height: 1.0` for tight stacking. Body uses `1.3–1.4`. Letter-spacing scales proportionally with size (tighter at large sizes, neutral at small).

---

## 4. Spacing

An 8-point base grid with some half-steps for fine control.

```
4   (half-step, inferred)
8   — micro gap, icon padding
10  — tight inline spacing
12  — small component padding
14  — compact row padding
16  — base unit (1× grid)
18  — slightly loose body spacing
24  — 1.5× grid, section sub-items
32  — 2× grid, card padding
40  — component separation
48  — section sub-padding
64  — medium section gap
80  — large section gap
96  — section padding (standard)
100 — section padding (large variant)
120 — hero vertical padding
180 — extra-tall hero / full-bleed sections
```

---

## 5. Border Radius

Framer renders components without exposing discrete radius tokens, but visual analysis gives:

| Token | Value | Usage |
|---|---|---|
| `--radius-none` | `0px` | Tables, full-bleed images |
| `--radius-sm` | `4px` | Inline tags, input fields |
| `--radius-md` | `6px` | Nav buttons ("Get started"), outlined CTAs |
| `--radius-lg` | `8–10px` | App screenshot mockup cards |
| `--radius-xl` | `12px` | Feature cards, testimonial cards |
| `--radius-pill` | `999px` | Announcement badges, status chips |

The primary CTA button ("Get started →") uses a **slightly rounded rectangle** (~6px), not a pill. This is a distinctive brand choice — subtly confident rather than bubbly.

---

## 6. Shadows & Elevation

| Token | Value | Usage |
|---|---|---|
| `--shadow-none` | `none` | Flat surfaces |
| `--shadow-hairline` | `rgba(0,0,0,0.06) 0px 1.5px 0px 0px` | Subtle bottom border on nav |
| `--shadow-card` | `rgba(255,255,255,0.8) 0px 0px 10.4px inset, rgba(0,0,0,0.08) 0px 2px 10px` | App mockup cards (frosted inner glow + soft drop) |
| `--shadow-focus` | `rgba(255,255,255,0.5) 0px 0px 0px 5px` | Focus ring on interactive elements |

The **frosted card shadow** (`inset white glow + soft drop`) is Wrangle's signature elevation treatment — it gives cards a lit-from-within feeling without harsh depth.

---

## 7. Components

### Navigation bar
- White background, no shadow (hairline bottom border on scroll)
- Logo left, nav links centre-left, CTA right
- Nav links: 14px Geist Regular, `rgba(0,0,0,0.8)`, no underline
- CTA button: `Get started →` — 14px Geist Medium, `rgba(0,0,0,0.6)`, outlined with `rgba(0,0,0,0.1)` border, `border-radius: 6px`, padding `8px 14px`

### Announcement badge / chip
- Full pill shape (`border-radius: 999px`)
- Light surface background with `rgba(0,0,0,0.1)` border
- 12px Geist Medium, `rgba(0,0,0,0.8)`
- Optional leading dot or icon in brand green

### Hero section
- Gradient background: white → soft lavender/periwinkle (bottom)
- H1 (48px) centred or left-aligned
- Sub-copy 16px `rgba(0,0,0,0.5)` below heading
- Two CTAs: primary outlined + secondary text link
- App screenshot floated right or centred below copy

### CTA buttons

| Variant | Background | Text | Border | Radius |
|---|---|---|---|---|
| Primary outlined | `#ffffff` | `rgba(0,0,0,0.8)` | `rgba(0,0,0,0.1)` 1px | 6px |
| Ghost / text link | transparent | `rgba(0,0,0,0.8)` | none | — |
| Nav CTA (dark) | `#3a3a3a` or black | `#ffffff` | none | 6px |

All buttons show `→` arrow suffix for navigation CTAs.

### Feature cards (app sections)
- White / `#f7f7f7` background
- Shadow: frosted inner glow + soft drop
- Heading: 20px Geist Medium
- Body: 14–16px Geist Regular
- `border-radius: 10–12px`

### Testimonial cards
- White card
- 16px body copy with quotation mark treatment
- Person name: 14px Medium, role: 14px Regular `rgba(0,0,0,0.6)`
- Avatar: circular, 32–40px

### Stat / metric callout
- Large number: 32–48px Geist Medium, full black
- Label: 14–16px Regular, `rgba(0,0,0,0.5)`

### Status badge
- "All Systems Normal" — green dot + 12px caption
- Green: `#33d54b`

---

## 8. Iconography

- **Logo mark:** Custom bracket/puzzle-piece glyph in `#33d54b`
- **Arrow →:** Used as button suffix throughout, not an icon file — a Unicode character in the same typeface
- No icon library detected; icons in product screenshots appear to be custom or Heroicons-style outlines

---

## 9. Motion & Interaction (observed)

- Hover on cards: subtle lift (`transform: translateY(-2px)`) with shadow transition
- Button hover: background darkens slightly (`#f9f9f9`)
- No jarring transitions; all feel ~150–200ms ease-out
- Announcement banner at top: appears with a slide-in animation

---

## 10. Overall Design Principles

1. **White-first:** The canvas is always white. Gradients add warmth at the edges.
2. **Single accent:** `#33d54b` green does all the colour work — logo, status, one CTA highlight. Nothing competes.
3. **Geist everywhere:** A single typeface in two weights (400/500) handles the full typographic hierarchy.
4. **Tight headings, airy body:** `line-height: 1.0` on large type for editorial density; `1.3–1.4` on body for readability.
5. **Negative tracking at scale:** Letter-spacing scales with font size (`font-size × −0.04` for display, tapering to `0` at 16px).
6. **Frosted elevation:** Cards feel lifted through inset white glow, not just drop shadow.
7. **Functional arrows:** Every navigational CTA ends in `→`. No icon packs.

---

## 11. CSS Starter Tokens

```css
/* wrangle-tokens.css — starter, not exhaustive */
:root {
  /* Colors */
  --color-bg:              #ffffff;
  --color-surface:         #f7f7f7;
  --color-surface-mid:     #f8f8f8;
  --color-text-primary:    rgba(0, 0, 0, 0.80);
  --color-text-secondary:  rgba(0, 0, 0, 0.60);
  --color-text-body:       rgba(0, 0, 0, 0.50);
  --color-text-muted:      rgba(0, 0, 0, 0.30);
  --color-border:          rgba(0, 0, 0, 0.10);
  --color-border-strong:   rgba(0, 0, 0, 0.60);
  --color-ink:             #3a3a3a;
  --color-accent:          #33d54b;
  --color-accent-light:    #00ff26;
  --color-accent-muted:    rgba(51, 213, 75, 0.15);

  /* Gradients */
  --gradient-hero-lavender:   linear-gradient(#fff 19%, rgb(217, 227, 250) 100%);
  --gradient-hero-periwinkle: linear-gradient(#fff 24%, rgb(218, 218, 246) 75%);
  --gradient-hero-sky:        linear-gradient(#fff 28%, rgb(198, 229, 248) 81%);
  --gradient-surface:         linear-gradient(#f7f7f7 0%, #fff 50%);

  /* Typography */
  --font-sans:   "Geist", "Geist Placeholder", sans-serif;
  --font-weight-regular: 400;
  --font-weight-medium:  500;

  /* Type scale */
  --text-display:    48px;
  --text-h1:         32px;
  --text-h2:         24px;
  --text-h3:         20px;
  --text-subheading: 18px;
  --text-body-lg:    16px;
  --text-body:       14px;
  --text-caption:    12px;

  /* Letter spacing */
  --tracking-display:  -0.04em;
  --tracking-heading:  -0.02em;
  --tracking-sub:      -0.01em;
  --tracking-normal:    0;

  /* Line heights */
  --leading-tight:   1.00;
  --leading-snug:    1.30;
  --leading-normal:  1.40;

  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
  --space-7: 40px;
  --space-8: 48px;
  --space-9: 64px;
  --space-10: 80px;
  --space-11: 96px;
  --space-12: 120px;
  --space-13: 180px;

  /* Border radius */
  --radius-sm:   4px;
  --radius-md:   6px;
  --radius-lg:   10px;
  --radius-xl:   12px;
  --radius-pill: 999px;

  /* Shadows */
  --shadow-hairline: rgba(0, 0, 0, 0.06) 0px 1.5px 0px 0px;
  --shadow-card:     rgba(255, 255, 255, 0.8) 0px 0px 10.4px inset,
                     rgba(0, 0, 0, 0.08) 0px 2px 10px 0px;
  --shadow-focus:    rgba(255, 255, 255, 0.5) 0px 0px 0px 5px;

  /* Transitions */
  --transition-fast:   150ms ease-out;
  --transition-normal: 200ms ease-out;
}
```

---

## 12. Extraction Notes & Caveats

- **Framer-rendered site:** Framer inlines styles via class hashes, not CSS variables, so the automated extractor returned an empty palette. All colour values above were read from `getComputedStyle` at runtime via Playwright.
- **Palette depth:** The landing page is heavily white/near-white. Interior pages (product UI, pricing, blog) likely introduce more surface colours not captured here.
- **Radius:** Framer doesn't expose radius as a CSS custom property; values above are visually estimated from screenshots.
- **Motion:** Transition details are inferred from visual observation, not from computed CSS.
- **This is a v1 starter** — treat it as a solid basis for inspiration or port, not a pixel-exact spec.

Generated files in this repo:
- `design-system/tokens.json` — structured token JSON (spacing, typography, source metadata)
- `design-system/tokens.css` — starter CSS variables from automated extractor
- `design.md` — this document (hand-curated synthesis)
