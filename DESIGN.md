# Design Brief: SUNDAYS

## Tone & Purpose
Premium luxury handcrafted cookie brand. Dark cinematic aesthetic meets minimal editorial typography. Emotion-first branding for Gen Z premium dessert buyers. Tighter spacing system, glossy gold premium CTAs, and distinctive craft storytelling visual language.

## Color Palette
| Token | OKLCH | Use | Hex Approx |
| --- | --- | --- | --- |
| green-luxury-dark | 0.06 0.02 270 | Hero, signature sections, craft page | #06110D |
| green-luxury-light | 0.12 0.02 270 | Dark mode cards, craft accents | #0A1511 |
| gold-primary | 0.67 0.09 70 | Buttons, CTAs, accents | #C8A55B |
| gold-hover | 0.7 0.1 70 | Glossy gold hover, glow effects | #D8B56C |
| cream-light | 0.98 0.01 60 | Body text, light sections | #F4EEE6 |
| cream-muted | 0.85 0.01 60 | Muted text, secondary labels | #8A847A |

## Typography
| Use | Font | Scale | Weight |
| --- | --- | --- | --- |
| Display/Hero | Cormorant Garamond | 72–96px | 700 |
| Headings | Cormorant Garamond | 32–48px | 600 |
| Body | Inter | 14–18px | 400–500 |
| Labels | Inter | 12px | 600 |

## Structural Zones
| Zone | Background | Treatment |
| --- | --- | --- |
| Hero | dark green (#06110D) | Cinematic image overlay, centered editorial text, glossy gold CTAs |
| Menu/Products | white/cream | Card-based, tight spacing, rounded 16px, hover elevation |
| Craft Page | gradient dark green + subtle gold accents | Dual-layer blur backgrounds, distinctive storytelling layout, centered premium content |
| Product Cards | subtle card elevation | Rounded 16px, luxury-glow shadow, dual-image toggle, hover zoom |
| Footer | dark green (match hero) | Editorial grid, cream text, premium spacing |

## Component Patterns
- **Buttons (CTA)**: `.btn-gold-glossy` — matte gold base, glossy shadow inset, hover lift + glow, premium rounded 8px
- **Buttons (Secondary)**: Cream background, dark green text, border accent gold
- **Cards**: Rounded 16px, subtle dark card shadow, hover elevation, tight spacing inside
- **Forms**: Cream background, dark green border, rounded 6px, gold focus ring
- **Navigation**: Transparent sticky navbar, blur on scroll, gold underline on hover
- **Badges**: Gold text on dark green bg, small caps, letter-spacing

## Spacing System
- `--spacing-xs`: 0.25rem (micro-spacing)
- `--spacing-sm`: 0.5rem (compact gaps)
- `--spacing-md`: 1rem (default card padding)
- `--spacing-lg`: 1.5rem (section gaps, `.spacing-luxury`)
- `--spacing-xl`: 2rem (hero padding)
- `--spacing-2xl`: 3rem (hero margins)
- `--spacing-3xl`: 4rem (section top/bottom)

## Motion & Animation
- **Fade-up**: 0.4s cubic-bezier(0.4, 0, 0.2, 1) on scroll reveal
- **Glossy glow**: Smooth shadow + scale on gold button hover (0.3s)
- **Hover elevation**: 120ms smooth shadow + 2px translateY
- **Craft page entrance**: Staggered reveal with blur backdrop fade
- **Transitions**: 0.3s cubic-bezier(0.4, 0, 0.2, 1) for all interactive elements

## Constraints & Guardrails
- No default bootstrap blue; use gold #C8A55B (#C8A55B) for all customer CTAs
- All colors via CSS custom properties (OKLCH format only)
- Dark mode: deep green backgrounds, cream text, gold unchanged
- Glossy gold buttons reserved for hero and menu CTAs ("SEE THE MENU", "ORDER NOW")
- Craft page uses gradient + blur layers for distinctive, premium treatment
- No rainbow palettes; stick to dark green + gold + cream
- Remove oversized padding; use `--spacing-*` tokens exclusively

## Signature Details
- Cinematic food photography in hero sections
- Thin, elegant Cormorant Garamond headings (editorial magazine feel)
- Muted gold hover effects (glossy, not neon)
- Generous rhythm with tighter gaps (premium density)
- Glossy shadow + inset highlight on gold buttons (depth illusion)
- Craft page: gradient background + dual blur circles for mystique
- Premium rounded corners (16px cards, 8px buttons, 6px inputs)
