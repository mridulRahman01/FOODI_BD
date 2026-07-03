-- Foodi clone — Supabase schema
-- Run this in the Supabase SQL editor (Dashboard → SQL Editor → New query).

-- Profiles (mirrors auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  phone text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select using (auth.uid () = id);

create policy "Users can update own profile"
  on public.profiles for update using (auth.uid () = id);

-- Auto-create a profile row on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Orders
create table if not exists public.orders (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  restaurant_name text not null,
  subtotal numeric(10, 2) not null,
  delivery_fee numeric(10, 2) not null default 0,
  total numeric(10, 2) not null,
  address text not null,
  phone text not null,
  note text,
  payment_method text not null default 'cod',
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'on_the_way', 'delivered')),
  created_at timestamptz not null default now()
);

alter table public.orders enable row level security;

create policy "Users can view own orders"
  on public.orders for select using (auth.uid () = user_id);

create policy "Users can create own orders"
  on public.orders for insert with check (auth.uid () = user_id);

-- Order items
create table if not exists public.order_items (
  id bigint generated always as identity primary key,
  order_id bigint not null references public.orders (id) on delete cascade,
  item_name text not null,
  unit_price numeric(10, 2) not null,
  quantity int not null default 1
);

alter table public.order_items enable row level security;

create policy "Users can view own order items"
  on public.order_items for select using (
    exists (
      select 1 from public.orders o
      where o.id = order_id and o.user_id = auth.uid ()
    )
  );

create policy "Users can insert own order items"
  on public.order_items for insert with check (
    exists (
      select 1 from public.orders o
      where o.id = order_id and o.user_id = auth.uid ()
    )
  );
