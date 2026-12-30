# Alongio Landing & Legal Pages Brief

> Working blueprint for the v1 **home-heavy** landing site (`/`) plus dedicated static legal pages (`/privacy`, `/terms`, `/delete-account`) in `alongio-landing`. Cross-check `marketing/SEO_PLAYBOOK.md` and `docs/PRODUCT_FACTS.md`. Update status flags as Play Store verification moves to public launch.

## 1. Current Launch Status

- **Stage:** **Pre-Launch (Waiting for Google Play Profile & App Verification)**
- **Language:** **English only (`lang="en"`)** for global reach (matching the in-app UI; no language switcher in v1).
- **Site Strategy:** Concentrate all brand storytelling, product depth, interactive previews, Plus comparison, and SEO authority heavily on the **Home page (`/`)**, while serving **Privacy Policy** (`/privacy`), **Terms of Service** (`/terms`), and **Account Deletion** (`/delete-account`) on dedicated crawlable URLs required by Google Play Console.
- **Primary Goal:**
  1. Give Alongio an official, unmistakable brand home on the web (`alongio.`).
  2. Showcase the finished app thoroughly (3 core modules + Personal/Couple Mode + Ecosystem Loop + Alongio Plus + FAQ) for organic search, Play Store reviewers, early visitors, and social traffic.
  3. Host clean, directly linkable **Privacy Policy** (`/privacy`), **Terms of Service** (`/terms`), and **Account Deletion** (`/delete-account`) pages required by Google Play Console & Data Safety.
- **Launch Switch Readiness:** Store CTA URL, badge label (`Coming soon on Google Play` → `Get it on Google Play`), and status badge live in a single config object in `src/content/landingContent.ts` so going live takes one edit.

## 2. Home Page (`/`) Section Flow (Content-Heavy Flagship)

1. **Top Navigation (Sticky, Minimal)**
   - `alongio.` wordmark + anchor links (`Features`, `Two Modes`, `Plus`, `FAQ`) + compact primary CTA (`Coming Soon` / `Google Play`).
2. **Hero Section (Warm Cream Canvas + Geometric Framing)**
   - Pre-launch pill badge (*"Coming soon to Google Play"*)
   - Headline & concise value prop (*Personal & couple lifestyle companion—plans, memories, and daily sparks in one calm space.*)
   - Primary CTA (`Coming Soon on Google Play` / notify or anchor to preview) + Secondary anchor (`Explore the app`)
   - Hero visual: Real Alongio Home screen mockup + animated/static Alongio welcome mascots (`auth-welcome-mascots.json`).
3. **Personal & Couple Mode Interactive Preview (`Indigo` / `Pink` Accent Band)**
   - Clean 2-tab pill toggle (**Personal Mode** vs **Couple Mode**) showing how Alongio adapts immediately—with **Privacy by Default** explained clearly (personal diary & moods stay strictly yours unless you choose to share).
4. **3 Core Modules Showcase (Alternating Editorial Bands)**
   - **01 · Tiny Planner (`#F3D36B` Yellow):** Daily tasks, shared routines (`Either` or `Both partners`), and **Together Growth** where missed days never erase your couple level.
   - **02 · Heart Diary (`#E88C9F` Pink):** Private-by-default journal, 5 geometric mood stamps, photo memories, and explicit 1-tap sharing with your partner.
   - **03 · Little Sparks (`#A1C5A1` Green):** Daily Spark with **Locked Reveal** (answers stay sealed until both reply), **Spark List** wish jar with **Pick Together**, themed card decks for evening calls, and **Spark Magic** idea suggestions.
5. **The Ecosystem Loop (Compact Visual Strip)**
   - Shows how the 3 modules connect: *Dream in Little Sparks → 1-tap Plan in Tiny Planner → 1-tap Keep in Heart Diary*.
6. **Alongio Plus — "One Plan for Two" (`Ink` or `Lavender` Card)**
   - Transparent Free vs Plus comparison (no fake discounts, no dark patterns). Clearly highlights that **1 subscription unlocks both connected partners**.
   - **Regional Pricing Toggle (`Global (USD)` vs `Indonesia (IDR)`):** Clean 2-tab pill toggle (defaulting to Global USD in static HTML for global SEO, with optional client-side timezone/locale auto-select for Indonesian visitors—zero GeoIP API needed) showing `$2.99/mo · $19.99/yr` (Global) and `Rp 15.000/mo · Rp 89.000/yr` (Indonesia), plus a clear note that final billing follows the user's Google Play / App Store region.
7. **FAQ (Calm Accordion)**
   - Covers: *Can I use Alongio solo?*, *Does my partner see my private diary or mood?*, *When is Alongio launching on Google Play / iOS?*, *How does "One Plan for Two" work?*, *How do I delete my account and data?*
8. **Final CTA Band & Footer (`Ink` `#29272B` Surface with `Cream` Type)**
   - *"Life is better in two."* + paired mascots + Google Play Coming Soon button.
   - Direct links to dedicated legal pages (**Privacy Policy** `/privacy`, **Terms of Service** `/terms`, **Account Deletion** `/delete-account`) + official brand social links + support email.

## 2B. Dedicated Legal Pages (Lightweight Multi-Page Routes)

Each legal page shares Alongio's warm `cream`/`ink` typography and a simple *"← Back to Alongio"* header so visitors and Play Store reviewers can read it directly via URL:
- **`/privacy` (Privacy Policy):** Plain-English data handling, personal vs shared visibility, photo storage/deletion, third-party services, and contact info.
- **`/terms` (Terms of Service):** Usage terms, Alongio Plus subscription billing via Google Play / App Store, and age/conduct guidelines.
- **`/delete-account` (Account & Data Deletion):** Honest, step-by-step account & data deletion request path via web/support email and retention timeline (matching `alongio-v1`, where in-app self-delete is currently disabled; update once in-app deletion ships) to satisfy Google Play Data Safety.

## 3. Curated Assets Synced from `alongio-v1`

Already curated, optimized, and synced into `public/` and `src/assets/`:
- **Icons / Favicons (`public/` & `src/assets/images/`):** `favicon.svg` (`alongio-app-icon.svg`), `apple-touch-icon.png` (`180×180`), `alongio-icon-512.png`
- **Screens (`src/assets/images/*.webp`):**
  - `home-couple.webp`, `home-personal.webp`, `couple-space.webp`
  - `tiny-planner-overview.webp`
  - `heart-diary-shared.webp`, `heart-diary-personal.webp`
  - `little-sparks-couple.webp`, `little-sparks-reveal.webp`, `little-sparks-list.webp`
  - `alongio-plus-usd.webp`, `alongio-plus-idr.webp`
- **Lottie Mascots (`src/assets/animations/*.json`):**
  - `auth-welcome-mascots.json`, `home-shared-space-mascots.json`, `home-personal-space-mascot.json`, `sparks-reveal-celebration.json`, `plus-paywall-hero.json`
- **Fonts (`src/assets/fonts/`):** `SpaceGrotesk.ttf` + `DMSans.ttf` (with OFL license files)

## 4. Pre-Launch Decisions

*Locked decisions:*
- **Production Domain:** `https://alongio.id` (for `canonical`, `og:url`, `og:image`, `robots.txt`, `sitemap.xml`, and Google Play Console legal URLs).
- **Public Legal & Support Emails:** `privacy@alongio.id` (Privacy Policy & Account/Data Deletion) and `support@alongio.id` (Terms of Service & general support).
- **Architecture:** Home-heavy flagship landing (`/`) + About (`/about`) + dedicated static legal pages (`/privacy`, `/terms`, `/delete-account`).
- **Language:** English only (`lang="en"`) for global reach.
- **Pricing Display:** Regional pricing toggle on Alongio Plus — **Global (USD)** (`$2.99/mo · $19.99/yr`) vs **Indonesia (IDR)** (`Rp 15.000/mo · Rp 89.000/yr`), noting final billing follows Google Play / App Store region.

*Remaining owner decisions before public launch:*
1. **Waitlist / Notify CTA:** Pure static *"Coming Soon on Google Play"* badge (zero backend) or email waitlist form?
2. **Official Social Handles:** Final Instagram / LinkedIn / TikTok handles to replace `@yourhandle` on `/about` and Footer.
