# AGENTS.md

## Cursor Cloud specific instructions

### Overview

Cursor 101 is a **pure frontend** React/TypeScript interactive tutorial app (no backend, no database, no external APIs). All state is stored in browser `localStorage`.

### Tech stack

- Vite 5, React 18, TypeScript 5, Tailwind CSS 3, React Router v6 (HashRouter)
- Package manager: **npm** (lockfile: `package-lock.json`)
- Node.js >= 18 required (20+ recommended)

### Key commands

| Task | Command |
|------|---------|
| Install deps | `npm install` |
| Dev server | `npm run dev` (serves at `http://localhost:5173`) |
| Type-check / lint | `npm run lint` |
| Production build | `npm run build` (outputs to `dist/`) |
| Preview build | `npm run preview` |

### Development notes

- The app code lives on the `cursor/cursor-101-tutorial-site-8aab` branch (not `main`, which only has a placeholder README).
- No automated test framework is configured; verification is done via `npm run lint` (TypeScript type-check) and manual testing.
- All course content lives in `src/data/curriculum.ts` — adding lessons only requires editing that file.
- The `base: "./"` in `vite.config.ts` ensures the app works when deployed to any subpath (GitHub Pages, etc.).
