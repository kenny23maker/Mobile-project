create table users (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 60),
  email text not null unique check (email = lower(email)),
  password_hash text not null,
  created_at timestamptz not null default now()
);

create table sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users (id) on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create table projects (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 80),
  description text not null default '',
  deadline date,
  join_code text not null unique check (join_code ~ '^[A-Z0-9]{6}$'),
  created_at timestamptz not null default now()
);

create table memberships (
  project_id uuid not null references projects (id) on delete cascade,
  user_id uuid not null references users (id) on delete cascade,
  role text not null default 'member' check (role in ('owner', 'member')),
  joined_at timestamptz not null default now(),
  primary key (project_id, user_id)
);

create table tasks (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects (id) on delete cascade,
  title text not null check (char_length(title) between 3 and 120),
  details text not null default '',
  status text not null default 'todo' check (status in ('todo', 'doing', 'done')),
  priority smallint not null default 2 check (priority between 1 and 3),
  due_date date,
  assignee_id uuid,
  created_by uuid references users (id) on delete set null,
  created_at timestamptz not null default now(),
  constraint tasks_assignee_user_fk
    foreign key (assignee_id) references users (id) on delete set null,
  -- zadatak moze da dobije samo clan tog projekta
  constraint tasks_assignee_member_fk
    foreign key (project_id, assignee_id) references memberships (project_id, user_id)
    on delete set null (assignee_id)
);

create table comments (
  id uuid primary key default gen_random_uuid(),
  task_id uuid not null references tasks (id) on delete cascade,
  author_id uuid not null references users (id) on delete cascade,
  body text not null check (char_length(body) between 1 and 500),
  created_at timestamptz not null default now()
);

create unique index one_owner_per_project on memberships (project_id) where role = 'owner';
create index memberships_user_idx on memberships (user_id);
create index sessions_user_idx on sessions (user_id);
create index tasks_project_idx on tasks (project_id);
create index tasks_assignee_idx on tasks (assignee_id);
create index comments_task_idx on comments (task_id);

-- projekat i vlasnistvo nastaju zajedno ili nikako
create function create_project(
  p_owner uuid,
  p_title text,
  p_description text,
  p_deadline date,
  p_code text
) returns uuid
language plpgsql
set search_path = public
as $$
declare
  new_id uuid;
begin
  insert into projects (title, description, deadline, join_code)
  values (p_title, p_description, p_deadline, p_code)
  returning id into new_id;

  insert into memberships (project_id, user_id, role)
  values (new_id, p_owner, 'owner');

  return new_id;
end;
$$;

alter table users enable row level security;
alter table sessions enable row level security;
alter table projects enable row level security;
alter table memberships enable row level security;
alter table tasks enable row level security;
alter table comments enable row level security;

-- bazi pristupa samo backend, preko tajnog kljuca
revoke all on users, sessions, projects, memberships, tasks, comments from anon, authenticated;
grant select, insert, update, delete
  on users, sessions, projects, memberships, tasks, comments to service_role;

revoke execute on function create_project(uuid, text, text, date, text) from public, anon, authenticated;
grant execute on function create_project(uuid, text, text, date, text) to service_role;
