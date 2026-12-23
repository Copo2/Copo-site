-- Notifs du journal. Seule la fonction « news » lit ces tables ; aucun visiteur n'y a accès.
begin;
create table public.abonnes (
  endpoint text primary key check (char_length(endpoint) <= 1000), p256dh text not null check (char_length(p256dh) <= 120), auth text not null check (char_length(auth) <= 60),
  sujets text[] not null check (cardinality(sujets) between 1 and 40), dernier text not null default '', at timestamptz not null default now());
create index on public.abonnes (at);
create table public.notif_etat (id int primary key check (id = 1), cles jsonb, envoye timestamptz not null default 'epoch');
insert into public.notif_etat (id) values (1);
alter table public.abonnes enable row level security;
alter table public.notif_etat enable row level security;
revoke all on public.abonnes, public.notif_etat from public, anon, authenticated;
grant select, insert, update, delete on public.abonnes to service_role;
grant select, update on public.notif_etat to service_role;
commit;
create extension if not exists pg_cron;
create extension if not exists pg_net;
-- 18 h à Paris, été comme hiver : la fonction ignore l'appel qui tombe à une autre heure
select cron.schedule('notifs-du-jour', '3 16,17 * * *', $$select net.http_post(url := 'https://wnuaudprxkdwylxpsxgw.supabase.co/functions/v1/news', body := '{"action":"envoyer"}'::jsonb, timeout_milliseconds := 60000)$$);
select 'notifs pretes' as etat;
