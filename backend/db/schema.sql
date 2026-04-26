create table if not exists users (
  id uuid primary key,
  guest_id text unique,
  email text unique,
  password_hash text,
  coins int default 0,
  lives int default 5,
  lives_refill_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists levels (
  level_number int primary key,
  payload jsonb not null,
  difficulty text not null,
  published boolean default true,
  created_at timestamptz default now()
);

create table if not exists generated_levels (
  id bigserial primary key,
  level_number int not null,
  seed text not null,
  payload jsonb not null,
  difficulty_score numeric,
  created_at timestamptz default now()
);

create table if not exists user_progress (
  user_id uuid references users(id),
  level_number int not null,
  stars int default 0,
  best_score int default 0,
  attempts int default 0,
  completed boolean default false,
  updated_at timestamptz default now(),
  primary key (user_id, level_number)
);

create table if not exists boosters (
  id serial primary key,
  code text unique,
  base_price int not null
);

create table if not exists user_inventory (
  user_id uuid references users(id),
  booster_code text,
  quantity int default 0,
  primary key (user_id, booster_code)
);

create table if not exists rewards (
  id bigserial primary key,
  user_id uuid references users(id),
  reward_type text not null,
  amount int not null,
  source text,
  created_at timestamptz default now()
);

create table if not exists leaderboard (
  id bigserial primary key,
  user_id uuid references users(id),
  level_number int,
  score int not null,
  created_at timestamptz default now()
);

create table if not exists purchases (
  id bigserial primary key,
  user_id uuid references users(id),
  provider text,
  sku text,
  amount_cents int,
  status text,
  created_at timestamptz default now()
);

create table if not exists analytics_events (
  id bigserial primary key,
  user_id uuid,
  event_name text not null,
  event_payload jsonb,
  created_at timestamptz default now()
);

create table if not exists game_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz default now()
);
