create table if not exists users(id text primary key, role text not null, created_at timestamptz default now());
create table if not exists audit_logs(id bigserial primary key, actor text, action text, resource text, status text, created_at timestamptz default now());
