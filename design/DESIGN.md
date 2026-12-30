# Alongio Web & Brand — Visual Design Guidelines

## 1. Brand Identity & Emotional Direction

**Romantic Playful Geometric Abstract** — soft Bauhaus influences, flat high-contrast color blocks, playful editorial composition, and warm character storytelling. The Alongio website must feel like stepping straight into the Alongio app—never like a generic startup SaaS template or corporate productivity landing page.

- **Tone:** Playful (not childish), romantic (not overly feminine), warm, cheerful, approachable, artistic, modern (not corporate), simple (not generic), gender-neutral.
- **Unmistakable Continuity:** A visitor who opens the landing page and later downloads the app on Google Play must immediately recognize the same designer, palette, typography, geometry, and mascots.
- **Design Craft & Taste Skill (`.agents/skills/design-taste-frontend/SKILL.md`):** Apply Taste Skill when composing new web layouts, FigCraft web boards, section pacing, visual hierarchy, or critiquing generic AI-looking UI (clear 3-second opening, distinct section rhythm, scale contrast, plain language, zero filler cards/badges, responsive browser verification). **Precedence rule:** Taste Skill guides composition, pacing, and restraint, while Alongio's brand palette (`tokens.json`), `Space Grotesk` + `DM Sans`, and official mascots remain the non-negotiable visual identity.

## 2. Visual Language, Mascots, Color & Typography

- **Geometric Primitives & Editorial Layering:** Circles, semicircles, rounded rectangles, arches, four-point sparkles, abstract flowers, overlapping shapes, small repetitive patterns, playful stickers, and Alongio's geometric mascots. Use solid flat fills and `2px` `ink` strokes (`#29272B`) where illustrations appear—geometry is part of the layout, never noisy background clutter that hurts legibility.
- **Brand Characters:** Simple geometric bodies, minimal facial features, expressive poses. Use the solo mascot when illustrating **Personal Mode** and the paired mascots when illustrating **Couple Mode** / *"Life is better in two."* Never replace Alongio's mascots with stock photos, realistic humans, generic 3D blobs, or AI-generated illustrations.
- **Color Direction:** Warm `cream` (`#F8F1E5`) is the primary page canvas, energized intentionally by solid blocks of `yellow` (`#F3D36B`), `pink` (`#E88C9F`), `green` (`#A1C5A1`), `indigo` (`#A6A3E3`), `lavender` (`#DDD5F3`), and `ink` (`#29272B`). Prefer flat color blocks and crisp borders over gradients or soft drop shadows. Follow exact verified contrast pairings in [`design/TOKENS.md`](TOKENS.md).
- **Typography:** Display font **Space Grotesk** (bold, tight `-0.02em` / `-0.55px` tracking for expressive headlines) paired with **DM Sans** (clean, friendly UI & editorial body copy). Reference [`design/TOKENS.md`](TOKENS.md).

## 3. Web Component Craft & Anti-Patterns

- **Alongio Web Primitives:**
  - **Primary CTA Buttons:** Solid `ink` (`#29272B`) fill with `cream` (`#F8F1E5`) bold label (or module accent fill with `ink` label on dark `ink` bands), rounded `pill` or `16px–20px` radius, crisp `2px` ink border or tactile press settle—never blurry neon glow buttons.
  - **Flat Editorial Cards:** Flat solid fills (`cream`, `lavender`, `yellow`, `pink`, `green`, `indigo`) with `1px` or `2px` `ink` borders (`shadow: none` by default), generous `20px–32px` internal padding, and rounded `20px–24px` corners.
  - **Phone Mockup Showcase:** Display real Alongio app screens inside clean, flat geometric device frames (`2px` `ink` stroke, rounded bezel, optional colored geometric backdrop card)—never slanted 3D glossy iPhone renders with fake reflections.
  - **Mode Switcher / Interactive Previews:** Where interactive previews exist (e.g., Personal Mode ↔ Couple Mode toggle or Module tabs), reuse the app's unmistakable yellow active pill (`#F3D36B`) and dark `ink` dock/pill contrast.
- **Anti-Patterns (Never Introduce):**
  - Generic SaaS hero layouts with purple/blue mesh gradients, floating glassmorphism cards, or dark-mode neon grids.
  - Fake social proof strips (*"Featured in..."*, fake 5-star reviews, fake user counters).
  - Wall-of-text feature tables or monotonous identical cards repeated down the page.
  - Heavy drop shadows, excessive micro-badges, stock lifestyle photography, or random floating hearts.

## 4. Module-Specific Visual Identities on Web

Each module showcase block keeps the global Alongio design system while expressing its own emotional color and rhythm:

- **Tiny Planner** — Accent: **Butter Yellow (`#F3D36B`)** · *Little plans, big days.*
  - Optimistic, organized, calm rhythm. Showcase structured task cards, routine check-ins, checkmarks, stars, and **Together Growth** progress.
- **Heart Diary** — Accent: **Romantic Pink (`#E88C9F`)** · *Dear little heart.*
  - Intimate, editorial scrapbook feel. Showcase personal vs shared diaries, expressive geometric mood stamps (`Soft`, `Bright`, `Tender`, `Heavy`, `Restless`), and framed photo memories.
- **Little Sparks** — Accent: **Matcha Green (`#A1C5A1`)** · *Little sparks, deeper bonds.*
  - Warm, curious, tactile card-deck & wish-jar energy. Showcase stacked **Daily Spark** cards, **Locked Reveal**, **Pick Together** wish jar, four-point sparkles, and **Spark Magic** chips.
- **Couple Space & Personal Mode** — Accents: **Soft Indigo (`#A6A3E3`) & Romantic Pink (`#E88C9F`)**.
  - Visually contrast solo privacy vs shared warmth using solo vs paired mascots and clear privacy-by-default storytelling.
- **Alongio Plus ("One Plan for Two")** — Accents: **Ink (`#29272B`) / Yellow (`#F3D36B`) / Cream (`#F8F1E5`)**.
  - Warm, transparent, indie-friendly pricing card—never aggressive dark-pattern upsell framing.

## 5. Responsive Web Layout Engineering (`320px → 1440px+`)

Design mobile-first and scale cleanly into editorial desktop grids without losing Alongio's compact warmth:

- **Container & Rhythm:** Centered max-width container (`1120px–1200px` for editorial content), horizontal gutters `20px` (mobile) → `32px` (tablet) → `48px` (desktop), and deliberate vertical section spacing (`64px–96px` mobile, `96px–128px` desktop).
- **Breakpoints:**
  - Compact Mobile: `320px – 479px` (single column, thumb-friendly `>= 48px` CTAs, zero horizontal overflow)
  - Standard Mobile / Phablet: `480px – 767px`
  - Tablet: `768px – 1023px` (2-column feature/card compositions)
  - Desktop: `1024px – 1440px+` (asymmetric editorial hero, alternating module storytelling bands, crisp breathing room)
- **Typography Scaling:** Use CSS `clamp()` for hero and section display sizes while keeping body copy strictly legible (`16px–18px` body, `60–72ch` max line length). Never let headlines break awkwardly or clip on `320px` screens.
- **Asset Hygiene:** Convert mobile PNG screenshots to crisp `.webp` (`2x` retina sized to actual display width), inline small SVGs, and keep Lottie JSONs lightweight and viewport-gated so initial load stays fast.

## 6. Marketing & Social Graphic Continuity

Any Open Graph banner (`1200×630`), Google Play feature graphic (`1024×500`), Product Hunt gallery slide, or official Alongio Instagram/TikTok graphic must follow this same visual system: `cream` or solid module-accent background, `Space Grotesk` headline, flat geometric accents, `2px` `ink` linework, real app screens, and authentic Alongio mascots.
