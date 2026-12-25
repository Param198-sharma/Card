-- Run this SQL in your Supabase SQL Editor to set up the RSVP and Guestbook tables.

-- 1. Wedding RSVPs Table
create table if not exists public.wedding_rsvps (
  id uuid primary key default gen_random_uuid(),
  guest_name text not null check (char_length(trim(guest_name)) >= 2),
  phone text,
  email text,
  attendance_status text not null check (attendance_status in ('attending', 'not_attending')),
  guest_count integer not null default 1 check (guest_count >= 1 and guest_count <= 15),
  events_attending text[] not null default '{}',
  dietary_preferences text,
  message text,
  created_at timestamptz not null default now()
);

-- Prevent duplicate submissions by same email (when provided) or same phone (when provided)
create unique index if not exists wedding_rsvps_email_unique
  on public.wedding_rsvps (lower(email))
  where email is not null and email <> '';

create unique index if not exists wedding_rsvps_phone_unique
  on public.wedding_rsvps (phone)
  where phone is not null and phone <> '';

alter table public.wedding_rsvps enable row level security;

-- Allow public inserts via anon key (or server-side route)
create policy "Allow public RSVP insert"
  on public.wedding_rsvps
  for insert
  to anon, authenticated
  with check (true);

-- Do NOT allow public SELECT on wedding_rsvps; admin reads via server-side service role key.

-- 2. Digital Wedding Guestbook Table
create table if not exists public.wedding_guestbook (
  id uuid primary key default gen_random_uuid(),
  guest_name text not null check (char_length(trim(guest_name)) >= 2),
  wishes text not null check (char_length(trim(wishes)) >= 2),
  message text not null check (char_length(trim(message)) >= 2),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.wedding_guestbook enable row level security;

-- Public can only read approved guestbook entries
create policy "Allow public read approved guestbook"
  on public.wedding_guestbook
  for select
  to anon, authenticated
  using (approved = true);

-- Public can insert new guestbook entries (default approved = false)
create policy "Allow public insert guestbook"
  on public.wedding_guestbook
  for insert
  to anon, authenticated
  with check (approved = false);
