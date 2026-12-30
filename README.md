# alongio. — Official Web Landing & Legal Hub

Public web home for **Alongio**, a personal & couple lifestyle companion mobile app (*Life is better in two.*).

## Site Structure

- **`/`** — Flagship landing page showcasing Personal & Couple Mode, **Tiny Planner**, **Heart Diary**, **Little Sparks**, **Alongio Plus**, and FAQ.
- **`/privacy`** — Public Privacy Policy.
- **`/terms`** — Terms of Service.
- **`/delete-account`** — Account & Data Deletion instructions.

## Tech Stack

- React 19 + TypeScript + Vite 8 + React Compiler
- Tailwind CSS v4 (`@theme` tokens in `src/index.css`)
- Motion (`motion.dev`) for playful tactile animations
- React Router for `/` and dedicated legal pages (`/privacy`, `/terms`, `/delete-account`)

## Development

```bash
npm run dev      # Start local dev server
npm run build    # Type-check and build production bundle
npm run preview  # Preview production build locally
npm run lint     # Run ESLint
```
