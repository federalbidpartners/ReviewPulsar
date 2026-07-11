create extension if not exists pgcrypto;

create table if not exists public.accounts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.account_members (
  account_id uuid not null references public.accounts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('owner', 'manager', 'staff', 'agency')),
  created_at timestamptz not null default now(),
  primary key (account_id, user_id)
);

create table if not exists public.locations (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references public.accounts(id) on delete cascade,
  name text not null,
  city text,
  google_review_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references public.accounts(id) on delete cascade,
  location_id uuid references public.locations(id) on delete set null,
  name text not null,
  email text,
  phone text,
  consent_source text,
  consented_at timestamptz,
  opted_out_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.review_requests (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references public.accounts(id) on delete cascade,
  customer_id uuid not null references public.customers(id) on delete cascade,
  channel text not null check (channel in ('sms', 'email')),
  body text not null,
  status text not null default 'queued' check (status in ('queued', 'sent', 'failed', 'opted_out')),
  sent_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references public.accounts(id) on delete cascade,
  location_id uuid references public.locations(id) on delete set null,
  customer_id uuid references public.customers(id) on delete set null,
  source text not null default 'google',
  rating int check (rating between 1 and 5),
  body text,
  sentiment text check (sentiment in ('positive', 'neutral', 'negative')),
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.ai_reply_drafts (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references public.accounts(id) on delete cascade,
  review_id uuid not null references public.reviews(id) on delete cascade,
  draft_body text not null,
  status text not null default 'draft' check (status in ('draft', 'approved', 'rejected')),
  approved_by uuid references auth.users(id) on delete set null,
  approved_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.rescue_tasks (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references public.accounts(id) on delete cascade,
  review_id uuid references public.reviews(id) on delete cascade,
  customer_id uuid references public.customers(id) on delete set null,
  status text not null default 'open' check (status in ('open', 'contacted', 'resolved', 'closed')),
  owner_note text,
  due_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.audit_events (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references public.accounts(id) on delete cascade,
  actor_user_id uuid references auth.users(id) on delete set null,
  event_type text not null,
  event_payload jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create or replace function public.is_account_member(target_account_id uuid)
returns boolean
language sql
stable
security invoker
as $$
  select exists (
    select 1
    from public.account_members members
    where members.account_id = target_account_id
      and members.user_id = (select auth.uid())
  );
$$;

alter table public.accounts enable row level security;
alter table public.account_members enable row level security;
alter table public.locations enable row level security;
alter table public.customers enable row level security;
alter table public.review_requests enable row level security;
alter table public.reviews enable row level security;
alter table public.ai_reply_drafts enable row level security;
alter table public.rescue_tasks enable row level security;
alter table public.audit_events enable row level security;

create policy "members can read accounts"
on public.accounts for select
to authenticated
using (public.is_account_member(id));

create policy "members can read memberships"
on public.account_members for select
to authenticated
using (public.is_account_member(account_id));

create policy "members can read locations"
on public.locations for select
to authenticated
using (public.is_account_member(account_id));

create policy "members can write locations"
on public.locations for all
to authenticated
using (public.is_account_member(account_id))
with check (public.is_account_member(account_id));

create policy "members can manage customers"
on public.customers for all
to authenticated
using (public.is_account_member(account_id))
with check (public.is_account_member(account_id));

create policy "members can manage review requests"
on public.review_requests for all
to authenticated
using (public.is_account_member(account_id))
with check (public.is_account_member(account_id));

create policy "members can read reviews"
on public.reviews for select
to authenticated
using (public.is_account_member(account_id));

create policy "members can manage reply drafts"
on public.ai_reply_drafts for all
to authenticated
using (public.is_account_member(account_id))
with check (public.is_account_member(account_id));

create policy "members can manage rescue tasks"
on public.rescue_tasks for all
to authenticated
using (public.is_account_member(account_id))
with check (public.is_account_member(account_id));

create policy "members can read audit events"
on public.audit_events for select
to authenticated
using (public.is_account_member(account_id));
