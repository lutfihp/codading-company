# Codading Company Website — Session Continuity

## What this is

Company profile website for **Codading**, a small software house based in Indonesia. Static site built with Next.js 15 (App Router, `output: 'export'`) and Tailwind CSS v3.

**Status:** Fully built and committed. 10 tests passing. Static export works (`npm run build` → `out/`). Pushed to GitHub (`main` branch). Remaining work is filling in real content placeholders (see below).

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15, App Router, static export |
| Styling | Tailwind CSS v3 with custom design tokens |
| i18n | Simple React context (no library) |
| Icons | lucide-react + inline WhatsApp SVG |
| Fonts | Plus Jakarta Sans (display), Inter (body) via `next/font/google` |
| Tests | Vitest + @testing-library/react + @testing-library/jest-dom |
| Images | `next/image` with `unoptimized: true` for static compat |

---

## File Map

```
app/
  layout.tsx        Server component. LocaleProvider wraps everything. Fonts loaded here.
  page.tsx          Composes all 8 sections in order.
  globals.css       Tailwind directives + .reveal/.is-visible animation + scroll-margin.
  icon.svg          SVG favicon (Next.js App Router convention — auto-injects <link>)
  icon.png          PNG favicon fallback (512px)
  apple-icon.png    Apple touch icon

components/
  Navbar.tsx        Fixed header, scroll-blur, hamburger, LocaleToggle, CTA.
  Hero.tsx          CSS blobs, dotted texture, staggered scroll reveal, two CTAs.
  About.tsx         12-col grid: narrative (7) + 3 pillar cards (5).
  Services.tsx      4 service cards in 2-col grid. Hover lifts icon tile.
  Portfolio.tsx     3 project cards. Cards 1+2 half-width, card 3 full-width row.
  Insights.tsx      3 blog cards. "Written by the founder" byline pill.
  Contact.tsx       Dark bg-ink-900 panel. WhatsApp card + Email card.
  Footer.tsx        3-col footer (brand/nav/contact). LocaleToggle in bottom bar.
  LocaleToggle.tsx  Shared EN/ID segmented pill. Used in Navbar + Footer.

lib/
  content.ts        Bilingual string catalog (EN + ID). All copy lives here.
  LocaleContext.tsx LocaleProvider, useLocale(), useI18n(). Reads/writes localStorage.
  images.ts         Placeholder image URL constants. Fill these with real URLs.

hooks/
  useScrollReveal.ts  IntersectionObserver hook → { ref, isVisible }. Disconnects after first fire.

deployment.md       VPS deployment guide (one-time nginx+certbot setup + recurring FileZilla workflow).
```

---

## Design Tokens (Tailwind)

Custom color scales defined in `tailwind.config.ts`:
- `cream` / `paper` — off-white backgrounds
- `brand-*` — teal/blue primary (brand-500 = main CTA color)
- `clay-*` — warm orange accent
- `sage-*` — green accent
- `ink-*` — dark text scale (ink-900 = near black, ink-400 = muted)

Custom shadows: `shadow-card`, `shadow-lift`, `shadow-nav`

Custom font families: `font-display` (Plus Jakarta Sans), `font-sans` (Inter)

---

## i18n Conventions

- All strings live in `lib/content.ts` under `en` and `id` keys
- `useI18n()` returns a `t(key)` function
- **Rich text pattern** (inline bold): use three keys — `key`, `key.strong`, `key.after`
  ```tsx
  <p>{t('hero.subtitle')}<strong>{t('hero.subtitle.strong')}</strong>{t('hero.subtitle.after')}</p>
  ```
- When adding new copy, always add both EN and ID versions. Key parity is tested.

---

## Scroll Reveal

Components use `useScrollReveal()` and apply `reveal` + `is-visible` classes:
```tsx
const { ref, isVisible } = useScrollReveal()
<section ref={ref}>
  <p className={`reveal ${isVisible ? 'is-visible' : ''}`} style={{ transitionDelay: '0ms' }}>
```
Stagger delays: 0, 60, 120, 180, 240ms per element. CSS in `globals.css`.

---

## Testing

```bash
npm test          # run all tests (Vitest)
npm run build     # static export to out/
npm run dev       # dev server at localhost:3000
```

Tests are in `__tests__/` at the repo root (3 files, 10 tests total).
`globals: true` is set in `vitest.config.ts` — required for jest-dom matchers.

---

## Placeholders to Fill

All remaining work is substituting real values for these placeholders:

### WhatsApp number
Replace `PLACEHOLDER` in:
- `components/Contact.tsx` line ~69: `href="https://wa.me/PLACEHOLDER"` and display text
- `components/Footer.tsx` line ~64: same

### Project images
In `lib/images.ts`, fill the empty strings with real hosted image URLs:
```ts
proj1: '', // Online Tutoring Platform screenshot
proj2: '', // TokoKita screenshot
proj3: '', // SekolahKu screenshot
```
Portfolio component renders a striped CSS placeholder div when URL is `''`.

### Live project URL
In `components/Portfolio.tsx`, find the Online Tutoring Platform card and replace `liveUrl="#"` with the real URL.

### Blog posts
In `lib/content.ts`, update these keys (both EN and ID):
- `post1.title`, `post1.excerpt`
- `post2.title`, `post2.excerpt`
- `post3.title`, `post3.excerpt`
- `post.meta` (date/read-time line shown on all cards)

In `components/Insights.tsx`, replace `href="#"` on the "Read more" links with real Medium/blog URLs.

### Project description
In `lib/content.ts`, update `proj1.desc` (EN + ID) with the real Online Tutoring Platform description.

---

## Git & Remote

- **Remote:** `https://github.com/lutfihp/codading-company.git`
- **Branch:** `main`
- `handoffs/` and `docs/superpowers/` are gitignored and stripped from history
- `.gitignore` also covers `.vscode/`, `Thumbs.db`, `desktop.ini`, `.superpowers/`

## Git History

```
75909b0  content: shift voice from solo developer to company (we/our/kami)
3917fbe  docs: add VPS deployment guide
6573cb4  chore: ignore handoffs, superpowers docs, and OS/editor files
555057c  feat: add favicon, PNG icon, and Apple touch icon
37c5762  docs: add CLAUDE.md for session continuity
e2ac4af  chore: add docs, design handoffs, and package lockfile
ab5f8bc  feat: add all 8 sections, compose page, verify static build
cbf654e  feat: add root layout, reveal CSS, and image constants
c62a410  feat: add useScrollReveal IntersectionObserver hook
6bb3ed1  feat: add LocaleContext with useLocale and useI18n hooks
5f8ce2c  feat: add bilingual content catalog with key-parity tests
99ea3fc  chore: scaffold Next.js 15 project with Tailwind and Vitest
```

---

## Key Decisions (don't revisit without reason)

- **No i18n library** — simple React context in `lib/LocaleContext.tsx`. Fast and zero deps.
- **Static export** — `output: 'export'` in `next.config.ts`. No server-side features.
- **`unoptimized: true`** — required for `next/image` with static export. Already set.
- **`globals: true` in Vitest** — required for `@testing-library/jest-dom`. Already set.
- **Tagline chosen: "Software, built one-on-one."** — "one-on-one" signals personal service, not headcount. Keep it.
- **No real WhatsApp number yet** — use `PLACEHOLDER` until founder supplies it.
- **Company voice throughout** — content.ts uses "we/our/kami". Do not revert to first-person singular.
- **Favicon via App Router convention** — `app/icon.svg`, `app/icon.png`, `app/apple-icon.png`. Next.js auto-injects `<link>` tags. No manual metadata changes needed.
- **Deployment: manual FileZilla upload** — build locally → upload `out/` to `/var/www/codading-company` via SFTP. See `deployment.md`.
