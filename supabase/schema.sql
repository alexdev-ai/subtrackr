-- SubTrackr Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Subscriptions table
create table public.subscriptions (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  amount decimal(10,2) not null,
  currency text default 'USD',
  billing_cycle text not null check (billing_cycle in ('weekly', 'monthly', 'quarterly', 'yearly')),
  next_renewal date not null,
  category text default 'other',
  cancel_url text,
  notes text,
  alert_days integer default 7,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Enable Row Level Security
alter table public.subscriptions enable row level security;

-- Users can only see their own subscriptions
create policy "Users can view own subscriptions"
  on public.subscriptions for select
  using (auth.uid() = user_id);

-- Users can insert their own subscriptions
create policy "Users can insert own subscriptions"
  on public.subscriptions for insert
  with check (auth.uid() = user_id);

-- Users can update their own subscriptions
create policy "Users can update own subscriptions"
  on public.subscriptions for update
  using (auth.uid() = user_id);

-- Users can delete their own subscriptions
create policy "Users can delete own subscriptions"
  on public.subscriptions for delete
  using (auth.uid() = user_id);

-- Index for faster queries
create index subscriptions_user_id_idx on public.subscriptions(user_id);
create index subscriptions_next_renewal_idx on public.subscriptions(next_renewal);

-- Function to update updated_at timestamp
create or replace function public.update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Trigger for updated_at
create trigger subscriptions_updated_at
  before update on public.subscriptions
  for each row
  execute function public.update_updated_at();

-- Optional: View for upcoming renewals (useful for cron jobs/alerts)
create view public.upcoming_renewals as
select 
  s.*,
  u.email as user_email,
  (s.next_renewal - current_date) as days_until_renewal
from public.subscriptions s
join auth.users u on u.id = s.user_id
where s.is_active = true
  and s.next_renewal >= current_date
  and (s.next_renewal - current_date) <= s.alert_days;
