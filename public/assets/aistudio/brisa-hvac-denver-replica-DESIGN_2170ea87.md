# Brisa HVAC — DESIGN.md

## 1. Visual Direction
Warm architectural editorial aesthetic adapted for residential home services. Replaces standard cold-blue HVAC templates with calm **bone alabaster surfaces**, **deep pine forest green contrast blocks**, **mint status accents**, and razor-sharp hairline dividers. Authoritative, trustworthy, unhurried.

## 2. Color Palette
| Token | Hex | Source Framer Token | Usage |
| --- | --- | --- | --- |
| Bone Canvas | `#f3f1ea` | `--token-EU_sMPrGg` | Primary page background, light text on dark |
| Cream Alt | `#f8f4ee` | `--token-vCZhT973m` | Alternating section surface, subtle cards |
| Pure Surface | `#ffffff` | `--token-YXQ7orvlU` | Elevated cards, inputs, pill badges |
| Pine Dark | `#0f2a20` | `--token-w_7bITqiA` | Utility bar, Comfort Club band, footer, primary CTAs |
| Ink Primary | `#121a16` | `--token-TPEZLhlZ5` | Headings & high-contrast copy |
| Ink Deep | `#14201a` | `--token-xhw6ZyIRI` | Strong labels & borders |
| Sage Body | `#58665e` | `--token-z_K7k4Kch` | Body copy, subtitles, metadata |
| Forest Emerald | `#1e4d3a` | `--token-FqjaCnfm9` | Hover fills, secondary accents, focus rings |
| Mint Pale | `#cfe9d6` | `--token-J2fGRMRX7` | Feature pills, highlight chips on light surfaces |
| Mint Bright | `#8fd1a6` | `--token-e8FJXuxAt` | Live status dots & accents on Pine Dark |
| Steel Blue | `#1e3a4c` | `--token-DXvoQ1wzV` | Secondary cooling accent |
| Hairline Light | `#d7dfd8` | `--token-ZMDRfMQOU` | Card borders & horizontal dividers |
| Hairline Dark Alpha | `#14201a1f` | `--token-CcZ7cfmG4` | Subtle borders on Bone Canvas |
| Hairline Light Alpha | `#f3f1ea29` | `--token-vCGfmZCIT` | Borders inside Pine Dark sections |
| Bone Muted | `#f3f1eaad` | `--token-cjdzZd_rc` | Secondary body copy on Pine Dark |

## 3. Typography Scale
- **Display / Metrics**: `Manrope Variable` (`200..800`), tight tracking (`-0.03em` to `-0.02em`), `tabular-nums` on figures (`52 min`, `12,000+`, `$17/mo`, `4.9`).
- **UI / Body**: `Inter Variable` (`100..900`), clean legibility on small pills and uppercase eyebrows.
- **H1 Hero**: `clamp(2.5rem, 5vw, 4.25rem)` / `line-height: 1.04` / weight `600`.
- **H2 Section**: `clamp(2rem, 3.6vw, 3rem)` / `line-height: 1.1` / weight `600`.
- **H3 Card**: `1.25rem`–`1.5rem` / `line-height: 1.25` / weight `600`.
- **Body Lead**: `1.0625rem`–`1.125rem` / `line-height: 1.6` / `#58665e`.
- **Eyebrow / Label**: `0.75rem` / uppercase / tracking `0.08em` / weight `600`.

## 4. Spacing, Radii & Layout
- **Max container**: `1200px` primary content (`1440px` wide canvas).
- **Breakpoints**: `1440px`, `1439px`, `1200px`, `810px`, `809px`, `600px`, `400px`, `340px`.
- **Section rhythm**: `py-16 md:py-24 lg:py-28` alternating `#f3f1ea`, `#f8f4ee`, and `#0f2a20` contrast bands.
- **Radii**: `rounded-full` (pills, CTAs, avatars), `rounded-2xl` (cards, image frames), `rounded-3xl` (featured hero/service panels).
- **Elevation**: Flat architectural borders (`1px solid #d7dfd8` or `#14201a1f`) over heavy drop shadows; reserve subtle `backdrop-blur-md` for the sticky header.

## 5. Motion Tokens
- **Reveal Easing**: `cubic-bezier(0.22, 1, 0.36, 1)`
- **Reveal Duration**: `600ms` (`translateY(24px) -> 0`, `opacity: 0 -> 1`, `60ms` sibling stagger)
- **Interactive Duration**: `240ms` (tabs/buttons), `300ms` (FAQ accordion height), `500ms` (editorial image hover zoom `1.03`)
- **Marquee Engine**: `requestAnimationFrame` delta-clamped horizontal loop at `38px/s` with CSS gradient mask edges
- **Reduced Motion**: Immediate visibility, static logo grid, disabled scroll parallax.

## 6. Component Rules
- **Primary CTA**: Pine fill (`#0f2a20`), Bone text (`#f3f1ea`), `rounded-full`, hover `#1e4d3a`.
- **Secondary CTA**: Transparent or white pill with `1px solid #14201a1f`, `#121a16` text.
- **Cards**: Flat `#ffffff` or `#f8f4ee` fill, `1px solid #d7dfd8`, generous `24px–32px` padding.
- **Status Badges**: `rounded-full`, `#cfe9d6` bg with `#0f2a20` ink (light sections) or `rgba(143,209,166,0.14)` bg with `#8fd1a6` ink (dark sections).
- **Z-Index Ceiling**: Strictly `0`, `1`, `2`, `3`, `5`, `6`.