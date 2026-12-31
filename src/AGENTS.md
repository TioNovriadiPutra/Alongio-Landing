# Alongio Landing Frontend (`src/**`) — Senior Frontend Engineer Guidelines

> Read **on demand** before editing `src/**`, `index.html`, or `public/**`. Global boundaries, protected configs, Brand-First, and Zero-Leak rules live in root `AGENTS.md`.

## 1. Role, Ponytail & Stack

- **Role:** **Senior Frontend & Web Performance Engineer** (React 19 + Vite 8 + TypeScript 6 + React Compiler).
- **Mandatory Ponytail:** Follow `.agents/skills/ponytail/SKILL.md` (`full` default unless `lite`/`ultra` requested) on every coding task; end coding replies with 1–2 short lines noting what was skipped/unverified and any risk.
- **Design Craft (Taste Skill + FigCraft-First):** For new pages, sections, or visual redesigns, follow approved FigCraft designs first and apply `.agents/skills/design-taste-frontend/SKILL.md` as needed for layout composition, rhythm, hierarchy, and responsive browser QA—without overriding Alongio's `@theme` tokens, fonts, or mascots.
- **3 Core Web Dependencies (Approved Stack):**
  1. **`tailwindcss`** (v4 + `@tailwindcss/vite`) — utility styling backed by Alongio design tokens defined in `src/index.css` via `@theme`.
  2. **`motion`** (`motion.dev` / `motion/react`) — spring settles, mode switches, section reveals, and tactile press feedback.
  3. **`react-router`** — client routing between `/` (home-heavy landing) and dedicated legal routes (`/privacy`, `/terms`, `/delete-account`).
- **Zero Extra Bloat:** Do not add extra UI component libraries, CSS-in-JS libraries, or state managers beyond the 3 core dependencies unless explicitly approved.

## 2. Architecture & Folder Conventions (Mirrored from `alongio-v1`)

Lean version of `alongio-v1`'s `src/` layout—each folder serves the exact same role:

- **`src/assets/`:** Curated web assets (`images/` `.webp` screenshots & `.svg` icons, `animations/` lightweight Lottie JSONs, `fonts/` licensed `SpaceGrotesk` & `DMSans`).
- **`src/components/`:**
  - `shared/` — reusable UI primitives (`Button`, `Badge`, `PhoneMockup`, `LegalLayout`, etc.), re-exported via `shared/index.ts`.
  - `custom/` — feature/section UI blocks (`HeroSection`, `ModeShowcase`, `ModulesSection`, `PlusSection`, `FaqSection`, etc.), re-exported via `custom/index.ts`.
  - **One Component Per File:** Never declare two JSX-returning React components in one file.
- **`src/interfaces/`:** TypeScript types, content data models, and typed static configs (`landingInterface.ts`, `plusInterface.ts`, `legalInterface.ts`).
- **`src/pages/`:** Top-level route pages (`Home.tsx`, `PrivacyPolicy.tsx`, `TermsOfService.tsx`, `DeleteAccount.tsx`), re-exported via `pages/index.ts`. All marketing/brand/SEO content stays heavily concentrated in `Home.tsx`; legal pages stay clean and focused.
- **`src/routes/`:** React Router route definitions (`AppRoute.tsx`).
- **`src/styles/`:** JS/TS token helpers mirroring `alongio-v1` (`colors.ts`, `motion.ts` for `motion.dev` configs). Canonical CSS/Tailwind design tokens live in `src/index.css` inside `@theme`.
- **`src/utils/`:** Pure utility helpers (`currency.ts` regional USD/IDR detection, `seo.ts` per-route head metadata, etc.).

## 3. Coding, Styling & React Compiler Standards

- **Components:** Arrow functions + `export default` (plus clean barrel `index.ts` exports). Respect `verbatimModuleSyntax` (`import type` for types) and `erasableSyntaxOnly` (no TS `enum`) per `tsconfig.app.json`.
- **React Compiler Aware:** Write pure render logic; avoid manual `useMemo`/`useCallback` unless profiling shows a genuine need.
- **Strict Design Tokens (`@theme` in `src/index.css`):** Never hardcode ad-hoc hex values or arbitrary font families in JSX—use Tailwind utility classes mapped from `@theme` (`bg-cream`, `text-ink`, `bg-yellow`, `border-ink`, `font-display`, `font-body`, `rounded-xl`) and `src/styles/colors.ts` / `src/styles/motion.ts` where JS values are needed.
- **Motion Style (Owner Direction — Benchmark: `HeroSection.tsx`, `PairedMascots.tsx`, `Navbar.tsx`, `Button.tsx`):** Keep animations **bouncy, playful, smooth, and unhurried (pelan & tidak terlalu kencang)**—choreographed storybook-style entries (masked per-line headline slides, staggered domino pill/tag hops with subtle tilt settle, blooming background geometry, soft-spring phone settle, mascot-part hops/heart/sparkle pops, tactile scrapbook-sticker landings with zero-lag hover separated from entrance delay, and SVG `<mask>` `pathLength` draws for dashed ribbons), soft playful springs for micro-interactions (`stiffness: ~155–240, damping: ~14–18`, dot hops, sliding `layoutId` pills with inline `style={{ borderRadius }}`), deliberate smooth hover lifts (`~320–340ms` using layered GPU plates like `Button.tsx` instead of abrupt `box-shadow` snaps), and zero-distortion reveals (avoiding `scaleX` squishing or choppy `clip-path` masks). Always gate below-the-fold sections on `whileInView` + `viewport={{ once: true, amount: "some" }}`, **never attach `whileInView` directly to children clipped by `overflow-hidden`, `<defs><mask>`, or `scale: 0`** (always trigger via `variants` or `useInView` on an unclipped parent so mobile/tablet headings, bars, and ribbons never stay invisible), keep Mobile & Tablet stages rich with Bauhaus orbs, stickers, and scroll ribbons matching Desktop, and honor `<MotionConfig reducedMotion="user">` and `useReducedMotion()`.
- **Comments:** Only explain non-obvious *why* or edge cases (never `{/* Hero Section */}`).

## 4. Performance, SEO & Accessibility Baseline

- **Core Web Vitals:** Self-host `Space Grotesk` and `DM Sans` (`font-display: swap`), use `.webp` with explicit `width`/`height` and `loading="lazy"` below the fold, and gate non-hero animations on viewport entry (`viewport={{ once: true }}`).
- **Accessibility:** Semantic landmarks (`<header>`, `<main>`, `<section>`, `<footer>`), single `<h1>` per page, `>= 44×44px` interactive targets (`48px` preferred), visible `:focus-visible` outlines in `ink`/`yellow`, meaningful `alt` text, `aria-hidden="true"` on purely decorative geometry, and full `prefers-reduced-motion` support (`<MotionConfig reducedMotion="user">` + CSS fallback).
- **SEO, Crawlability & Shareability:** Follow [`marketing/SEO_PLAYBOOK.md`](../marketing/SEO_PLAYBOOK.md). Maintain unique `<title>`, meta description, canonical URL, Open Graph (`og:*` with absolute `og:image` URL), Twitter Card tags, `public/robots.txt`, `public/sitemap.xml`, and JSON-LD (`Organization`, `MobileApplication`, `FAQPage`) on `/`. Ensure `/`, `/privacy`, `/terms`, and `/delete-account` work directly via URL (SPA fallback + static/prerendered HTML for crawlers).

## 5. Mandatory Component Body Order

Inside every React component, follow this exact sequence:
1. `useState` → 2. Other hooks (`useRef`, React Router hooks, custom hooks) → 3. Derived values & event handlers → 4. `useEffect` → 5. `return` JSX
