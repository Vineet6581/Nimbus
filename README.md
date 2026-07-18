# Nimbus — Premium SaaS Landing Page

A production-quality, fully responsive landing page built with **pure HTML5, CSS3, and vanilla JavaScript**. No frameworks, no libraries — everything is handwritten.

Built as a frontend engineering assessment demonstrating semantic HTML, organized CSS architecture, accessible interactions, and tasteful motion design.

## Highlights

- **Sticky, glass header** with a responsive hamburger menu that collapses gracefully on mobile.
- **Hero** with a floating CSS/SVG illustration, dual CTAs, and an animated scroll indicator.
- **Six feature cards** with premium hover-lift, icon transitions, and staggered reveal.
- **About section** with a two-column layout, animated illustration, and intersection-observer-driven counters.
- **Services**, **project showcase**, and **testimonials** sections — all responsive and animated.
- **Contact form** with full client-side validation (name, email, budget, message), inline errors, and a success state.
- **Footer** with multiple link columns, social icons, a newsletter form, and legal links.

## JavaScript features

All implemented as small, isolated IIFE modules:

| Module | Responsibility |
| --- | --- |
| `LoadingScreen` | Animated boot screen, fades on `load`. |
| `StickyHeader` | Adds a solid/blurred state after scroll. |
| `MobileMenu` | Accessible hamburger toggle with Escape + resize handling. |
| `SmoothScroll` | Anchor links scroll smoothly and move focus for a11y. |
| `ActiveNavHighlight` | `IntersectionObserver` highlights the current section. |
| `ScrollProgress` | Top progress bar tracks reading position. |
| `BackToTop` | Floating button appears after threshold. |
| `ScrollReveal` | Staggered fade/slide-up reveal via `IntersectionObserver`. |
| `Counters` | Eased count-up animation when stats enter the viewport. |
| `ContactForm` | Per-field validation, inline ARIA-live errors, async success. |
| `NewsletterForm` | Email validation + confirmation state. |
| `FooterYear` | Auto-updates the copyright year. |

## CSS architecture

`src/style.css` is organized into clearly labeled sections:

1. Reset & base
2. Design tokens (CSS custom properties — color ramps, type scale, spacing, radius, shadows, motion)
3. Typography
4. Layout primitives (`.container`, `.section`)
5. Components (`.btn`, `.card`, `.field`, `.link-arrow`)
6. Sections (header, hero, features, about, services, work, testimonials, contact, footer)
7. Animations & reveal
8. Responsive (mobile-first; tablet ≤ 1023px, mobile ≤ 767px, small ≤ 419px)
9. Motion preferences & accessibility

Fluid typography uses `clamp()`. Spacing follows an 8px system. The palette is a teal-forward neutral scheme — no purple/indigo.

## Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`).
- Skip-to-content link.
- ARIA labels on icon-only controls; `aria-expanded` on the hamburger; `aria-live` error regions.
- Visible `:focus-visible` outlines and keyboard-friendly menu (Escape to close).
- Form fields have associated `<label>`s and `aria-describedby` error messages.
- `prefers-reduced-motion` disables non-essential animation.

## Responsive design

Mobile-first. Breakpoints:

- **Mobile**: 0–767px — single column, hamburger menu, stacked hero.
- **Tablet**: 768–1023px — two-column grids, condensed testimonials.
- **Desktop**: 1024px+ — full multi-column layouts.

## Folder structure

```
.
├── index.html
├── public/
│   └── favicon.svg
├── src/
│   ├── main.js
│   └── style.css
├── assets/
│   ├── icons/
│   └── images/
└── README.md
```

## Running locally

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build
npm run preview   # preview the build
```

## Tech stack

HTML5 · CSS3 (Custom Properties, Grid, Flexbox, `clamp()`, backdrop-filter) · Vanilla JavaScript (ES Modules, IntersectionObserver, matchMedia). No frameworks, no jQuery, no CSS framework.
