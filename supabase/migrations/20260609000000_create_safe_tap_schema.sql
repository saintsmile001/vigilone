-- ==========================================
-- PROSPECTS TABLE (Formerly Leads)
-- ==========================================

create table if not exists public.prospects (
    id uuid primary key default gen_random_uuid(),

    created_at timestamptz not null default now(),

    full_name text not null,

    phone text not null
        check (length(phone) >= 10),

    email text not null check (
        email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
    ),

    city text not null,

    occupation text not null,

    buyer_type text not null,

    package_interest text not null,

    purchase_intent text not null,

    primary_concern text not null,

    wants_demo boolean not null default false,

    willing_to_pay text not null,

    source text,

    prospect_status text not null default 'new',

    notes text
);

-- ==========================================
-- ANALYTICS EVENTS TABLE
-- ==========================================

create table if not exists public.analytics_events (
    id uuid primary key default gen_random_uuid(),

    created_at timestamptz not null default now(),

    session_id text not null,

    event_name text not null,

    page_url text,

    referrer text,

    user_agent text,

    metadata jsonb not null default '{}'::jsonb
);

-- ==========================================
-- CONVERSIONS TABLE
-- ==========================================

create table if not exists public.conversions (
    id uuid primary key default gen_random_uuid(),

    prospect_id uuid references public.prospects(id) on delete set null,

    amount numeric(12,2),

    package_name text,

    converted_at timestamptz not null default now()
);

-- ==========================================
-- INDEXES
-- ==========================================

create index if not exists idx_prospects_created_at
on public.prospects(created_at);

create index if not exists idx_prospects_city
on public.prospects(city);

create index if not exists idx_prospects_package_interest
on public.prospects(package_interest);

create index if not exists idx_prospects_status
on public.prospects(prospect_status);

create index if not exists idx_prospects_source
on public.prospects(source);

create index if not exists idx_analytics_event_name
on public.analytics_events(event_name);

create index if not exists idx_analytics_session
on public.analytics_events(session_id);

create index if not exists idx_analytics_created
on public.analytics_events(created_at);

-- ==========================================
-- ENABLE RLS
-- ==========================================

alter table public.prospects enable row level security;

alter table public.analytics_events enable row level security;

alter table public.conversions enable row level security;

-- ==========================================
-- PROSPECTS POLICIES
-- ==========================================

create policy "public_insert_prospects"
on public.prospects
for insert
with check (true);

create policy "no_public_read_prospects"
on public.prospects
for select
using (false);

-- ==========================================
-- ANALYTICS POLICIES
-- ==========================================

create policy "public_insert_analytics"
on public.analytics_events
for insert
with check (true);

create policy "no_public_read_analytics"
on public.analytics_events
for select
using (false);

-- ==========================================
-- CONVERSIONS POLICIES
-- ==========================================

create policy "no_public_access_conversions"
on public.conversions
for all
using (false)
with check (false);
