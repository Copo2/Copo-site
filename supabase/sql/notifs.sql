-- Notifs de messages. Seule la fonction « news » lit la table des appareils ; aucun visiteur n'y a accès.
-- La table notif_etat (clés d'envoi) existe déjà et ne change pas.
begin;
-- Fin des notifs de news
select cron.unschedule('notifs-du-jour');
drop table public.abonnes;
-- Un appareil est celui du propriétaire, ou suit une seule conversation
create table public.appareils (
  endpoint text primary key check (char_length(endpoint) <= 1000), p256dh text not null check (char_length(p256dh) <= 120), auth text not null check (char_length(auth) <= 60),
  proprio boolean not null default false, fil uuid references public.threads(id) on delete cascade, page text not null default '' check (page in ('', 'journal', 'soiree')),
  at timestamptz not null default now(), check (proprio = (fil is null)));
create index on public.appareils (fil);
create index on public.appareils (at);
alter table public.appareils enable row level security;
revoke all on public.appareils from public, anon, authenticated;
grant select, insert, update, delete on public.appareils to service_role;
-- Chaque message ne prévient qu'une fois ; les anciens sont considérés comme déjà annoncés
alter table public.messages add column notifie boolean not null default true;
alter table public.messages alter column notifie set default false;
grant select, update (notifie) on public.messages to service_role;
grant select on public.threads to service_role;
-- Une panne des notifs ne doit jamais empêcher un message de partir
create function private.previent() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  begin
    perform net.http_post(url := 'https://wnuaudprxkdwylxpsxgw.supabase.co/functions/v1/news', body := jsonb_build_object('action', 'message', 'id', new.id), timeout_milliseconds := 20000);
  exception when others then null;
  end;
  return null;
end $$;
revoke all on function private.previent() from public, anon, authenticated;
create trigger previent after insert on public.messages for each row execute function private.previent();
commit;
notify pgrst, 'reload schema';
select 'notifs de messages pretes' as etat, (select count(*) from cron.job) as taches;
