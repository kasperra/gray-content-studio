-- Declining-discount sale (/end-of-year-sale) — the locked-rate ledger.
-- Applied automatically at container start by scripts/migrate.mjs.

-- Lock-ins also write into `leads` so they land on the same CRM board as every
-- other inquiry. `phone` was added by 0004 and re-stated by 0006; re-stated
-- again so 0007 can be applied on an install that skipped either.
alter table leads add column if not exists phone text;

-- What the studio has actually promised, kept intact and separate from `leads`
-- for the same reason offer_claims and campaign_inquiries are: the lead is a
-- card someone edits and drags around a pipeline, while this is the commitment
-- — a percentage, the day it was given, and the day it stops being honoured.
-- It has to be readable years later, unchanged, when someone turns up with a
-- code and asks whether it still stands.
create table if not exists sale_lockins (
  id uuid primary key default gen_random_uuid(),

  -- Which sale the rate came from, e.g. 'end-of-year-sale'. Plain text rather
  -- than a foreign key: sales are defined in code and edited in the config
  -- store, and a locked rate has to outlive the promotion that issued it.
  sale_slug text not null,

  -- The lead this lock-in created or updated. `set null` so deleting a lead
  -- from the pipeline never destroys the promise behind it.
  lead_id uuid references leads on delete set null,

  name text not null,
  email text not null,
  phone text,

  -- Stable option value: a bundle id ('brand-builder') or 'custom', not the
  -- visitor-facing label, so renaming a package doesn't rewrite history.
  service text,
  notes text,

  -- The commitment itself. Computed server-side from the studio's own clock at
  -- the moment of submission — never read from the page, which may have been
  -- sitting open since before midnight.
  locked_pct integer not null,
  -- The last day the rate is honoured. A date, not a timestamp: this is a
  -- promise a human keeps, and it is kept in whole days.
  honored_until date,

  -- Read off a screen and quoted back in an email, so it is unique and
  -- deliberately free of 0/O/1/I/L.
  code text not null unique,

  -- The calculator selections the visitor arrived with, if any, recomputed
  -- server-side from the canonical rate card with the locked percentage
  -- applied. Same jsonb shape as leads.estimate (see 0002_lead_estimate).
  estimate jsonb,

  -- Marked by hand when the discount is actually written into a proposal —
  -- there is no checkout in this app for a rate to be redeemed against.
  redeemed_at timestamptz,

  created_at timestamptz not null default now()
);

create index if not exists sale_lockins_sale_idx on sale_lockins (sale_slug, created_at desc);
create index if not exists sale_lockins_email_idx on sale_lockins (lower(email));

alter table sale_lockins enable row level security;

-- Admin-only, like leads, offer_claims and campaign_inquiries. The public page
-- reads and writes through the service-role client in server actions; the
-- browser never sees this table.
create policy "admin all sale_lockins" on sale_lockins
  for all using (auth_role() = 'admin');

-- diagnostic_config is the shared key/value store for public-site features.
-- The sale's window, percentages and copy are namespaced sale_*; every key is
-- optional, since modules/sale/sale.ts holds the defaults.
comment on table diagnostic_config is
  'Editable key/value config for public-site features. Key prefixes: '
  'cta_*/result_*/booking_* = Content Growth Diagnostic, offer_* = first-visit '
  'offer popup, campaign_* = seasonal campaign landing pages, sale_* = the '
  'declining-discount sale.';
