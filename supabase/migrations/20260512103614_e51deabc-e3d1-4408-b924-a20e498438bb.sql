
-- PROFILES
create table if not exists public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  name text,
  phone text,
  email text,
  role text default 'buyer' check (role in ('buyer','seller','agent','builder','admin')),
  avatar_url text,
  created_at timestamp with time zone default now()
);
alter table public.profiles enable row level security;
drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile" on public.profiles for select using (auth.uid() = id);
drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, name, phone)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'name', split_part(new.email,'@',1)), new.raw_user_meta_data->>'phone')
  on conflict (id) do nothing;
  return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- PROPERTIES
create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  purpose text check (purpose in ('buy','rent','pg','commercial')) default 'buy',
  type text check (type in ('flat','house','villa','plot','shop','office','pg','farm')) default 'flat',
  title text not null,
  description text,
  district text not null,
  city text not null,
  locality text,
  pincode text,
  price numeric not null,
  area_sqft numeric,
  bhk integer,
  floor_no integer,
  total_floors integer,
  age_years integer,
  furnishing text check (furnishing in ('furnished','semi','unfurnished')) default 'unfurnished',
  parking boolean default false,
  facing text,
  rera_number text,
  verified boolean default false,
  featured boolean default false,
  flood_risk text check (flood_risk in ('high','medium','low')) default 'low',
  vastu_score integer check (vastu_score between 1 and 10),
  status text default 'active' check (status in ('active','pending','rejected','sold')),
  images text[] default array[]::text[],
  amenities text[] default array[]::text[],
  posted_by text check (posted_by in ('owner','agent','builder')) default 'owner',
  contact_name text,
  contact_phone text,
  views integer default 0,
  created_at timestamp with time zone default now()
);
alter table public.properties enable row level security;
drop policy if exists "Anyone can view active properties" on public.properties;
create policy "Anyone can view active properties" on public.properties for select using (status = 'active');
drop policy if exists "Users can insert own properties" on public.properties;
create policy "Users can insert own properties" on public.properties for insert with check (auth.uid() = user_id);
drop policy if exists "Users can update own properties" on public.properties;
create policy "Users can update own properties" on public.properties for update using (auth.uid() = user_id);
drop policy if exists "Users can delete own properties" on public.properties;
create policy "Users can delete own properties" on public.properties for delete using (auth.uid() = user_id);

-- LEADS
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  property_id uuid references public.properties(id) on delete cascade,
  buyer_name text not null,
  buyer_phone text not null,
  buyer_email text,
  message text,
  budget_min numeric,
  budget_max numeric,
  status text default 'new' check (status in ('new','contacted','converted','lost')),
  created_at timestamp with time zone default now()
);
alter table public.leads enable row level security;
drop policy if exists "Anyone can insert leads" on public.leads;
create policy "Anyone can insert leads" on public.leads for insert with check (true);
drop policy if exists "Property owners view their leads" on public.leads;
create policy "Property owners view their leads" on public.leads for select using (
  exists (select 1 from public.properties p where p.id = property_id and p.user_id = auth.uid())
);
drop policy if exists "Property owners update their leads" on public.leads;
create policy "Property owners update their leads" on public.leads for update using (
  exists (select 1 from public.properties p where p.id = property_id and p.user_id = auth.uid())
);

-- SAVED PROPERTIES
create table if not exists public.saved_properties (
  user_id uuid references public.profiles(id) on delete cascade,
  property_id uuid references public.properties(id) on delete cascade,
  created_at timestamp with time zone default now(),
  primary key (user_id, property_id)
);
alter table public.saved_properties enable row level security;
drop policy if exists "Users manage own saves" on public.saved_properties;
create policy "Users manage own saves" on public.saved_properties for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- AGENTS
create table if not exists public.agents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  agency_name text,
  rera_number text,
  experience_years integer default 0,
  languages text[] default array['Hindi','English'],
  districts text[] default array[]::text[],
  plan_type text check (plan_type in ('starter','growth','pro')) default 'starter',
  lead_quota integer default 10,
  leads_used integer default 0,
  plan_expiry timestamp with time zone,
  rating numeric default 4.0,
  total_deals integer default 0,
  verified boolean default false,
  photo_url text,
  bio text,
  created_at timestamp with time zone default now()
);
alter table public.agents enable row level security;
drop policy if exists "Anyone can view agents" on public.agents;
create policy "Anyone can view agents" on public.agents for select using (true);
drop policy if exists "Users manage own agent profile" on public.agents;
create policy "Users manage own agent profile" on public.agents for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- REVIEWS
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  agent_id uuid references public.agents(id) on delete cascade,
  reviewer_name text,
  rating integer check (rating between 1 and 5),
  comment text,
  created_at timestamp with time zone default now()
);
alter table public.reviews enable row level security;
drop policy if exists "Anyone can view reviews" on public.reviews;
create policy "Anyone can view reviews" on public.reviews for select using (true);
drop policy if exists "Anyone can insert reviews" on public.reviews;
create policy "Anyone can insert reviews" on public.reviews for insert with check (true);

-- SITE VISITS
create table if not exists public.site_visits (
  id uuid primary key default gen_random_uuid(),
  property_id uuid references public.properties(id) on delete cascade,
  visitor_name text not null,
  visitor_phone text not null,
  scheduled_date date not null,
  scheduled_time text,
  status text default 'requested' check (status in ('requested','confirmed','completed','cancelled')),
  created_at timestamp with time zone default now()
);
alter table public.site_visits enable row level security;
drop policy if exists "Anyone can insert visits" on public.site_visits;
create policy "Anyone can insert visits" on public.site_visits for insert with check (true);
drop policy if exists "Property owners view their visits" on public.site_visits;
create policy "Property owners view their visits" on public.site_visits for select using (
  exists (select 1 from public.properties p where p.id = property_id and p.user_id = auth.uid())
);

-- SEARCH ALERTS
create table if not exists public.search_alerts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  purpose text,
  city text,
  property_type text,
  budget_max numeric,
  bhk integer,
  active boolean default true,
  created_at timestamp with time zone default now()
);
alter table public.search_alerts enable row level security;
drop policy if exists "Users manage own alerts" on public.search_alerts;
create policy "Users manage own alerts" on public.search_alerts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- INCREMENT VIEWS RPC
create or replace function public.increment_views(prop_id uuid)
returns void language sql security definer set search_path = public as $$
  update public.properties set views = coalesce(views,0) + 1 where id = prop_id;
$$;

-- Indexes
create index if not exists idx_properties_purpose on public.properties(purpose);
create index if not exists idx_properties_city on public.properties(city);
create index if not exists idx_properties_type on public.properties(type);
create index if not exists idx_properties_status on public.properties(status);
