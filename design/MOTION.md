# Alongio Web — Soft Playful Motion

Motion on the Alongio landing page carries the exact same warm, tactile personality as the mobile app—helping visitors feel the craft of the product without slowing down reading, scrolling, or Core Web Vitals.

## 1. Personality & Hierarchy

Soft, romantic, warm, playful, and crisp. A subtle spring settle adds charm to meaningful interactions; avoid aggressive bouncing, parallax dizziness, heavy scroll-jacking, infinite distracting loops, or sluggish fades.

1. **Functional Feedback** — Immediate tactile press/hover on buttons, mode pills, module tabs, and FAQ accordions.
2. **Orientation** — Calm one-shot section reveals and smooth mode switches (`Personal ↔ Couple`, module showcase tabs).
3. **Storytelling Expression** — Selected real 60fps Alongio Lottie mascots (`auth-welcome-mascots.json`, `home-shared-space-mascots.json`, `sparks-reveal-celebration.json`, etc.) played cleanly on view with static final-pose fallbacks.

## 2. Web Motion Tokens

Synced directly with `motion.*` in [`design/system/tokens.json`](system/tokens.json):

| Token | CSS Variable | Value | Web Usage |
| --- | --- | ---: | --- |
| `motion.duration.press` | `--duration-press` | `90ms` | Button active/press feedback |
| `motion.duration.release` | `--duration-release` | `140ms` | Hover settle & return to rest |
| `motion.duration.state-change` | `--duration-state` | `180ms` | Mode toggle, tab pill slide, chip selection |
| `motion.duration.navigation` | `--duration-nav` | `220ms` | Anchor drawer / mobile menu toggle |
| `motion.duration.sheet-enter` | `--duration-modal-enter` | `240ms` | Overlay / dialog open |
| `motion.duration.sheet-exit` | `--duration-modal-exit` | `180ms` | Overlay / dialog close |
| `motion.duration.celebration` | `--duration-celebration` | `480ms` | Hero mascot entrance, one-shot section settle |
| `motion.easing.enter` | `--ease-enter` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Entrances, feedback, pill switches |
| `motion.easing.exit` | `--ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Dismissals & closing overlays |

## 3. Web Implementation Architecture

| Layer | Web Mechanism | Responsibility |
| --- | --- | --- |
| **Micro-interactions & Transitions** | `motion` (`motion/react` from `motion.dev`) + Tailwind CSS transitions | Tactile button press (`whileTap`), hover settle, mode switch pill (`layoutId`), FAQ accordion, modal/overlay enter & exit |
| **Section Reveals** | `motion` (`whileInView`, `viewport={{ once: true }}`) | Subtle upward translate (`12px–16px`) + fade into view as visitor scrolls |
| **Mascot Storytelling** | Curated lightweight Alongio Lottie JSONs in `src/assets/animations/` (viewport-gated, or static SVG/WebP fallback) | Real Alongio 60fps cartoon mascots triggered when scrolled into view (never blocking LCP) |

- **Global Reduced Motion:** Wrap the app root in `<MotionConfig reducedMotion="user">` alongside `@media (prefers-reduced-motion: reduce)` CSS rules.
- **Motion Presets:** Keep shared `motion.dev` durations, cubic-bezier curves (`[0.2, 0.8, 0.2, 1]`, `[0.4, 0, 1, 1]`), and mascot spring (`stiffness: 260, damping: 30, mass: 1`) in `src/styles/motion.ts` synced 1:1 with `alongio-v1`.

- **GPU-Only Properties:** Animate only `transform` and `opacity` (plus `background-color`/`border-color` on hover) so scrolling stays locked at 60fps on mid-range Android phones.
- **Zero Scroll-Jacking:** Never hijack native wheel/touch scrolling or hide content behind long delayed animations.

## 4. Mandatory Reduced Motion (`prefers-reduced-motion: reduce`)

Always respect `@media (prefers-reduced-motion: reduce)` and `window.matchMedia('(prefers-reduced-motion: reduce)')`:

- Disable transform/slide reveals and hover bounces; show sections immediately in their final crisp state.
- Pause/skip Lottie animations and render the final settled mascot frame or static illustration.
- Keep all interactive state changes (mode switcher, tabs, modals, FAQ) instant and completely operable.
