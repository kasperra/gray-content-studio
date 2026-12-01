# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Gray Content Studio — a video production company's website **and** agency operating system in one Next.js app. The public marketing site generates leads; a passcode-free, auth-gated `/admin` runs the studio (CRM, proposals, projects, invoices, assets, social, analytics); and `/portal` gives each client an isolated view of their projects, deliverables, files, and numbers. Built in phases; all six roadmap phases plus a pricing→intake integration are shipped. It runs on a Hostinger VPS (Coolify): one Docker container, a Postgres database and an S3-compatible file store (SeaweedFS), with no outside hosting services.

## Commands

```bash
npm run dev      # dev server on :3000 (used by .claude/launch.json preview)
npm run build    # production build — RUN THIS before committing; it type-checks all routes
npm test         # run every *.test.ts check under src/ (see below)
npm run lint     # eslint (flat config, eslint-config-next)
```

There is **no test framework** — no vitest, no jest. The checks are standalone `*.test.ts` modules that throw via `node:assert/strict`. `scripts/test.mjs` discovers every one under `src/` and runs each in its own `tsx` process:

```bash
npm test               # all checks
npm test -- pricing    # only paths matching "pricing"
```

Discovery is by design — drop a new `*.test.ts` anywhere under `src/` and it runs with no wiring. (A hardcoded list is how these checks went unnoticed for so long.)

**Nothing runs them in CI**, so they only catch regressions when invoked. Run them after touching the rate card, the bundle presets, or SOW phase logic — `bundles.test.ts` guards a bug that shipped once already (a preset loading far above the "from" price the pricing card advertises).

`src/lib/db/query.test.ts` checks the query builder and Row Level Security against a real Postgres; it skips unless `TEST_DATABASE_URL` points at a **scratch** database (migrate it first with `DATABASE_URL=… node scripts/migrate.mjs`).

Otherwise verification is done by building (`npm run build` catches all type errors) and by driving the running app in a browser against a local Postgres (and any S3-compatible store for files): seed rows with SQL, exercise the UI, assert against the DB.

## Stack & non-obvious conventions

- **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4.** No `tailwind.config.js` — the entire design system lives in `@theme { … }` inside `src/app/globals.css` (colors like `--color-bg`, `--color-accent`, fonts, and keyframe animations). Use semantic Tailwind classes (`bg-bg`, `text-accent`, `border-rule`) rather than hex values.
- **Middleware is `src/proxy.ts`, not `middleware.ts`.** Next 16 renamed the convention; the file exports `default async function proxy` and its `config.matcher` gates `/admin`, `/portal`, `/review`, and `/login`. Add any new authed route prefix to **both** `PROTECTED_PREFIXES` and `config.matcher`.
- **Fonts:** Archivo (display, `--font-archivo`) + Hanken Grotesk (body, `--font-hanken`), both via `next/font/google` in `src/app/layout.tsx`. Archivo is the stand-in for the brand's "Horizon" display face — bold, wide, tight tracking.
- **Design language:** cinematic dark editorial — near-black `#0b0b0c`, off-white ink `#f5f2ec`, a single warm accent **Tuscan Sun `#fac748`**, with **Rich Mahogany `#301509`** for depth (used as a radial ground glow). Archivo headlines at negative tracking. Preserve this when adding UI. `globals.css` is the source of truth for tokens — read it rather than trusting this summary.

## Architecture

### Route groups (`src/app`)
- `(public)/` — marketing site: home (`page.tsx`), `/work` + `/work/[slug]` case studies, `/industries/[slug]`, `/pricing`, `/process`, `/blog` + `/blog/[slug]`, `/faq`, plus one thin route per seasonal campaign (`/fall-mini-sessions`) and the declining-discount sale (`/end-of-year-sale`). Mostly static/SSG with JSON-LD structured data. Shares a Nav+Footer layout.
- `(admin)/admin/` — studio OS, admin-role only. Its `layout.tsx` calls `requireAdmin()` and renders the tab bar. Subroutes: dashboard (leads + computed follow-ups), `crm`, `clients` + `clients/[id]`, `proposals` + `proposals/new`, `invoices`, `assets`, `social`, `templates`, `analytics`, `campaigns`, `sale`, `projects/[id]`.
- `(portal)/portal/` — client-facing dashboard, any authed user. Projects, `projects/[id]`, `assets`, `social`. Read-mostly mirror of the admin data the client owns.
- `/review/[deliverableId]` — shared video review room used by **both** roles (HTML5 player, timestamped comments, versions, approve/request-changes).
- `/p/[id]` — public, unguessable proposal page a prospect opens without logging in (print-to-PDF). Fetched by `public_id` via `adminDb()` because proposals aren't publicly readable under RLS.
- `/login` — email/password auth; redirects admins to `/admin`, clients to `/portal`.

### Business logic: `src/modules/<domain>/`
Each domain (`leads`, `proposals`, `clients`, `projects`, `crm`, `assets`, `social`, `pricing`, `review`, `campaigns`, `sale`) owns its server actions and pure logic, imported by the route components. Key patterns:
- **Server Actions** (`"use server"`) are the primary write path — not API routes. A `"use server"` file may export **only async functions**; put shared sync helpers/types in a sibling non-action file (e.g. `pricing/data.ts`, `pricing/compute.ts`, `assets/kinds.ts`, `social/platforms.ts`).
- **`src/modules/campaigns/`** drives the seasonal landing pages. One layout (`CampaignPage.tsx`) renders any campaign; every string, price, inclusion, gallery slot and form option comes from a `Campaign` object in `campaigns.ts`, and the palette from a theme in `campaign.ts`. A route file is three lines (`campaignRoute(slug)`) — the "Adding a season" note at the top of `campaigns.ts` is the procedure. The studio edits the offer, price, copy, CTA and both emails from **Admin → Campaigns** without a deploy; those overrides live in the shared `diagnostic_config` store under `campaign_<slug>_*`, with the code values as fallbacks, so a blank or malformed row can never publish an empty page.
- **`src/modules/sale/`** is the declining-discount sale at `/end-of-year-sale`: the discount starts high and drops a fixed step at local midnight every day until the sale's last day. `sale.ts` is **pure and import-free** — the schedule, the timezone-correct day boundaries and the settings parser all live there, because `Nav` imports it on every public page and must not pull the rate card in with it (packages live in the sibling `services.ts`). `saleState()` is the single source of the percentage: the server renders from it, `useSaleClock` re-runs it every 250ms so the page rolls over at midnight without a reload, and `actions.ts` calls it again at submit, so a locked rate is always the studio's clock rather than a page that has been open since before midnight. Visitors "lock in" the day's rate — a quote request that records the percentage and an honour date in `sale_lockins` and puts a lead on the CRM board; **no email is sent**. Window, percentages, honour period and every string are editable from Admin → Sale, so the next promotion is a settings change. `sale.test.ts` pins the ladder and the DST-correct midnights — run it after touching any of this.

- **`src/modules/pricing/`** is the canonical rate card (86 services, ported from `Pricing strategy.xlsx`). `computeEstimate()` in `compute.ts` is a **pure, server-trusted** totals function — always recompute estimates/proposals server-side rather than trusting client-sent numbers. `EstimateBuilder.tsx` is the shared calculator UI used by both the public `/pricing` page and the admin proposal builder.

### Database, logins and files (`src/lib/`)
- `lib/db/index.ts` exposes `userDb()` (queries run as the logged-in user, so **RLS applies**), `adminDb()` (the owner connection, **bypasses RLS** — server-only; used for lead inserts, public proposal reads, cross-client name lookups, and privileged writes clients can't do themselves), `dbAs(userId)` and `dbConfigured()` (env guard — the app degrades to a "portal not connected" state when `DATABASE_URL` is absent).
- `lib/db/query.ts` is a small chainable query builder (`db.from("projects").select("id, clients(company)").eq(...).order(...)`) compiled to plain SQL. It supports only what the app uses: select with embedded relations resolved from real foreign keys, insert/update/upsert/delete, `eq/neq/lt/lte/gt/gte/in/is/not/ilike/or/match`, `order`, `limit`, `single/maybeSingle`, `count`. It never throws; every call resolves to `{ data, error, count }`.
- How RLS works: `userDb()` wraps each query in a transaction that does `set role authenticated` and sets `app.user_id`; `auth.uid()` (db/migrations/0000) reads it, so the policies in 0001+ apply as written.
- `lib/auth/` — the app's own email/password login. `session.ts`: bcrypt password hashes in `auth.users`, httpOnly `gcs_session` cookie whose sha256 is the `auth.sessions` row, 30-day sliding expiry. `index.ts`: `getSession()` / `requireUser()` / `requireAdmin()` — call one at the top of every protected server component. `users.ts`: `createUser()` / `deleteUser()`. Actions (sign in/out, reset email, set password) are in `modules/auth/actions.ts`; reset links land on `/auth/confirm?token=…`. `proxy.ts` only checks the cookie exists; the real check is `requireUser()`.
- `lib/files/server.ts` — private file store (S3 API, server-side only). Uploads go to `POST /api/files/upload` (admin only) and stream through; downloads use short-lived HMAC-signed links to `/api/files/<bucket>/<path>` handed out by `getDownloadUrls()` (`modules/files/actions.ts`) after an access check. `lib/storage.ts` has the browser helpers. **All uploads go under a `<client_id>/…` path prefix** — client read access keys off that first segment; never break that convention or clients lose access to their own files.

### Data model & security
- One migration dir: `db/migrations/`. `0000_bootstrap.sql` sets up roles, the `auth` schema (users, sessions, reset tokens) and `auth.uid()`. `0001_init.sql` creates the full schema (17 tables across identity/CRM/sales/production/review/assets/social/analytics), all RLS policies, and triggers (auto-create `profiles` on signup, `updated_at` touch). Later numbered files are incremental. **Migrations run automatically at container start** (`scripts/migrate.mjs`, tracked in `public._migrations`); add a new numbered file, never edit an applied one.
- **RLS is the security boundary.** The universal pattern: admins (`profiles.role = 'admin'`) see everything; clients see only rows where `client_id` matches their profile, enforced by the `auth_role()` / `auth_client_id()` SQL helper functions. When adding a table, add matching policies or clients will be locked out (or worse, over-exposed).
- **Roles:** `profiles.role` is `admin` or `client`, with `client_id` linking a client login to its `clients` row. New client logins are provisioned admin-side via `createUser()` in `lib/auth/users.ts` (returns a one-time temp password to share).

## Data flow worth knowing

- **Lead capture is dual-channel.** The public contact form's server action (`modules/leads/actions.ts`) writes a `leads` row (CRM) **and** POSTs to a hardcoded Formspree endpoint (email notification) — either succeeding counts as success, so the form never silently drops an inquiry.
- **Pricing → intake → proposal is one connected pipeline.** The `/pricing` calculator stashes a draft estimate in `sessionStorage` (`modules/pricing/estimate-link.ts`), the contact form attaches it (recomputed server-side into `leads.estimate` jsonb), the CRM board shows an `est. $X` chip, and "Proposal from estimate →" preloads the proposal builder with the visitor's exact selections. Touching any link in this chain means checking the others.

## Deploying

Push to `main` → Coolify on the VPS builds the `Dockerfile` and restarts the container (migrations run first). That trigger is a GitHub push webhook pointing at Coolify's `/webhooks/source/github/events/manual`; **it is the only thing that starts a deploy.** Until 2026-11-19 the repo had no webhook at all, so a push did nothing and every deploy was a manual click — a commit sat on `main` for an hour looking deployed. If a push doesn't go live, check the repo's webhook deliveries first (`gh api repos/kasperra/gray-content-studio/hooks`), then Coolify's deployment list: a row with `is_webhook = false` means someone deployed by hand and the hook is broken again.

Runtime env vars live in Coolify (`.env.example` documents them): `DATABASE_URL`, `AUTH_SECRET`, `S3_*`, `NEXT_PUBLIC_SITE_URL` (build-time too), and the optional mail ones. Backups: Coolify's nightly Postgres backup plus a nightly off-server copy of the database and files.

`scripts/import-from-supabase.sh` and `scripts/copy-files-from-supabase.mjs` were the one-time move off the old hosted backend (database + logins, then files); kept for reference.

## Explicitly out of scope (flagged, not built)

Per the project's cost guardrails (free tiers only, no paid APIs/AI/realtime): e-signatures, Stripe/payments, social-publishing APIs, and video transcoding are intentionally **not** implemented. The schema and module boundaries accommodate them, but do not add them without the user's explicit approval. Follow-up "reminders" and analytics are computed/in-app only — there is no email side effect.

**Approved and built, in order:** the Content Growth Diagnostic sends a result email via Resend (`src/modules/diagnostic/email.ts`, free tier, plain `fetch` — no SDK dependency); the first-visit offer popup sends the coupon (`src/modules/offer/email.ts`); and the seasonal campaign pages send two — a confirmation to the customer and a copy of the request to the studio (`src/modules/campaigns/email.ts`, explicitly requested with the Fall Mini Sessions page). All share the one transport in `src/lib/mail.ts`. All are strictly opt-in on env (`RESEND_API_KEY` + `MAIL_FROM_EMAIL`/`DIAGNOSTIC_FROM_EMAIL`); with those unset every feature still captures its lead and simply doesn't send. Sending is always best-effort and wrapped so a delivery failure can never fail a lead capture. Do not add further outbound email without asking.
