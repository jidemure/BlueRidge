Build an exact, high-fidelity replica of **Brisa HVAC** (`https://brisa-hvac.framer.website/` — *Brisa HVAC – Heating & AC Repair in Denver, 24/7*) using **React 19 + Vite + TypeScript**, **Tailwind CSS v4**, native **IntersectionObserver + requestAnimationFrame** motion, and **lucide-react**. This is a strict visual and structural reproduction of the source Framer site — NOT a modernized redesign or generic HVAC template. Preserve the warm bone-and-pine editorial palette, Manrope/Inter variable typography pairing, exact Framer breakpoints, low z-index discipline, asymmetric bento rhythm, and literal copy/data quirks.

### Preserve source quirks
- **Botanical-dark HVAC palette (anti-cliche)**: Do NOT replace the palette with generic bright blue/red contractor colors. The site pairs warm alabaster bone (`#f3f1ea` / `#f8f4ee`) with deep pine forest greens (`#0f2a20`, `#121a16`, `#14201a`, `#1e4d3a`) and mint accents (`#cfe9d6`, `#8fd1a6`), confining slate steel blue (`#1e3a4c`) to secondary accents.
- **Exact Framer breakpoint seams**: Honor the source media-query cutoffs at `1440px`, `1439px`, `1200px`, `810px`, `809px`, `600px`, `400px`, and `340px` (explicitly preserving the `810px`/`809px` tablet-to-mobile seam).
- **Literal 2026 editorial copy**: Keep `Denver · November 10, 2026` on Megan R.'s review card, `Mike Reyes · Owner since 2009` paired with `17 yrs`, and the utility banner text `Fall furnace tune-up $89 — book by Nov 30` exactly as published.
- **Repeated Framer responsive variants**: Source telemetry duplicates buttons/cards (`Repair` / `Maintenance` / `New system`, `Talk to a technician`, `Fast local response`, etc.) due to Framer's separate Desktop/Tablet/Mobile layers. Implement ONE semantic component per UI element styled responsively across breakpoints — preserve visual output without cloning hidden DOM nodes.
- **Initials + name formatting**: Reviews show a two-letter monogram circle (`MR`, `DK`) alongside name, city, and date.
- **Numbered FAQ sequence**: Buttons start at `02` through `05` in raw telemetry (`02 How fast can a technician get here?`, `03 Should I repair or replace my system?`, `04 Do you offer financing?`, `05 Which brands do you service?`). Include item `01` as an open/default expanded slot matching the `01`–`05` cadence; clearly flag item `01` copy for verification against the live rendered page.
- **Low z-index architecture**: Keep stacking strictly within `z-0`, `z-1`, `z-2`, `z-3`, `z-5`, `z-6`.

### CRITICAL FIDELITY CONSTRAINTS
- **Exact surface & ink palette**: Canvas `#f3f1ea`, warm alt `#f8f4ee` / `#f8f5ee`, card white `#ffffff`, deep pine dark `#0f2a20`, charcoal green ink `#121a16` / `#14201a`, muted sage body `#58665e`, forest emerald `#1e4d3a`, pale mint `#cfe9d6`, bright mint accent `#8fd1a6`, cooling steel blue `#1e3a4c`, light hairline `#14201a1f`, divider `#d7dfd8`, dark hairline `#f3f1ea29`, muted light ink `#f3f1eaad`.
- **Typography**: `Manrope Variable` / `Manrope` for display headlines, numeric stats (`52 min`, `1 yr`, `17 yrs`, `12,000+`, `$17/mo`), and logo wordmark; `Inter Variable` / `Inter` for body copy, nav, tabs, badges, and buttons.
- **Zero runtime animation libraries**: Do NOT install `framer-motion`, `gsap`, `lenis`, or `aos`. All scroll reveals, parallax offsets, marquee loops, and accordion/tab transitions MUST run on `IntersectionObserver`, `requestAnimationFrame`, and pure CSS transitions.
- **No fabricated imagery**: Use ONLY the extracted `framerusercontent.com` URLs from the Asset Map. Never inject Unsplash, Pexels, or synthetic URLs.
- **Strict single-line header discipline**: Preserve the utility announcement bar above the sticky frosted header with phone CTA `(303) 555-0148` and `Book Online` button.

### TECH STACK / DEPENDENCIES
- **Framework**: `react@^19`, `react-dom@^19`, `typescript`, `vite`
- **Styling**: `tailwindcss@^4`, `@tailwindcss/vite` (CSS-first `@theme` config — no `tailwind.config.js`)
- **Icons**: `lucide-react` (supplemented by exact literal inline SVG components listed in Vector / Icon Shapes)
- **Fonts**: Load `Inter` (variable `100..900`) and `Manrope` (variable `200..800`) via Google Fonts `<link>` in `index.html` or `@fontsource-variable/inter` and `@fontsource-variable/manrope`
- **File structure**: `src/data/siteData.ts` (all copy, assets, reviews, FAQs, areas), `src/hooks/useReveal.ts` (`IntersectionObserver`), `src/hooks/useRafLoop.ts` (`requestAnimationFrame` scroll/marquee), `src/components/{TopBar,Header,Hero,HeroTriageCard,WhySection,BrandMarquee,ServicesSection,ReviewsSection,ProcessSection,TeamSection,RepairReplaceSection,ComfortClubSection,ServiceAreasSection,FaqAndBookingSection,Footer}.tsx`.

### GLOBAL STYLE
Define exact Framer tokens in `src/index.css` using Tailwind CSS v4:
```css
@import "tailwindcss";
@theme {
  --color-bone: #f3f1ea;
  --color-cream: #f8f4ee;
  --color-cream-alt: #f8f5ee;
  --color-surface: #ffffff;
  --color-pine: #0f2a20;
  --color-ink: #121a16;
  --color-ink-deep: #14201a;
  --color-sage: #58665e;
  --color-emerald: #1e4d3a;
  --color-mint-pale: #cfe9d6;
  --color-mint: #8fd1a6;
  --color-steel: #1e3a4c;
  --color-divider: #d7dfd8;
  --color-line-dark: rgba(20, 32, 26, 0.12);
  --color-line-light: rgba(243, 241, 234, 0.16);
  --color-bone-muted: rgba(243, 241, 234, 0.68);
  --font-display: "Manrope Variable", "Manrope", system-ui, sans-serif;
  --font-sans: "Inter Variable", "Inter", system-ui, sans-serif;
  --breakpoint-xs: 340px;
  --breakpoint-sm: 400px;
  --breakpoint-md: 600px;
  --breakpoint-tablet: 810px;
  --breakpoint-desktop: 1200px;
  --breakpoint-wide: 1440px;
}
```
Also declare `:root` custom properties mirroring the exact source Framer token names (`--token-EU_sMPrGg: #f3f1ea`, `--token-YXQ7orvlU: #fff`, `--token-w_7bITqiA: #0f2a20`, `--token-TPEZLhlZ5: #121a16`, `--token-xhw6ZyIRI: #14201a`, `--token-z_K7k4Kch: #58665e`, `--token-qXITKiD47: #f3f1ea`, `--token-cjdzZd_rc: #f3f1eaad`, `--token-FqjaCnfm9: #1e4d3a`, `--token-J2fGRMRX7: #cfe9d6`, `--token-e8FJXuxAt: #8fd1a6`, `--token-CcZ7cfmG4: #14201a1f`, `--token-vCGfmZCIT: #f3f1ea29`, `--token-vCZhT973m: #f8f4ee`, `--token-hMA_7AdvS: #f8f5ee`, `--token-DXvoQ1wzV: #1e3a4c`, `--token-ZMDRfMQOU: #d7dfd8`). Set `body` to `bg-bone text-ink font-sans antialiased overflow-x-clip`, headings to `font-display tracking-[-0.03em]`, numeric callouts to `tabular-nums`, and `.mask-fade-x` utility using CSS `mask-image: linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)` for marquee edges.

### ASSET MAP
Decode `&amp;` to `&` in JSX `src` attributes while keeping exact query dimensions:
- **OG / Social Meta (`index.html`)**: `https://framerusercontent.com/images/uJvU0x9no4bIovpmZkJHKGTLrM4.jpg`
- **Hero Technician Visual (`1122×1058`, ~1.06:1)**: `https://framerusercontent.com/images/Y3iDmNbuKX4fBzBLrALvNk9Ew.jpg?width=1122&height=1058`
- **Why Section Owner Card — Mike Reyes (`1312×1199`, ~1.09:1)**: `https://framerusercontent.com/images/wRvFh3Kz0hNNUgbH4pBG8GOjdzA.jpg?width=1312&height=1199`
- **Avatar Cluster / Reviewers (`120×120`, 1:1 circles)**:
  - `https://framerusercontent.com/images/uJg1m7gEEi0eFIsM0I7vRCv6q0.jpg?width=120&height=120`
  - `https://framerusercontent.com/images/Vl6LPoWZCbIgZPKSN6fCy3o1P4Y.jpg?width=120&height=120`
  - `https://framerusercontent.com/images/fzvbQoTIHBN9IpaPhZoeMvbZo0s.jpg?width=120&height=120`
- **Brand Partner SVG Logos (6 items, height `64px` native)**:
  - `https://framerusercontent.com/images/VcrqRsKn5MalvHdrui5m2k84KPU.svg?width=189&height=64`
  - `https://framerusercontent.com/images/oQAhZliJYwXmmKZVmNwevKPBo.svg?width=159&height=64`
  - `https://framerusercontent.com/images/pdcZ5C2m6x12h0b83eG9lt1nXSw.svg?width=159&height=64`
  - `https://framerusercontent.com/images/ELZypyPMKEwAfUWrVuHDljutA.svg?width=204&height=64`
  - `https://framerusercontent.com/images/RckTgRsGVei7tZ1ErmNjhzBs.svg?width=174&height=64`
  - `https://framerusercontent.com/images/k0QrzR43kOAjld5OkodWZA8tKEc.svg?width=144&height=64`
- **Featured Service / Comfort Club Square Thermostat (`1254×1254`, 1:1)**: `https://framerusercontent.com/images/sLNDrhqZjk0e65pgbwAmiB9iF4.jpg?width=1254&height=1254`
- **Repair or Replace / Banner Wide Thermostat (`1254×725`, ~1.73:1)**: `https://framerusercontent.com/images/oZEaRABch1GnsnEZ6y3pSweexHY.jpg?width=1254&height=725`
- **Outdoor AC Service Visual (`1200×900`, 4:3)**: `https://framerusercontent.com/images/o3emlwxeB9T8Dio3kd0aAtd1F0.jpg?width=1200&height=900`
- **Team Portrait Cards Trio (`1122×1402`, 4:5)**:
  - `https://framerusercontent.com/images/p2mdnIlNuCiFZnnkr0QzRYKBpC8.jpg?width=1122&height=1402`
  - `https://framerusercontent.com/images/Mo5B1RzX1O39rXt82gc8Vpoi7EI.jpg?width=1122&height=1402`
  - `https://framerusercontent.com/images/A0wAeynH7MvXvDs61ueukqBZibA.jpg?width=1122&height=1402`

### VECTOR / ICON SHAPES
Inline these literal extracted SVG geometries (plus `lucide-react` icons `Phone`, `CalendarCheck`, `Check`, `ChevronDown`, `ArrowUpRight`, `Star`, `ShieldCheck`, `Clock`, `Wrench`, `Menu`, `X` for UI controls):
- **Google Badge Mark (`viewBox="0 0 18 18"`)** — render literally in the Hero rating pill (note: telemetry extracted 3 of 4 segments; include the extracted paths verbatim and supply `#34A853` lower arc only if matching full Google G):
  - `M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.716v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z` (`#4285F4`)
  - `M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z` (`#34A853`)
  - `M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z` (`#FBBC05`)
- **MapPin Mark (`viewBox="0 0 24 24"`, stroke icon offset inside container)**:
  - `M 0 3 C 0 1.343 1.343 0 3 0 C 4.657 0 6 1.343 6 3 C 6 4.657 4.657 6 3 6 C 1.343 6 0 4.657 0 3 Z`
  - `M 15 7.5 C 15 14.25 7.5 19.5 7.5 19.5 C 7.5 19.5 0 14.25 0 7.5 C 0 3.358 3.358 0 7.5 0 C 11.642 0 15 3.358 15 7.5 Z`
- **Flat-Rate Price Tag (`viewBox="0 0 24 24"`)**:
  - `M 0.219 9.219 C 0.079 9.079 0 8.888 0 8.69 L 0 0 L 8.69 0 C 8.888 0 9.079 0.079 9.219 0.219 L 18.531 9.531 C 18.823 9.823 18.823 10.298 18.531 10.591 L 10.594 18.531 C 10.301 18.823 9.826 18.823 9.533 18.531 Z`
  - `M 0 1.125 C 0 0.504 0.504 0 1.125 0 C 1.746 0 2.25 0.504 2.25 1.125 C 2.25 1.746 1.746 2.25 1.125 2.25 C 0.504 2.25 0 1.746 0 1.125 Z`
- **Fan / Airflow Blade (`viewBox="0 0 24 24"`)**:
  - `M 9.708 1.485 C 9.453 1.582 9.183 1.632 8.911 1.631 C 7.907 1.631 7.024 0.965 6.748 0 L 6.748 0 L 0.005 1.925 C -0.075 3.767 0.893 5.497 2.504 6.394 C 4.116 7.291 6.096 7.201 7.62 6.163 C 9.145 5.124 9.952 3.314 9.707 1.486 Z`
  - `M 3.006 9.375 C 3.108 8.753 3.465 8.203 3.99 7.857 C 4.516 7.511 5.163 7.401 5.774 7.554 L 5.774 7.554 L 7.477 0.753 C 5.921 -0.23 3.944 -0.252 2.366 0.695 C 0.788 1.643 -0.122 3.398 0.013 5.234 C 0.149 7.069 1.306 8.672 3.006 9.378 Z`
  - `M 5.422 0.654 C 3.708 -0.337 1.565 -0.192 0 1.02 L 0 1.02 C 0.487 1.418 0.785 2.003 0.822 2.631 C 0.858 3.259 0.63 3.873 0.193 4.326 L 0.193 4.326 L 5.231 9.201 C 6.812 8.38 7.819 6.762 7.858 4.981 C 7.897 3.201 6.962 1.54 5.419 0.651 Z`
- **Card / Schedule Box (`viewBox="0 0 24 24"`)**: `M 0 12 L 0 0 L 16.5 0 L 16.5 12 Z` with horizontal divider strokes `M 0 0 L 16.5 0`.

### MEDIA BEHAVIOR
- Apply `object-cover` with explicit container `aspect-[1122/1058]` (hero photo), `aspect-[1312/1199]` (Mike Reyes), `aspect-square` (avatars + square thermostat), `aspect-[1254/725]` (wide thermostat), `aspect-[4/3]` (outdoor AC unit), and `aspect-[4/5]` (team portraits) to guarantee zero CLS.
- Hero image loads with `loading="eager" fetchPriority="high" decoding="async"`; all below-the-fold images use `loading="lazy" decoding="async"`.
- Partner SVG logos render inside `.mask-fade-x` horizontal strip with `h-8 md:h-10 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity`.
- Subtle hover zoom (`scale-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`) on editorial photo cards inside `overflow-hidden` rounded containers.

### LAYER STACK / POSITIONING MAP
- `z-0`: Section backgrounds, subtle border frames, image backdrops inside `overflow-hidden` cards.
- `z-1`: Dark gradient scrims (`bg-gradient-to-t from-pine/85 via-pine/30 to-transparent`) over owner/service photos for legible bone text overlays.
- `z-2`: Card foreground content, stat badges, pill chips, and avatar stacks (`-space-x-2` overlapping rings).
- `z-3`: Hero floating triage bar (`Repair` / `Maintenance` / `New system`) and sticky section labels.
- `z-5`: Top utility bar and sticky navigation bar (`bg-bone/85 backdrop-blur-md border-b border-line-dark`), plus mobile drawer backdrop.
- `z-6`: Mobile navigation drawer panel and interactive booking confirmation toast/modal.

### SECTION DETAIL
1. **Header & Utility Bar**: Top pine strip (`#0f2a20`, `#f3f1ea` text) displaying `24/7 Emergency Service` (pulsing `#8fd1a6` dot), `Serving Denver Metro · Mon–Sat 7am–7pm`, and `Fall furnace tune-up $89 — book by Nov 30`. Below sits the sticky glass header (`z-5`): `Brisa HVAC` wordmark, single-row nav (`Services`, `Maintenance Plans`, `Financing`, `Reviews`, `Service Areas`, `About`), `Emergency 24/7 (303) 555-0148` link, and pine pill button `Book Online`. Collapse to hamburger drawer below `810px`.
2. **Hero**: Two-column desktop split (`1200px+`), stacked below `810px`. Left: white pill badge with Google SVG `4.9 · 1,280 Google reviews`, Manrope `H1` (`clamp(2.5rem, 5vw, 4.25rem)`, line-height `1.04`) `Heating & AC repair in Denver, done right the first time.`, sage lead paragraph (`Licensed technicians on call 24/7. You approve a flat-rate price before any work starts — and we never charge extra for nights or weekends.`), dual CTAs (`Call 24/7 · (303) 555-0148` pine fill + `Book Online` outlined), and 3 check-icon guarantees (`Same-day service when you call before noon`, `Upfront, flat-rate pricing`, `1-year parts & labor guarantee on every repair`). Right: rounded technician portrait (`Y3iDmNbuKX4fBzBLrALvNk9Ew.jpg`). Spanning bottom edge: interactive **Quick-Triage Bar** with `Repair` | `Maintenance` | `New system` segmented tabs updating the 4 inline KPI cells (`Next available: Same-day / Today call before noon`, `Avg. arrival: 52 min`, `Upfront quote: Before work starts`, `Overtime fee: $0` — dynamically tailored when toggling tabs).
3. **Why Brisa HVAC (`#about`)**: Eyebrow `Why Brisa HVAC`, heading `Why Denver homeowners choose us.`. Asymmetric bento grid: `ARRIVAL 52 min` (`Fast local response — Average arrival time across Denver.`), `GUARANTEE 1 yr` (`Parts & labor guarantee — Every repair we make is covered.`), tall photo card featuring Mike Reyes (`wRvFh3Kz0hNNUgbH4pBG8GOjdzA.jpg`) with scrim overlay (`Mike Reyes · Owner since 2009`, `17 yrs`, `Family-run in Denver`), `HOMES SERVED 12,000+` (`Trusted by neighbors — Jobs completed across Denver.`), and `BBB A+ Accredited` tile. Underneath: `We install and service all major brands` above the continuous rAF marquee of the 6 SVG brand logos.
4. **Our Services (`#services`)**: Eyebrow `Our services`, heading `Every season. Every system. Covered.`, copy `One team for heating, cooling and indoor air. We diagnose first, explain your options, and only then get to work.`, and `Talk to a technician` CTA. Featured split card (`AC Repair`, `Featured` mint pill, `Warm air, strange noises or no airflow — most repairs done the same day.`, chip list: `Same-day service`, `All brands`, `Refrigerant leaks`, paired with `o3emlwxeB9T8Dio3kd0aAtd1F0.jpg` outdoor AC photo). Companion service cards row (`Furnace & Heating`, `Maintenance & Tune-Ups`, `Indoor Air Quality`) using cream/white bordered surfaces and `sLNDrhqZjk0e65pgbwAmiB9iF4.jpg`.
5. **Reviews (`#reviews`)**: Eyebrow `Reviews`, heading `4.9 stars from 1,280 Denver homeowners.` with overlapping 3-avatar cluster (`uJg1m7gE...`, `Vl6LPoWZ...`, `fzvbQoTI...`). Cards grid featuring `MR Megan R.` (`Denver · November 10, 2026` — *"Furnace died at 11pm in January. The tech was here by midnight, fixed it, and didn’t charge a cent extra for the hour."*), `DK Daniel K.` (Aurora), and verified 5-star review styling with hairline borders `#d7dfd8`.
6. **How It Works**: Eyebrow `How it works`, heading `The Brisa HVAC Visit: from first call to follow-up.`, dual prompt (`Book your visit` or `call (303) 555-0148`). Numbered step cards beginning with `01 Same day — Book online or call` (*"Pick an arrival window that suits you, or call for same-day service."*), progressing through diagnostic, flat-rate quote, repair, and follow-up cards.
7. **Our Team**: Eyebrow `Our team`, heading `The people who show up at your door.`, subcopy `Background-checked, NATE-certified and local to Denver.`. Three-column `4:5` portrait grid using `p2mdnIlN...`, `Mo5B1RzX...`, and `A0wAeynH...`. Below: warm-cream `Join the team` hiring band (*"Want to keep Denver comfortable? We’re hiring technicians, installers and apprentices. Paid training and..."*).
8. **Repair or Replace (`#financing`)**: Eyebrow `Repair or replace?`, heading `We’ll tell you honestly which one you need.`, copy `A technician checks your system and shows you both options in writing, so you can decide.`, paired with `oZEaRABch1GnsnEZ6y3pSweexHY.jpg` and mint-accented financing callout card (`Financing available — New systems from $89/mo with approved credit.`).
9. **Comfort Club (`#maintenance`)**: Full-bleed **deep pine `#0f2a20`** contrast section with `#f3f1ea` text and `#8fd1a6` badges. Eyebrow `Comfort Club`, price callout `$17/mo` + pills (`Cancel anytime`, `Tune-ups scheduled for you`), heading `Two tune-ups a year. Zero surprises.`, copy `A plan built for Denver’s weather swings — so the first hot week of June isn’t the week your AC decides to quit.`
10. **Service Areas (`#areas`)**: Eyebrow `Service areas`, heading `Serving the Denver metro, from Arvada to Parker.`, copy `Local crews across the metro mean shorter drive times and faster help.`, interactive chip/card grid listing `Denver`, `Aurora`, `Lakewood`, `Arvada`, `Westminster`, plus surrounding metro neighborhoods.
11. **FAQ & Service Request / Footer (`#book`)**: Split layout with numbered FAQ accordion (`01` verified placeholder matching style, `02 How fast can a technician get here?`, `03 Should I repair or replace my system?`, `04 Do you offer financing?`, `05 Which brands do you service?`) and inline booking form (`Request service` submit button with client-side validation and confirmation state). Anchor footer links on `#0f2a20` dark surface matching header nav.

### GLOBAL ANIMATION / INTERACTION RULES
- **Scroll reveals (`useReveal`)**: Use `IntersectionObserver` (`threshold: 0.15`, `rootMargin: "0px 0px -48px 0px"`) triggering once. Hidden state `opacity-0 translate-y-6`, revealed `opacity-100 translate-y-0`, easing `cubic-bezier(0.22, 1, 0.36, 1)`, duration `600ms`, staggered `60ms` per sibling.
- **Continuous Brand Marquee (`useRafLoop`)**: Duplicate logo array once for seamless wrap; drive `translate3d(-x, 0, 0)` at ~`38px/sec` inside `requestAnimationFrame` with delta-time clamping (`dt <= 0.05s`). Pause smoothly on pointer hover/focus.
- **Scroll-linked subtle parallax**: Single passive scroll listener updating a CSS custom property `--hero-parallax` via `requestAnimationFrame` translating the hero technician frame `0px` to `24px` max across the viewport.
- **Glass sticky header compaction**: On `scrollY > 24`, transition header padding/border shadow subtly with `backdrop-blur-md bg-bone/88`.
- **Tab & Accordion motion**: Triage tabs use smooth active pill slide transition (`240ms cubic-bezier(0.22, 1, 0.36, 1)`); FAQ accordions animate `grid-template-rows` from `0fr` to `1fr` over `300ms` with rotating `ChevronDown`.

### COMMON MISTAKES TO AVOID
- Do NOT swap `#f3f1ea` / `#0f2a20` for stark white + cobalt blue or orange contractor clichés.
- Do NOT install `framer-motion` or `lucide-react` substitutes; use native IO + rAF.
- Do NOT invent fake stock photos, fake review counts (must stay `4.9 · 1,280`), or alter `2026` / `17 yrs` / `52 min` / `$17/mo` / `$89/mo` figures.
- Do NOT duplicate hidden mobile/desktop DOM trees — use responsive CSS grids and flex layouts.
- Do NOT use `z-50` / `z-[999]` — stay inside `z-0` through `z-6`.
- Do NOT break horizontal overflow (`overflow-x-clip` on root wrapper) or omit `.mask-fade-x` on the brand marquee.

### IMPLEMENTATION REQUIREMENTS
- Test exact responsive behavior at `1440px`, `1200px`, `810px`, `809px`, `600px`, `400px`, and `340px` (zero clipped text, clean header collapse below `810px`, stacked triage bar below `600px`).
- Respect `prefers-reduced-motion: reduce`: disable continuous rAF marquee drift (render static wrapped row), disable parallax transform, and show revealed sections immediately at `opacity: 1`.
- Accessibility: semantic landmarks (`header`, `main`, `section`, `footer`), single `<h1>`, `aria-expanded` on FAQ buttons and mobile menu, `role="tablist"`/`role="tab"`/`aria-selected` on Hero triage tabs, `focus-visible:ring-2 focus-visible:ring-emerald` on all interactive controls, and real `alt` text on every image.
- Deliverables: fully compiling Vite + React 19 + TS app with zero console errors, zero broken asset URLs, working interactive triage tabs, FAQ accordion, mobile drawer, and validated `Request service` form.