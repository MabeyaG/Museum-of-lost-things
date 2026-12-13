# Copilot instructions: The Museum of Lost Things

You are working on **The Museum of Lost Things**, a dark, editorial, museum-style React website about forgotten things. The full spec is in `PROJECT.md` at the repo root. Read it before starting any phase. If this file and `PROJECT.md` disagree, `PROJECT.md` wins.

## Stack
- Vite, React 18, TypeScript (strict), `react-router-dom` v6
- Plain CSS variables + CSS Modules. **No Tailwind, no UI kits, no icon libraries.**
- `framer-motion` (restrained), `fuse.js` for search, `@fontsource/*` for self-hosted fonts
- Backend: **Supabase** (Postgres + Storage) via `@supabase/supabase-js`, accessed only through the repository layer in `src/lib/repositories/`
- Bookmarks and "seen" history stay in `localStorage`

## Hard rules
1. Build only the phase I ask for. Do not scaffold later phases.
2. Never write placeholder copy (no "Lorem ipsum", "Sample", "Coming soon").
3. Never invent facts for artifacts marked `documented`. If unsure, use `veracity: "contested"` and add `// TODO: fact-check`.
4. Never hotlink images or fonts. Every image needs `alt`, explicit dimensions, and the `ArtifactPlate` fallback on error.
5. Components call repositories, never `supabase` directly. Only `src/lib/supabase.ts` creates the client.
6. **Never** put a `service_role` key, secret or password in frontend code. Only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` belong in `.env`. `.env` is git-ignored; `.env.example` is committed.
7. If Supabase env vars are missing, the app must still run using the local repository (localStorage) and show an honest "Demo mode" notice. It must never crash.
8. Do not call `.select()` after inserting a submission (anonymous users cannot read pending rows). Generate the id client-side with `crypto.randomUUID()`.
9. Never use emoji, rounded corners (`border-radius: 0` except focus rings), decorative gradients, or shadows for depth.
10. Respect `prefers-reduced-motion`.

## Every component must have
Typed props · keyboard support · visible focus ring · accessible name · responsive behaviour · loading, empty and error states where relevant. Content lives in `src/content/`, never inside JSX.

## Design tokens
Background `#0b0b0a`, text `#ece6d6`, secondary `#a8a398`, aged paper `#d9ccb0`, amber `#c98a2b` (use on under 5% of a screen), gold `#b8964a`, oxide `#8a3b2a`. Fonts: Fraunces (display serif), Inter Tight (UI/body), JetBrains Mono (catalogue labels).

## Voice
Calm, curatorial, slightly melancholic. Concrete detail, a final line that lingers. No hype, no exclamation marks, no "Discover the magic of…".

## Before finishing any task
Run `npm run typecheck && npm run lint && npm run build`. Then report: what was built, what was verified, and anything uncertain.
