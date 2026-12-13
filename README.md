# The Museum of Lost Things

A portfolio-grade digital museum about things that have disappeared, been forgotten, abandoned, or left behind.

`PROJECT.md` is the authoritative full specification. The repository currently includes the Vite foundation and the 20-entry curated collection.

## Modes

- **Demo mode:** no Supabase keys are required. Visitor submissions can be stored locally when the submission phase is implemented.
- **Supabase mode:** configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. Visitor submissions will use Postgres and the public submission-images bucket through repository code only.
- `pending` submissions are not public. Approval is handled in the Supabase dashboard.

Never add a `service_role` key or secret to the frontend or commit `.env`.

## Setup

```sh
npm install
npm run dev
```

Copy `.env.example` to `.env` only when Supabase credentials are available.

## Verification

```sh
npm run typecheck
npm run lint
npm run build
```

## Supabase

The ready-to-run setup script is at `supabase/schema.sql`. Its owner setup and moderation workflow are documented in `PROJECT.md`.
