# Alongio — SEO, Routing & Attribution Playbook

> Read **on demand** before authoring page metadata, headings, FAQ copy, `index.html`, legal pages, or launch campaigns. Global rules and Zero-Leak policy live in root `AGENTS.md`.

## 1. Site Architecture (Home-Heavy + Dedicated Legal Pages)

- **Home Page (`/`):** Heavy, comprehensive flagship page holding all brand storytelling, Personal/Couple Mode preview, 3 core modules, Ecosystem Loop, Alongio Plus, FAQ, and primary CTA. Consolidates link equity and topical authority on one strong URL.
- **Dedicated Static Legal Pages (Required by Google Play Console & SEO):**
  - `/privacy` — **Privacy Policy** (publicly reachable URL, required by Google Play Console)
  - `/terms` — **Terms of Service**
  - `/delete-account` — **Account & Data Deletion** (standalone instructions URL required by Google Play Data Safety)
- **No Modal-Only Legal Docs:** Footer links must navigate directly to `/privacy`, `/terms`, and `/delete-account` so Google Play reviewers, users, and crawlers can open each document directly via URL.

## 2. Vite Rendering & Crawlability Strategy

- **Never ship empty `<div id="root"></div>` HTML for public routes.** Social crawlers (WhatsApp, X, Instagram DM, LinkedIn, Discord, Telegram) and many AI/search bots do not execute client-side JS reliably.
- **Preferred Approach (React Router + Build-Time Prerender / Static Route HTML):**
  - Use `react-router` for smooth navigation across `/`, `/privacy`, `/terms`, and `/delete-account`, paired with build-time prerendering (or per-route static HTML fallback + host rewrite rules) so every route returns `200 OK` with its own `<title>`, `<meta name="description">`, `<link rel="canonical">`, and Open Graph tags before JS executes.
  - *Note:* Updating `vite.config.ts` or installing packages requires owner confirmation first per root `AGENTS.md`.

## 3. Target Keyword Clusters & Natural Placement (English Only — Global)

The website is **English only (`<html lang="en">`)** for global organic reach (no multi-language switcher or `hreflang` overhead in v1). Use natural, human phrasing (must pass `.agents/skills/humanizer/SKILL.md`—never keyword-stuff).

| Cluster | Primary English Keywords | Primary Placement |
| --- | --- | --- |
| **Brand** | `alongio`, `alongio app`, `life is better in two` | `<title>`, Hero, Footer, `Organization` schema |
| **Core Category** | `couple planner app`, `personal and couple lifestyle app`, `couple companion app` | `<title>`, `<h1>`, Meta Description |
| **Tiny Planner** | `shared routine tracker for couples`, `couple to-do list app`, `shared habit tracker` | Tiny Planner `<h2>` & copy |
| **Heart Diary** | `shared diary for couples`, `private mood journal app`, `couple memory journal` | Heart Diary `<h2>` & copy |
| **Little Sparks** | `daily couple questions app`, `couple bucket list app`, `date idea generator` | Little Sparks `<h2>` & copy |
| **Long-Tail / FAQ** | `couple app with private diary`, `one subscription for two couple app`, `can I use a couple app solo` | FAQ `<h3>` & `FAQPage` JSON-LD |

## 4. Technical SEO & Social Share Checklist

1. **Per-Page Head Tags:**
   - `<title>`: `<= 60` chars, unique per page (e.g., `Alongio — Personal & Couple Planner, Diary & Daily Sparks`).
   - `<meta name="description">`: `130–155` chars, clear value prop + soft CTA.
   - `<link rel="canonical" href="https://<domain>/...">` on every page.
2. **Crawl & Discovery Files (`public/`):**
   - `public/robots.txt` allowing public indexing and pointing to `Sitemap: https://<domain>/sitemap.xml`.
   - `public/sitemap.xml` listing `/`, `/privacy`, `/terms`, and `/delete-account` with `<lastmod>`.
   - `public/manifest.webmanifest` + `favicon.svg` + `apple-touch-icon.png` (`180×180`).
3. **Open Graph & Twitter Cards:**
   - `og:type`, `og:site_name`, `og:title`, `og:description`, `og:url`, and **absolute URL** `og:image` (`1200×630`, designed strictly in Alongio's `cream`/`ink` geometric palette—never a relative path).
   - `twitter:card="summary_large_image"` with matching title, description, and image.
4. **Structured Data (JSON-LD on `/`):**
   - `Organization` (brand name, logo, official social links)
   - `MobileApplication` (name, category `LifestyleApplication`, operatingSystem `Android` / `iOS` when live, honest free + Alongio Plus offer notes—never fake `aggregateRating`)
   - `FAQPage` (questions & answers matching the visible FAQ section verbatim)
5. **Core Web Vitals Budget:**
   - `LCP < 2.5s`, `CLS < 0.1`, `INP < 200ms`. Preload hero fonts (`Space Grotesk`, `DM Sans`), serve `.webp` screenshots with explicit `width`/`height`, lazy-load below-the-fold media and Lottie animations.

## 5. Privacy-Friendly Analytics & UTM Convention

- **Tooling:** Prefer lightweight, cookie-less web analytics (Cloudflare Web Analytics, Plausible, or Umami) over heavy invasive ad pixels. Never add third-party trackers without owner approval.
- **UTM Format for All Social & Launch Links:**
  - `?utm_source=<platform>&utm_medium=<channel>&utm_campaign=<campaign>&utm_content=<variant>`
  - Examples: `utm_source=instagram&utm_medium=bio&utm_campaign=prelaunch`, `utm_source=tiktok&utm_medium=organic&utm_campaign=locked_reveal`, `utm_source=producthunt&utm_medium=launch&utm_campaign=mvp1`.
- **Key Funnel Events (When Analytics Is Enabled):** Primary CTA click (`Google Play` / waitlist), `Personal ↔ Couple` mode toggle, Plus section view, FAQ expand, and legal page visits.
