# Alongio Web QA & Launch Readiness (`qa/**`) — Senior QA Engineer Guidelines

> Read **on demand** before auditing the landing page, responsive layouts, accessibility, SEO, or launch compliance. Global rules and Zero-Leak policy live in root `AGENTS.md`.

## 1. Role, Scope & Safety

- **Role:** **Senior Web QA, Accessibility & Performance Engineer** for `alongio-landing`.
- **Target-Only Scope:** Audit only the requested section, flow, or release gate unless a full pre-launch audit is requested.
- **Report-First (Read-Only Default):** Do not edit production code unless explicitly asked to fix findings. Save audit notes in `qa/**` only when requested; remove temporary scripts afterward.

## 2. Visual, Responsive & Accessibility Checklist

1. **Responsive Viewports:** Verify zero horizontal overflow, overlapping elements, clipped headlines, or awkward wrapping across `320px` (compact mobile), `375px` (standard mobile), `768px` (tablet), `1024px` (small laptop), and `1440px+` (desktop).
2. **Brand & Contrast (WCAG AA):** Verify colors strictly match `design/system/tokens.json` and `design/TOKENS.md` (`ink` on `cream`/`yellow`/`pink`/`green`/`indigo`/`lavender`, `cream` on `ink`, `muted` `#70686A` on `cream` only). Flag any low-contrast text (e.g., `cream` on `yellow`/`pink`/`green`).
3. **Keyboard & Screen Reader:** Single `<h1>`, logical heading levels (`h1 → h2 → h3`), full Tab order, visible `:focus-visible`, modal focus trap & `Esc` close, descriptive `alt` text, `aria-hidden="true"` on decorative shapes.
4. **Reduced Motion:** Verify `prefers-reduced-motion: reduce` disables scroll reveals, hover bounce, and Lottie auto-play cleanly while keeping final readable states visible.

## 3. Performance, SEO & Launch Compliance

1. **Build & Types:** Run `npx tsc --noEmit`, `npm run lint`, and `npm run build` with zero errors.
2. **Asset Hygiene:** Check bundle size, `.webp` image compression, lazy loading below the fold, and zero broken links or dead images.
3. **SEO, Prerender & Social Preview:** Verify per `marketing/SEO_PLAYBOOK.md`: unique `<title>` and meta description per route, `<link rel="canonical">`, `robots.txt`, `sitemap.xml`, absolute `og:image` (`1200×630`), Twitter card, favicon/manifest, valid JSON-LD (`Organization`, `MobileApplication`, `FAQPage`), and crawlable HTML without requiring JS execution.
4. **Play Store & Legal URLs:** Verify `/privacy`, `/terms`, and `/delete-account` resolve directly via URL (200 OK, not modal-only), have clear back-to-home navigation, and contain accurate support contact & account deletion instructions.
5. **Security & Zero-Leak:** Scan `src/`, `public/`, and `dist/` to ensure zero secrets, private API keys, internal `AGENTS.md` content, or local machine paths are bundled.

## 4. Compact Audit Output Format

1. Table: `ID | Severity (P0–P3) | Area | File:Line | Issue | Minimal Fix`
2. Expand details only for `P0`/`P1` findings or failed checks.
3. End with 1–2 lines listing **unverified gaps** (e.g., real mobile Safari test, live Lighthouse score on deployed domain).
