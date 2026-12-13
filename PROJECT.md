# THE MUSEUM OF LOST THINGS
### Full project specification (v2: Supabase edition)

> **Files in this repo**
> - `.github/copilot-instructions.md`: short rules Copilot loads automatically on every request.
> - `PROJECT.md` (this file): the full spec. In Copilot Chat, attach it with `#file:PROJECT.md`.
>
> **Prompting pattern:** *"Using #file:PROJECT.md, build Phase N only. Follow .github/copilot-instructions.md."* One phase at a time.

---

## 0. NORTH STAR

Build a complete, portfolio-grade **digital museum** about things that have disappeared, been forgotten, abandoned or left behind. It should feel like walking into a quiet, expensive, slightly haunted gallery at night. Not a SaaS template, not a blog, not a card grid with rounded corners and a gradient.

**Identity:** *An archive that treats forgetting as a subject worth curating.*

**Non-negotiables**
1. Every interactive element works.
2. No broken images, ever. Every image has a graceful fallback.
3. Historical fact is always visibly distinguished from fiction and illustration.
4. Mobile gets the same design attention as desktop.
5. Be honest about where data lives. The UI states whether a submission is **sent for review** (Supabase mode) or **stored on this device only** (demo mode).
6. Visitor submissions are **never shown publicly until approved** by the museum owner.

---

## 1. ARCHITECTURE AT A GLANCE

```
                 ┌──────────────────────────────┐
  Static content │ src/content/artifacts.ts     │  18+ curated artifacts live in code
                 └──────────────────────────────┘  (fast, versioned, reviewable)

  Visitor data   ┌──────────────┐    ┌──────────────────────────┐
  (submissions)  │ React UI     │──▶│ SubmissionsRepository    │  interface
                 └──────────────┘    └──────┬──────────┬────────┘
                                            │          │
                                  supabaseRepo.ts   localRepo.ts
                                  (env vars set)    (env vars missing)

  Bookmarks, seen history, receipts of own submissions ──▶ localStorage (always)
```

- **Curated artifacts** stay in code. They are not user data.
- **Visitor submissions** go to Supabase (Postgres table + Storage bucket) when configured, otherwise to localStorage in demo mode.
- **No accounts or auth.** Visitors are anonymous. Bookmarks are per-device by design and the UI says so.
- **Moderation** is done by the owner in the Supabase dashboard by changing a row's `status` from `pending` to `approved`.

---

## 2. STACK

| Concern | Choice |
|---|---|
| Build | Vite + React 18 + TypeScript (strict) |
| Routing | `react-router-dom` v6 (`createBrowserRouter`) |
| Styling | Plain CSS tokens + CSS Modules. **No Tailwind, no UI kit.** |
| Motion | `framer-motion` (restrained) or pure CSS; respect `prefers-reduced-motion` |
| State | React Context + `useReducer` |
| Search | `fuse.js` |
| Backend | Supabase free tier: Postgres + Storage, via `@supabase/supabase-js` |
| Local persistence | `localStorage` behind a typed `storage` helper (try/catch, versioned keys) |
| Fonts | `@fontsource` (Fraunces, Inter Tight, JetBrains Mono), self-hosted |
| Icons | Hand-drawn inline SVGs only |
| Hosting (later) | Vercel or Netlify free tier; env vars set in the host dashboard |

Scripts: `dev`, `build`, `preview`, `lint`, `typecheck`. Zero warnings on build.

---

## 3. DESIGN SYSTEM

### 3.1 Palette (`src/styles/tokens.css`)

```css
:root {
  --ink-950: #0b0b0a;   /* page background */
  --ink-900: #121211;   /* raised surfaces */
  --ink-800: #1a1a18;   /* panels */
  --charcoal: #262623;  /* rules, borders */
  --ash: #6f6c64;       /* tertiary text */
  --stone: #a8a398;     /* secondary text */
  --ivory: #ece6d6;     /* primary text */
  --paper: #d9ccb0;     /* aged paper, plates, labels */
  --amber: #c98a2b;     /* accent, sparingly */
  --gold: #b8964a;      /* rules, catalogue numbers */
  --oxide: #8a3b2a;     /* rare: "illustrative" stamp, warnings */
}
```

Accent colour covers at most ~5% of any screen. WCAG AA contrast required; amber is for large text and decoration unless it passes.

### 3.2 Typography
- **Display serif:** Fraunces (optical size + soft axes) or Instrument Serif. Italic for emotional emphasis.
- **Sans:** Inter Tight or Hanken Grotesk for UI/body.
- **Mono (catalogue voice):** JetBrains Mono or IBM Plex Mono for accession numbers, dates, labels.
- Fluid scale with `clamp()`. Hero headline up to ~9–12vw on desktop. Body measure 60–72ch. Exhibit text in serif at 1.15–1.25rem, line-height ~1.65.

### 3.3 Visual language
- **Museum label aesthetic:** every artifact carries a catalogue plate (accession number `MLT-0001`, period, provenance, veracity stamp).
- **Subtle brutalism:** hard 1px rules, visible grid lines, oversized numerals, asymmetric layouts, text bleeding off edges. **`border-radius: 0`** except focus rings.
- **Images:** desaturated, warm-toned, grain overlay, soft vignette; hover shifts contrast/colour, never bounces.
- **Film grain** over the page at ~3–5% opacity, `pointer-events: none`, off under reduced motion.
- **Avoid:** purple/blue gradients, glassmorphism, pill buttons, emoji, floating blobs, three-card feature rows, centre-everything layouts.

### 3.4 Motion
Slow, deliberate, 300–700ms, ease-out. Page transitions: fade + 8–12px rise. Scroll reveals via `IntersectionObserver`. Hero: slow parallax or breathing light. Everything gated by `prefers-reduced-motion`.

---

## 4. INFORMATION ARCHITECTURE

```
/                        Homepage
/collection              Browse, search, filter, sort
/collection/:slug        Artifact page (reading progress)
/my-collection           Bookmarked artifacts
/leave-something-behind  Contribution form + community archive
/about                   Statement, method and honesty note
*                        Designed 404 ("This page has been lost.")
```

Artifact detail may open as an **overlay** from the collection grid (focus trap, `Esc` to close, focus restored) that deep-links to the full page.

---

## 5. PROJECT STRUCTURE

```
.github/
  copilot-instructions.md
src/
  app/            router.tsx, App.tsx, layouts
  components/
    layout/       Header, MobileNav, Footer, PageTransition, Grain, DemoModeBanner
    artifact/     ArtifactCard, ArtifactPlate, ArtifactGallery, VeracityStamp,
                  RelatedArtifacts, BookmarkButton, ArtifactNav
    collection/   SearchBar, FilterPanel, SortSelect, ResultsGrid, EmptyState
    home/         Hero, Statement, FeaturedArtifact, CollectionIndex,
                  RecentlyRecovered, AlmostForgot, ContributeInvite
    contribute/   SubmissionForm, Confirmation, CommunityArchive, MyReceipts
    ui/           Button, Field, Tag, Rule, ProgressBar, Skeleton, ErrorBoundary
  content/        artifacts.ts, categories.ts, almost-forgot.ts
  context/        BookmarksContext, SubmissionsContext
  hooks/          useLocalStorage, useReadingProgress, useInView, useFocusTrap,
                  useReducedMotion, useArtifactOfTheDay
  lib/
    supabase.ts                 the ONLY place the client is created (null if env missing)
    repositories/
      types.ts                  SubmissionsRepository interface
      supabaseRepo.ts
      localRepo.ts
      index.ts                  picks repo based on env
    storage.ts, search.ts, date.ts, image.ts, validation.ts
  styles/         tokens.css, global.css, typography.css, grain.css
  types/          artifact.ts, submission.ts
supabase/
  schema.sql                    tables, RLS policies, storage bucket (see §8)
public/
  artifacts/                    local images (webp: 400/800/1600w)
.env.example
```

Rule: **content never lives inside JSX.** Components receive typed props.

---

## 6. DATA MODEL

```ts
export type Category =
  | "forgotten-technology" | "lost-places" | "vanishing-traditions"
  | "personal-fragments"   | "unfinished-ambitions";

export type Veracity = "documented" | "contested" | "illustrative";

export interface Artifact {
  id: string;               // "MLT-0007"
  slug: string;
  name: string;
  category: Category;
  period: string;           // "c. 1840s–1984"
  yearStart?: number;
  yearEnd?: number;
  location?: string;
  coordinates?: { lat: number; lng: number };
  tagline: string;          // <= 90 chars
  description: string;      // 2–3 paragraphs
  significance: string;
  whyForgotten: string;
  veracity: Veracity;
  veracityNote: string;
  related: string[];
  image: { src: string; alt: string; credit: string; focal?: { x: number; y: number }; fallback: "plate" };
  recoveredOn: string;      // ISO date
  tags: string[];
}

export type SubmissionStatus = "pending" | "approved" | "rejected";

export interface Submission {
  id: string;               // uuid, generated client-side
  title: string;
  category: Category;
  description: string;
  whyItMatters: string;
  location?: string;
  imageUrl?: string;        // public URL (Supabase) or data URL (local mode)
  createdAt: string;
  status: SubmissionStatus;
}

export interface SubmissionsRepository {
  mode: "supabase" | "local";
  submit(input: NewSubmission, image?: File): Promise<SubmissionReceipt>; // no read-after-write
  listApproved(): Promise<Submission[]>;       // local mode: the visitor's own
  listMine(): Promise<SubmissionReceipt[]>;    // from localStorage receipts
}
```

---

## 7. CONTENT: THE COLLECTION (minimum 18 artifacts)

Each artifact has a **distinct voice and story**: a specific opening image or fact, a turn, and a lingering last line. No templates, no "This fascinating X…". Description 140–260 words plus significance and why-forgotten paragraphs.

**Honesty protocol.** Every entry has `veracity` and `veracityNote`. **Do not invent dates, quotes, statistics or named people for `documented` entries.** Uncertain → `contested` + a plain note + `// TODO: fact-check`, and list these in the phase report.

### Roster (adjust, keep the mix)

**Forgotten Technology**
1. Paris Pneumatic Post: compressed-air tubes carrying letters under Paris, 1860s–1984. *documented*
2. Minitel: France's pre-web terminal service, retired 2012. *documented*
3. Greek Fire: Byzantine incendiary weapon, composition lost. *contested*
4. Roman Concrete and its sea-water recipe: partly reconstructed by modern research. *documented / contested on detail*
5. The Last Telegram: Western Union ended telegram service in 2006. *documented*

**Lost Places**
6. Gedi Ruins, Kilifi coast, Kenya: Swahili town abandoned in the 17th century; reasons debated. *documented, reasons contested* (local resonance; treat with depth and care)
7. Hashima Island (Gunkanjima), Japan: abandoned 1974. *documented*
8. Kolmanskop, Namibia: diamond-rush town reclaimed by sand. *documented*
9. Pripyat, Ukraine: evacuated after Chernobyl, 1986. *documented*
10. Moynaq and the Aral Sea: a fishing port stranded from its sea. *documented*
11. Roanoke Colony: settlers vanished between 1587 and 1590; "CROATOAN". *documented event, fate contested*

**Vanishing Traditions**
12. The Lamplighter: hand-lit gas street lamps replaced by electric lighting. *documented (general), keep specifics modest*
13. Marie Smith Jones and the Eyak language: last native speaker died 2008. *documented*
14. Linear A: Minoan script, undeciphered. *documented, meaning unknown*

**Personal Fragments** *(all `illustrative`, stamped as fictional/composite)*
15. The Unsent Letter in a Coat Lining
16. A Mixtape Left in a Glovebox
17. The Kitchen Calendar, October Never Turned

**Unfinished Ambitions**
18. Wardenclyffe Tower: Tesla's wireless-power project, abandoned, demolished 1917. *documented*
19. Babbage's Difference Engine No. 2: designed 1847–49, first built 1991. *documented*
20. Buran: Soviet shuttle, one uncrewed flight 1988, orbiter destroyed in a 2002 hangar collapse. *documented*

Cross-link `related` meaningfully (Pripyat ↔ Hashima ↔ Kolmanskop; Minitel ↔ Telegram ↔ Pneumatic Post; Eyak ↔ Linear A ↔ Lamplighter).

**"Things We Almost Forgot":** 8 tiny lyrical entries in `almost-forgot.ts` (dial-up handshake, the phone book, the film-advance click, hand-cranked windows, the spoken-time phone line…). Flag factual claims.

### Images
1. **Local optimized files** in `/public/artifacts/` (webp, `srcset`). Public-domain/CC0/properly licensed sources (Wikimedia Commons, Library of Congress, NASA, Unsplash). Record licence in `image.credit`. **Never hotlink.**
2. **Fallback `ArtifactPlate`:** a generated typographic specimen card (big accession number, name, period, SVG pattern, grain). Shown on `onError`, while loading, and for illustrative entries with no image. **No broken image is possible.**
3. `loading="lazy"`, explicit `width`/`height`, `decoding="async"`, `fetchpriority="high"` only on the hero image.

Build with plates first. The site must look finished without photos.

---

## 8. SUPABASE SETUP (Phase 0, done by the owner, not Copilot)

1. Create a free project at supabase.com.
2. In **SQL Editor**, run `supabase/schema.sql` (below).
3. Copy **Project URL** and the **anon / publishable key** from *Project Settings → API* into `.env` (never the `service_role` key):
   ```
   VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR-ANON-OR-PUBLISHABLE-KEY
   ```
4. Commit `.env.example` (same keys, empty values). Confirm `.env` is in `.gitignore`.

### `supabase/schema.sql`

```sql
-- Submissions table
create type public.submission_status as enum ('pending', 'approved', 'rejected');

create table public.submissions (
  id             uuid primary key,
  title          text not null check (char_length(title) between 3 and 120),
  category       text not null check (category in (
                   'forgotten-technology','lost-places','vanishing-traditions',
                   'personal-fragments','unfinished-ambitions')),
  description    text not null check (char_length(description) between 20 and 2000),
  why_it_matters text not null check (char_length(why_it_matters) between 20 and 1000),
  location       text check (char_length(location) <= 120),
  image_path     text check (char_length(image_path) <= 300),
  status         public.submission_status not null default 'pending',
  created_at     timestamptz not null default now()
);

alter table public.submissions enable row level security;

-- Anyone may submit, but only as 'pending'.
create policy "anyone can submit pending"
  on public.submissions for insert
  to anon, authenticated
  with check (status = 'pending');

-- Anyone may read only approved rows.
create policy "public reads approved"
  on public.submissions for select
  to anon, authenticated
  using (status = 'approved');

-- No update/delete policies: only the owner (dashboard) can moderate.

-- Image bucket: public read, size and type limited.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('submission-images', 'submission-images', true, 2097152,
        array['image/webp','image/jpeg','image/png'])
on conflict (id) do nothing;

create policy "anyone can upload submission images"
  on storage.objects for insert
  to anon, authenticated
  with check (bucket_id = 'submission-images');
```

**Honest limits to state in the About page and README**
- Free-tier quotas apply (database and storage size, bandwidth). Check Supabase's current pricing page.
- Free projects can be paused after inactivity. Visit the dashboard to restore.
- The bucket is public-read, so uploaded images are reachable by URL even before approval. Paths use random UUIDs so they cannot be guessed, but this is not private storage.
- Anonymous inserts mean spam is possible. Mitigations in this build: DB constraints, a 2 MB image cap, client-side downscaling, a client cooldown between submissions, and manual approval. Stronger options later: Cloudflare Turnstile, or an Edge Function with rate limiting.
- Bookmarks are per device (no accounts).

### Moderation workflow
Supabase dashboard → *Table Editor → submissions* → set `status` to `approved` (or `rejected`). Approved rows appear in the Community Archive on next load.

---

## 9. FEATURES: ACCEPTANCE CRITERIA

### 9.1 Homepage
Order: Navigation → Hero → Introductory statement → Featured Artifact → Collection explorer → **Recently Recovered** → **Things We Almost Forgot** → Visitor contribution invitation → Atmospheric footer.
- Hero establishes identity in 2 seconds: oversized serif wordmark, catalogue metadata, one slow-moving visual element, and **Show Me Something Forgotten**.
- Featured artifact = **Artifact of the Day**, chosen from the date (`hash(YYYY-MM-DD) % n`), stable all day, no network.
- Footer: giant faded wordmark, quiet sitemap, honest data note, rotating "lost things" line.

### 9.2 Collection
- Category browse with live counts; fuzzy debounced search with highlights (title, tags, description, location).
- Filters: category (multi), era range, veracity, has-location. Sort: A–Z, oldest, newest, recently recovered, relevance.
- **State in the URL** (`?q=&cat=&sort=`); back/forward and sharing work.
- Result count in an `aria-live="polite"` region.
- **Empty state:** poetic, designed ("Nothing by that name has been recovered. Perhaps it is still lost."), with suggestions, clear-filters, and a link to *Leave Something Behind*.
- Skeleton loading and a designed `ErrorBoundary`.

### 9.3 Artifact page / overlay
Plate · large image with caption and credit · Description · Significance · Why It Disappeared · Veracity Note · Related Artifacts · prev/next (within current filtered list when arriving from collection) · bookmark · copy link.
**Reading progress:** thin amber bar fixed at top, `role="progressbar"` with aria values, plus estimated minutes remaining.

### 9.4 Bookmarks
Toggle anywhere; persisted in `localStorage`; `/my-collection` with remove, clear-all (confirm), graceful empty state; live count in header. UI notes bookmarks are saved on this device.

### 9.5 Show Me Something Forgotten
Random artifact, never the current one, prefers unseen (seen IDs in `localStorage`). Available in hero, header, footer.

### 9.6 Leave Something Behind
Fields: **Title\*, Category\*, Description\*, Why it matters\*, Location, Image.**
- Validation matches the database constraints exactly (shared in `lib/validation.ts`). Errors linked with `aria-describedby`; focus moves to the first invalid field.
- Image: type check (webp/jpeg/png), downscale to ≤1000px via `canvas`, re-encode to webp, final size ≤ 2 MB.
- 30-second client cooldown between submissions; submit button shows pending state; double-submit prevented.
- Id generated client-side (`crypto.randomUUID()`); **no `.select()` after insert**.
- **Supabase mode:** upload image first, then insert row with `image_path`; on failure show a clear, kind error and keep the form contents. Confirmation copy: *"Received. It will appear in the archive after review."*
- **Demo mode (no env vars):** save to `localStorage`, guard against quota errors. Confirmation copy: *"Stored on this device only. Nothing has been sent anywhere."* and a visible `DemoModeBanner`.
- Confirmation experience: "catalogue slip" with a generated reference, animated stamp, link back to the collection.
- **My Receipts:** the visitor's own submissions (from localStorage) with status text ("Awaiting review") and remove-from-this-device.
- **Community Archive:** approved submissions from `listApproved()`, with loading, empty and error states.

### 9.7 Navigation
Desktop: slim sticky bar, wordmark left, numbered links, search trigger, bookmark count. Mobile: full-screen menu, focus-trapped, `Esc` closes, ≥44px targets, scroll lock. Skip link; `aria-current="page"`. Global search overlay on `/` or `Ctrl/⌘+K`.

---

## 10. ACCESSIBILITY

Semantic landmarks, one `h1` per page, logical headings · full keyboard operability and a visible amber focus ring · dialogs with `role="dialog"`, `aria-modal`, labels, focus trap, focus restore · required `alt` on every image · `aria-live` for results, bookmarks and form outcomes · AA contrast, never colour alone (veracity stamps use text + pattern) · `prefers-reduced-motion` honoured · no hover-only information.

---

## 11. PERFORMANCE & QUALITY

Route-level code splitting (`React.lazy`) · webp with `srcset`/`sizes`, reserved aspect ratios · subset fonts with `font-display: swap`, preload the display face · Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95 · strict TypeScript, no `any`, no stray `console.log`.

---

## 12. RESPONSIVE BREAKPOINTS

| Name | Width | Notes |
|---|---|---|
| Mobile | < 640px | Single column, stacked plate, primary actions reachable by thumb |
| Tablet | 640–1024px | Two columns, filters in a drawer |
| Desktop | 1024–1440px | Asymmetric 12-col grid, sticky filter rail |
| Wide | > 1440px | Max width ~1600px |

Mobile is **designed**, not shrunk: its own hero composition, bottom-sheet filters, swipe between exhibits where sensible.

---

## 13. PHASED BUILD PLAN

**Phase 0 (owner):** Create the Supabase project, run `schema.sql`, fill `.env`. Skip for now to stay in demo mode.

**Phase 1: Foundation.** Vite + TS scaffold, dependencies, folders, tokens, fonts, global styles, grain, router, layout (Header, Footer, MobileNav, PageTransition), 404, ErrorBoundary, `.env.example`, `.gitignore`.

**Phase 2: Content & types.** Types, categories, full `artifacts.ts` (18+), `almost-forgot.ts`, `storage.ts`, `ArtifactPlate`, image helper.

**Phase 3: Core components.** ArtifactCard, VeracityStamp, BookmarkButton, Tag, Button, Field, Skeleton, ProgressBar; Bookmarks context.

**Phase 4: Collection.** Fuse search, filters, sort, URL state, grid, skeletons, empty/error states, live regions.

**Phase 5: Artifact experience.** Detail page, overlay with focus trap, reading progress, related, prev/next, share.

**Phase 6: Homepage.** All sections, Artifact of the Day, motion pass.

**Phase 7: Data layer + Leave Something Behind.** `supabase.ts`, repository interface, `localRepo`, `supabaseRepo`, env-based selection, DemoModeBanner, form, validation, image downscale, confirmation, My Receipts, Community Archive.

**Phase 8: Extras.** Random discovery, global search overlay, My Collection, About page (including the honest-limits note from §8).

**Phase 9: Polish & QA.** Run §14, Lighthouse, keyboard-only pass, mobile pass, reduced-motion pass, test **both** modes (with and without env vars), test the failure paths (offline, bad key, oversized image).

After each phase: `npm run typecheck && npm run lint && npm run build` must pass.

### Ready-to-paste Copilot prompts

```
Using #file:PROJECT.md and the rules in .github/copilot-instructions.md, build Phase 1 only. Show the commands to run, create every file listed for the phase, and finish with a short report of what was built, what you verified, and anything uncertain.
```
Replace `Phase 1` with the phase number. For Phase 7, add: *"Implement both repositories and verify the app runs with no .env present."*

---

## 14. SELF-AUDIT CHECKLIST

- [ ] Does it look like a professionally designed museum, not a template?
- [ ] Is the homepage identity memorable within two seconds?
- [ ] Is the visual hierarchy clear on every page?
- [ ] Are all 18+ artifacts interesting and distinct in voice?
- [ ] Is fact vs fiction labelled on every artifact?
- [ ] Do search, filters, sort, bookmarks, random discovery, overlay, prev/next and submissions all work?
- [ ] Do bookmarks and receipts survive a refresh?
- [ ] Does the app run with **no `.env`** (demo mode) and with valid Supabase env vars?
- [ ] Does a pending submission stay invisible to the public until approved?
- [ ] Is there any `service_role` key or secret in the code or git history?
- [ ] Are failed uploads, offline states and quota errors handled without crashing or losing the form?
- [ ] Does the empty state appear and look designed?
- [ ] Any broken image, lorem ipsum, TODO copy or unstyled section?
- [ ] Does mobile feel designed, with working menu and filters?
- [ ] Is the whole site usable with only a keyboard?
- [ ] Does reduced motion disable non-essential animation?
- [ ] Does `npm run build` pass cleanly?

If any answer is no, fix it before reporting completion.

---

## 15. VOICE & COPY

Calm, curatorial, slightly melancholic; precise, never twee or corporate.
- **Do:** concrete detail, restraint, a lingering final line. *"The tubes ran beneath the city for over a century. They fell silent in 1984."*
- **Don't:** hype, exclamation marks, "Discover the magic of…", "Dive into…", "Unlock…".
- Microcopy: search placeholder *"Search what has been lost…"* · empty bookmarks *"You haven't kept anything yet. Everything here is waiting."* · button *"Show Me Something Forgotten"* · 404 *"This page has been lost. It may be in the collection, someday."*

---

## 16. DEFINITION OF DONE

A visitor lands on the homepage and is moved by it, wanders the collection, searches and filters, reads a long exhibit with a progress bar, bookmarks it, jumps to something random, leaves something of their own behind, and sees it appear in the archive once it has been approved, on any screen size, with a keyboard or a finger. The owner can run the whole site on free tiers.

The result should look like something a talented digital design studio would proudly put in its portfolio.
