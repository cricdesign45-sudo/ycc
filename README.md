# Young Warriors Cricket Club

**Young Warriors Cricket Club** is a production-grade cricket academy web application built for a youth cricket club established in 2025 in Nerori, Jharkhand, India.

## Tagline
**Learn • Play • Earn**

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS + CSS custom properties |
| Animations | CSS transitions + IntersectionObserver |
| Forms | React Hook Form + Zod validation |
| State | React `useState` / `useEffect` |
| Deployment | Netlify (via `@netlify/plugin-nextjs`) |
| Fonts | Oswald (display) + DM Sans (body) via Google Fonts |

## Running Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev
# → http://localhost:3000

# Or use Netlify CLI for full feature emulation
netlify dev
# → http://localhost:8888
```

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, stats, programs preview, schedule, coaches, testimonials, map, CTA |
| `/about` | Academy story, vision, mission, values, timeline |
| `/programs` | Full programs listing (U8, U15, Above 15) |
| `/coaches` | Coach profiles |
| `/schedule` | Weekly training schedule |
| `/fees` | Fee structure + interactive calculator |
| `/register` | 8-step registration wizard with local storage save/resume |
| `/players` | Player directory with search and filters |
| `/rankings` | Gamified leaderboard with podium |
| `/gallery` | Media gallery with lightbox |
| `/contact` | Contact form + WhatsApp + map |
| `/facilities` | Ground details and equipment |
| `/faq` | Accordion FAQ |
| `/terms` | Terms & conditions |
| `/privacy` | Privacy policy |
| `/conduct` | Code of conduct |

## Key Features

- **Dark mode** — system preference + manual toggle, persisted in localStorage
- **Responsive** — mobile-first design, works on all screen sizes
- **PWA ready** — manifest.json for installable app
- **Registration wizard** — 8 steps, Zod validation, auto-save draft to localStorage
- **Fee calculator** — interactive sliders and toggles for cost estimation
- **Rankings leaderboard** — podium + full table with category filters
- **WhatsApp floating button** — quick contact access
- **Scroll animations** — IntersectionObserver-based fade/slide reveals
