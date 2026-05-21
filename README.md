# दोस्तों की चाय

Premium editorial single-page site for an Indian chai brand.
Next.js 15 (App Router) · Tailwind CSS · Framer Motion (minimal).

## Run

```bash
npm install
npm run dev
# http://localhost:3000
```

## Stack & Structure

```
app/
  layout.tsx        # fonts, metadata, viewport
  page.tsx          # composes sections
  globals.css       # Tailwind base + component utilities
components/
  Nav.tsx           # sticky editorial nav + theme toggle
  Hero.tsx          # fullscreen hero with Devanagari display type
  About.tsx         # two-column editorial about
  Menu.tsx          # 1 / 2 / 3-column responsive menu grid
  Ambience.tsx      # asymmetric editorial image grid
  Location.tsx      # embedded Google Map + info
  Footer.tsx        # warm minimal footer
  FadeIn.tsx        # reusable on-scroll fade (respects prefers-reduced-motion)
  ThemeProvider.tsx # light/dark theme context, persists to localStorage
public/
  hero-light.png    # hero asset (light theme)
  hero-dark.png     # hero asset (dark theme)
tailwind.config.ts  # palette (cream, beige, peach, clay, bark, chai, ink)
next.config.ts      # remote images (Unsplash), AVIF/WebP
```

## Design

- Palette: `#F7F1E8` cream · `#EDE3D2` beige · `#E8C9A8` peach · `#C99B7A` clay · `#6B4A2B` bark · `#3E2A18` chai · `#1A1410` ink.
- Headings: Playfair Display. Devanagari: Tiro Devanagari Hindi. Body: Inter.
- Motion: scroll fade-in + slow hover scale on images only. Respects `prefers-reduced-motion`.

## Theming

Light / dark theme via `ThemeProvider`. Toggle in nav. State written to
`document.documentElement.dataset.theme` and persisted in `localStorage`
under key `dkc-theme`. Hero swaps between `hero-light.png` and `hero-dark.png`.

## Responsive

Mobile-first. Verified at 360 / 768 / 1024 / 1440 / 1920 / 2560.
Hero headline scales by viewport units, capped on ultrawide.

## Images

All hero / menu / ambience images via `next/image` against Unsplash with
`sizes` set per breakpoint. Swap in your own assets later by replacing
the `src` URLs in each section file.

---

crafted by Barqova
