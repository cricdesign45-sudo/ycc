# AGENTS.md — Young Warriors Cricket Club

## Project Overview

A Next.js 14 App Router cricket academy web application. No backend currently — all data is static/mock defined in `lib/data.ts`. The architecture is designed for future backend integration.

## Directory Structure

```
app/                   # Next.js App Router pages
  layout.tsx           # Root layout: ThemeProvider + Navbar + Footer + WhatsAppButton
  globals.css          # Design tokens, utility classes, component layer
  page.tsx             # Home page (all sections)
  about/               # About Us
  coaches/
  conduct/             # Code of Conduct
  contact/
  facilities/
  faq/
  fees/                # Interactive fee calculator (client component)
  gallery/             # Lightbox gallery (client component)
  players/             # Player directory with search/filter (client component)
  privacy/
  programs/
  rankings/            # Leaderboard (client component)
  register/            # 8-step wizard
    page.tsx           # Form orchestrator (client component)
    steps/             # Step1–Step8 components
    SuccessScreen.tsx  # Post-submit confirmation
  schedule/
  terms/

components/
  Navbar.tsx           # Sticky nav with dropdown, mobile menu, dark toggle
  Footer.tsx           # Links, contact, social
  ThemeProvider.tsx    # Context for dark/light mode (reads/writes localStorage)
  DarkModeToggle.tsx   # Sun/Moon toggle button
  WhatsAppButton.tsx   # Floating bottom-right WhatsApp CTA
  AnimateIn.tsx        # Scroll-triggered fade/slide wrapper
  StatsCounter.tsx     # Animated number counter on scroll
  TestimonialsSlider.tsx  # Auto-rotating testimonial carousel

lib/
  data.ts              # All static data: ACADEMY, STATS, COACHES, PROGRAMS, FEES, SCHEDULE, etc.
  utils.ts             # cn(), formatCurrency(), formatNumber()

public/
  manifest.json        # PWA manifest
```

## Design System

All colors and theme values are defined as CSS custom properties in `app/globals.css`:
- `--bg-primary`, `--bg-secondary`, `--bg-tertiary` — background layers
- `--surface`, `--surface-elevated` — card backgrounds
- `--text-primary`, `--text-secondary`, `--text-muted` — text hierarchy
- `--accent-green` (#2D6A4F), `--accent-gold` (#C9A94D) — brand accents
- `--border`, `--border-strong` — borders

**Dark mode** flips all values when `<html class="dark">`. The ThemeProvider sets this class.

**Fonts**: `--font-oswald` for headings (all-caps, bold), `--font-dm-sans` for body. Both loaded from Google Fonts in `app/layout.tsx`.

## Tailwind Notes

- `tailwind.config.ts` maps to CSS variables via `var()` — use CSS variables directly for theme-aware colors rather than Tailwind color classes
- Component classes (`.card`, `.btn-primary`, `.badge-green`, etc.) are in `@layer components` in globals.css
- Do NOT use `text-black`/`bg-white` directly — use CSS variable equivalents

## Adding Pages

Pages are server components by default. Add `'use client'` only when needing React state/effects. Pattern:
```tsx
import { Metadata } from 'next'
import AnimateIn from '@/components/AnimateIn'

export const metadata: Metadata = { title: 'Page Title' }

export default function MyPage() {
  return (
    <div>
      <section className="py-16 sm:py-24 hero-gradient border-b border-[var(--border)]">
        {/* hero */}
      </section>
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimateIn>...</AnimateIn>
        </div>
      </section>
    </div>
  )
}
```

## Backend Extensibility Notes

The app is structured for backend-readiness:
- `lib/data.ts` exports should be replaced with API calls or database queries
- Registration form (`app/register/`) submits to `console.log()` — wire to a Netlify Function or API route
- Player directory and rankings use mock data — replace with real DB queries
- Authentication hooks points: wrap protected routes with middleware

## Non-obvious Decisions

- **Fees page** uses client component because the fee calculator needs React state for interactive sliders
- **Registration** saves draft to localStorage with key `ywcc_registration_draft` — allows save & resume
- **AnimateIn** uses IntersectionObserver (not Framer Motion) to keep bundle small and work without JS hydration issues
- **ThemeProvider** suppresses hydration warning on `<html>` — dark mode is set client-side to avoid FOUC
- **Navbar** uses a ref-based click-outside handler for the "More" dropdown
