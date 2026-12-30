# Alongio Web Design Tokens

The canonical token source lives in [`design/system/tokens.json`](system/tokens.json) (synced 1:1 from the Alongio mobile design system). All web CSS/Tailwind design tokens live in `src/index.css` inside Tailwind CSS v4 `@theme` (so every token is usable directly as Tailwind utility classes like `bg-cream`, `text-ink`, `bg-yellow`, `font-display`, `font-body`), with matching JS constants in `src/styles/colors.ts` and `src/styles/motion.ts`.

## 1. Color Palette (`Alongio / Palette`)

| Token name | CSS Variable | HEX | Web Usage | Verified Contrast |
| --- | --- | --- | --- | --- |
| `cream` | `--color-cream` | `#F8F1E5` | Main page canvas, cards on ink, inverse labels | `13.18:1` with `ink` |
| `ink` | `--color-ink` | `#29272B` | Primary text, `2px` borders, primary buttons, footer/highlight bands | `13.18:1` with `cream` |
| `pink` | `--color-pink` | `#E88C9F` | Heart Diary accent, couple connection motifs | `6.12:1` with `ink` |
| `indigo` | `--color-indigo` | `#A6A3E3` | Shared space hero, profile & decorative contrast | `6.32:1` with `ink` |
| `yellow` | `--color-yellow` | `#F3D36B` | Tiny Planner accent, active pills, warm highlights | `10.10:1` with `ink` |
| `green` | `--color-green` | `#A1C5A1` | Little Sparks accent, Together Growth & success cues | `7.76:1` with `ink` |
| `lavender` | `--color-lavender` | `#DDD5F3` | Quiet cards, secondary surfaces, FAQ / info panels | `10.49:1` with `ink` |
| `muted` | `--color-muted` | `#70686A` | Supporting captions & secondary text on `cream` only | `4.82:1` with `cream` |

**Contrast Rule:** Always place `ink` text/icons on `cream`, `yellow`, `pink`, `green`, `indigo`, and `lavender` surfaces. Use `cream` text/icons on `ink` surfaces. Never place `cream` text on pastel accents.

### Approved Module Pairings & Local Artwork Fills

| Module | Accent | On Accent | Support |
| --- | --- | --- | --- |
| Tiny Planner | `yellow` | `ink` | `green` |
| Heart Diary | `pink` | `ink` | `lavender` |
| Little Sparks | `green` | `ink` | `yellow` |
| Couple Space | `pink` | `ink` | `indigo` |
| Profile & Settings | `indigo` | `ink` | `lavender` |
| Little Updates | `lavender` | `ink` | `cream` |

Illustration-only dark fills retained from Alongio character artwork: `#55462C`, `#52343B`, `#3E5241`, `#40353A`.

## 2. Typography

- **Display (`--font-display`):** `'Space Grotesk', system-ui, sans-serif` — Bold (`700`), tight tracking (`-0.025em` / `-0.55px`).
- **Body (`--font-body`):** `'DM Sans', system-ui, sans-serif` — Regular (`400`), Medium (`500`), Bold (`700`).

### Web Typography Scale (Synced with `tokens.json` & `@theme` in `src/index.css`)

| Web Role | CSS Variable | Size (`clamp` / value) | Weight | Line Height | Tracking |
| --- | --- | --- | :---: | :---: | :---: |
| Hero Display | `--text-hero` | `clamp(2.25rem, 5vw, 4rem)` (`36px → 64px`) | `700` | `1.08` | `-0.03em` |
| Section Display | `--text-display` | `clamp(1.875rem, 3.6vw, 2.75rem)` (`30px → 44px`) | `700` | `1.14` | `-0.025em` |
| Card Heading | `--text-heading` | `clamp(1.25rem, 2vw, 1.5rem)` (`20px → 24px`) | `700` | `1.22` | `-0.02em` |
| Subheading | `--text-subheading` | `1.125rem` (`18px`) | `700` | `1.28` | `-0.015em` |
| Body Large (Lead) | `--text-body-lg` | `clamp(1rem, 1.4vw, 1.125rem)` (`16px → 18px`) | `400` | `1.55` | `0` |
| Body Default | `--text-body` | `0.9375rem` – `1rem` (`15px – 16px`) | `400` | `1.55` | `0` |
| Caption / Meta | `--text-caption` | `0.8125rem` (`13px`) | `400` | `1.45` | `0` |
| Eyebrow / Label | `--text-label` | `0.75rem` (`12px`) | `700` | `1.2` | `0.06em` |
| Button Label | `--text-button` | `0.9375rem` (`15px`) | `700` | `1` | `0` |

## 3. Spacing, Radii, Borders & Elevation

- **Spacing Scale:** `4px`, `8px`, `12px`, `16px`, `20px`, `24px`, `32px`, `40px`, `48px`, `64px`, `96px`, `128px`.
- **Radii:** `--radius-sm: 8px`, `--radius-md: 12px`, `--radius-lg: 16px`, `--radius-xl: 20px`, `--radius-2xl: 24px`, `--radius-3xl: 32px` (web showcase bands), `--radius-pill: 999px`.
- **Borders:** `--border-default: 1px solid var(--color-ink)`, `--border-illustration: 2px solid var(--color-ink)`.
- **Elevation:** Flat-surface treatment (`shadow: none` by default). Use crisp `2px` ink borders, hard-offset flat Bauhaus accents (`4px 4px 0 var(--color-ink)` sparingly for tactile stickers/cards if approved), and color blocking instead of blurry drop shadows.
- **Touch / Click Targets:** Minimum `48px` height for primary CTAs and `>= 44×44px` hit area for icon buttons and nav controls.

## 4. Motion Tokens

Defined in [`design/MOTION.md`](MOTION.md) and [`design/system/tokens.json`](system/tokens.json) (`90ms`, `140ms`, `180ms`, `220ms`, `240ms`, `480ms`, `cubic-bezier(0.2, 0.8, 0.2, 1)`).
