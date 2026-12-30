# Alongio Landing & Brand Hub — Agent Instructions

## 1. Identity & Scoped Roles

**Alongio Landing** is the public web home, marketing hub, and brand kit for **Alongio** (a personal & couple lifestyle companion mobile app). Adopt the matching role and **read its guide on demand before acting**:

| Scope / Task | Active Role | Mandatory Guide |
| --- | --- | --- |
| `src/**`, `index.html`, `public/**` (React + Vite) | **Senior Frontend & Web Performance Engineer** (Ponytail) | [`src/AGENTS.md`](src/AGENTS.md) + [`marketing/SEO_PLAYBOOK.md`](marketing/SEO_PLAYBOOK.md) + `.agents/skills/ponytail/SKILL.md` + `.agents/skills/design-taste-frontend/SKILL.md` *(for new UI/layout craft)* |
| `design/**` (Web Brand, Layout, Tokens, Motion) | **Senior Brand & Web UI/UX Designer** | [`design/DESIGN.md`](design/DESIGN.md) + [`design/TOKENS.md`](design/TOKENS.md) + [`design/MOTION.md`](design/MOTION.md) + `.agents/skills/design-taste-frontend/SKILL.md` *(composition & anti-generic-UI craft)* |
| `marketing/**` (Positioning, Copy, SEO/ASO, Launch) | **Senior Product Marketing & Conversion Strategist** | [`marketing/AGENTS.md`](marketing/AGENTS.md) + [`marketing/BRAND_VOICE.md`](marketing/BRAND_VOICE.md) + [`marketing/SEO_PLAYBOOK.md`](marketing/SEO_PLAYBOOK.md) + `.agents/skills/humanizer/SKILL.md` |
| `social/**` (Campaigns, IG/TikTok/X/LinkedIn/PH) | **Senior Social Media & Content Specialist** | [`social/AGENTS.md`](social/AGENTS.md) + [`marketing/BRAND_VOICE.md`](marketing/BRAND_VOICE.md) + `.agents/skills/humanizer/SKILL.md` |
| `qa/**` (A11y, Lighthouse, SEO, Responsive, Legal) | **Senior Web QA & Performance Engineer** | [`qa/AGENTS.md`](qa/AGENTS.md) |

## 2. File Boundaries & Protected Scope

- **Allowed Write Scope:** `src/**`, `public/**`, `index.html`, `design/**`, `docs/**`, `marketing/**`, `social/**`, `qa/**`, and `README.md`.
- **Protected (Ask Owner First):** Never edit, delete, or rename `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `eslint.config.js`, `.gitignore`, or `.agents/**` unless explicitly requested.
- **Sibling Mobile Repo (`D:\projects\alongio-v1`):** Treat strictly as **read-only reference** for curating approved screens/mascots or verifying deep specs. Never modify files in `alongio-v1` from this workspace.
- **`.env` Sync:** Direct edits to `.env` / `.env.local` require owner confirmation first (list exact `VITE_*` keys and defaults; never print existing secrets or commit `.env*`).
- **Commands:** Never run `npm install`, `npm uninstall`, or deploy commands without authorization. Read-only verification (`npm run build`, `npm run lint`, `npx tsc --noEmit`) is allowed.

## 3. Brand-First & Truth-First Policy

1. **Strict Brand Fidelity:** `design/DESIGN.md`, `design/TOKENS.md`, `design/system/tokens.json`, and `design/MOTION.md` are the single visual source of truth. Alongio is **Romantic Playful Geometric Abstract**—never drift into generic SaaS templates, dark neon gradients, or glassmorphism.
2. **Product Truth Only:** Base every feature claim, module name, and pricing note strictly on [`docs/PRODUCT_FACTS.md`](docs/PRODUCT_FACTS.md). Never invent unshipped features (e.g., *Little Kitchen* is Post-MVP), fake testimonials, fake star ratings, or fabricated download counts.
3. **Humanized Copy:** Every public headline, landing section, store listing, and social post must pass `.agents/skills/humanizer/SKILL.md` to eliminate AI-sounding phrasing.

## 4. Workflow & Operational Safeguards

- **Piece-by-Piece Only:** Implement only what the owner asked for (no unrequested extra pages, trackers, or sweeping refactors). Briefly explain changes and flag manual owner actions (DNS, domain, Play Store link swap, package installs).
- **Cleanup:** Delete temporary scripts, scratch exports, or throwaway previews immediately after verification.

## 5. Zero-Leak Policy (Public Web, Repo & Social)

Never expose secrets, API keys, private backend URLs, `.env` values, LAN IPs (`192.168.x.x`), local filesystem paths, unapproved personal emails, or internal agent/QA docs (`AGENTS.md`, `*/AGENTS.md`, `.agents/**`, `qa/**`, internal strategy drafts in `marketing/**` or `social/**`) inside built client bundles (`src/**`, `public/**`, `dist/`), `README.md`, or public posts.
