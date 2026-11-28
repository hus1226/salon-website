# Design system: African Nubian Queens Hair Braiding

Simple, modern, professional. Dark cocoa, cream text, one gold accent.

## Color
| Token | Value | Use |
|---|---|---|
| `--bg` | `#1A110C` | page background |
| `--raise` | `#241812` | alternate sections, cards, ticket |
| `--ink` | `#F6ECDD` | main text |
| `--muted` | `#C2B2A0` | supporting text |
| `--gold` | `#EBAA3A` | the only accent: buttons, labels, italic headline words, selected states |
| `--line` | `#3B2B20` | hairline borders |
| `--on-gold` | `#1A110C` | text on gold |

Rules: no other accent colors. Error text may use a soft coral (`#FF9B85`) only for form errors.

## Type
- Headlines: **Fraunces** (serif), weight 500 to 600, tight letter spacing. One italic gold word per headline for emphasis.
- Reading text and UI: **Instrument Sans**, weights 400 to 600.
- Scale: h1 48 to 86px, h2 37 to 58px, h3 about 21px, body 17px, lede 19px, small labels 12.5px uppercase with wide spacing.
- Labels: small caps style in gold with a short gold rule before them.

## Layout
- Content width 1040px, 16px side gutters on phones
- Sections have generous vertical space (72 to 120px)
- Sections alternate between `--bg` and `--raise`
- Each section opens with a thin line, a gold label, then the headline and one short sentence
- Hierarchy on the catalog: one featured style (large photo, big headline, price, time, button), then smaller equal cards

## Components
- **Buttons:** pill shaped, 48px high. Primary is gold. Secondary is outlined cream.
- **Filter chips:** pill outlined, selected is gold.
- **Style card:** square photo with rounded corners, serif name, one line "From $X · time".
- **Style detail dialog:** photo or pattern drawing with a toggle, facts row (price, time, lasts), braid size chips, book button.
- **Booking:** three steps (style, day, start time) plus a summary ticket that stays in view on desktop.
- **Scroll cue:** a small circle with a plaited arrow and the next section's name at the bottom of every section.

## Imagery
- Fewer and smaller photos. Rounded corners, thin border.
- Hero photo in an arch shape.
- Braid geometry only as faint accents (the zigzag in the hero background, the plait in the logo and arrows, pattern drawings in the style dialog).

## Motion
Gentle only: hover lift on buttons, slow image zoom on cards, a slow nudge on the scroll arrow. All motion is off when the visitor prefers reduced motion.

## Accessibility
- Body text contrast above 4.5:1 on all backgrounds
- Visible gold focus ring on every control
- Touch targets 44px or larger
- Native dialog for style details, buttons for filters with `aria-pressed`
- Visually hidden radio inputs for day and time pickers stay keyboard reachable

## Do not
Add new colors or fonts, add more photos per section, use heavy decoration, or hide key information (price, time, address) behind clicks.
