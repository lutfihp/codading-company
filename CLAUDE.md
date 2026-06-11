# Codading Company Website — Session Continuity

## What this is

Company profile website for **Codading**, a small software house based in Indonesia. Static site built with Next.js 15 (App Router, `output: 'export'`) and Tailwind CSS v3.

**Status:** Fully built and pushed to GitHub (`main`). 10 tests passing. Static export works. Portfolio updated with 5 real projects. Insights section hidden (no articles yet). Remaining work: supply project images + WhatsApp number.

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
  Portfolio.tsx     5 project cards. [half][half] / [full-width hero] / [half][half] layout. Images use object-contain.
  Insights.tsx      3 blog cards. HIDDEN — not rendered in page.tsx or nav until articles are ready.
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

### WhatsApp number
Replace `PLACEHOLDER` in two places:
- `components/Contact.tsx` line ~69: `href="https://wa.me/PLACEHOLDER"`
- `components/Footer.tsx` line ~63: `href="https://wa.me/PLACEHOLDER"`

The number is NOT shown as visible text — only the link href needs updating. Clicking the button/link opens WhatsApp directly.

### Project images
In `lib/images.ts`, fill the empty strings with real hosted image URLs:
```ts
proj1: '', // Concept Cafe
proj2: '', // Noire Clinic
proj3: '', // Mutawazin (hero)
proj4: '', // Sekolah BPU
proj5: '', // Tresna Wedding
```
Images use `object-contain` — full image shown with cream background filling any unused space. No cropping. Landscape screenshots recommended.

### Insights (when articles are ready)
To restore the Insights section:
1. Add `import { Insights } from '@/components/Insights'` to `app/page.tsx`
2. Add `<Insights />` between `<Portfolio />` and `<Contact />`
3. Add `{ key: 'nav.blog', href: '#blog' }` back to `NAV_LINKS` in `Navbar.tsx` and `Footer.tsx`
4. Update `post1.*`, `post2.*`, `post3.*`, `post.meta` keys in `lib/content.ts` (EN + ID)
5. Replace `href="#"` on "Read more" links in `Insights.tsx` with real Medium/blog URLs

---

## Git & Remote

- **Remote:** `https://github.com/lutfihp/codading-company.git`
- **Branch:** `main`
- `handoffs/` and `docs/superpowers/` are gitignored and stripped from history
- `.gitignore` also covers `.vscode/`, `Thumbs.db`, `desktop.ini`, `.superpowers/`

## Git History

```
456333d  feat: hide whatsapp number from display, keep link functional
a9690f1  feat: hide insights section until articles are ready
5d6be91  feat: update portfolio with 5 real projects and live links
e6a4664  chore: add proj4 and proj5 image placeholder slots
3d0195b  content: replace portfolio placeholders with real project copy
17ffe71  docs: update CLAUDE.md with session progress and current state
75909b0  content: shift voice from solo developer to company (we/our/kami)
3917fbe  docs: add VPS deployment guide
6573cb4  chore: ignore handoffs, superpowers docs, and OS/editor files
555057c  feat: add favicon, PNG icon, and Apple touch icon
```

---

## Key Decisions (don't revisit without reason)

- **No i18n library** — simple React context in `lib/LocaleContext.tsx`. Fast and zero deps.
- **Static export** — `output: 'export'` in `next.config.ts`. No server-side features.
- **`unoptimized: true`** — required for `next/image` with static export. Already set.
- **`globals: true` in Vitest** — required for `@testing-library/jest-dom`. Already set.
- **Tagline chosen: "Software, built one-on-one."** — "one-on-one" signals personal service, not headcount. Keep it.
- **No real WhatsApp number yet** — use `PLACEHOLDER` until founder supplies it. Number is hidden from display; only the `href` needs updating.
- **Insights section hidden** — component and content keys preserved. Re-enable when articles exist (see Placeholders section).
- **Portfolio images use `object-contain`** — shows full image with cream background fill. No cropping. Chosen by founder over `object-cover`.
- **Portfolio: 5 cards, layout `[half][half] / [full] / [half][half]`** — proj3 (Mutawazin) is the full-width hero. All 5 have live URLs wired up.
- **All concept projects have live demo URLs** — `concept-*.codading.site` subdomains.
- **Company voice throughout** — content.ts uses "we/our/kami". Do not revert to first-person singular.
- **Favicon via App Router convention** — `app/icon.svg`, `app/icon.png`, `app/apple-icon.png`. Next.js auto-injects `<link>` tags. No manual metadata changes needed.
- **Deployment: manual FileZilla upload** — build locally → upload `out/` to `/var/www/codading-company` via SFTP. See `deployment.md`.
