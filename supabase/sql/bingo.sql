-- Bingo de soirée. Personne ne lit les tables : il faut l'identifiant aléatoire du lien, via ces fonctions.
begin;
create table public.bingos (id uuid primary key default gen_random_uuid(), titre text not null check (char_length(titre) between 1 and 60), at timestamptz not null default now());
create table public.predictions (
  id bigint generated always as identity primary key,
  bingo_id uuid not null references public.bingos(id) on delete cascade,
  texte text not null check (char_length(texte) between 1 and 80),
  auteur text not null default '' check (char_length(auteur) <= 30),
  fait boolean not null default false, at timestamptz not null default now());
create index on public.predictions (bingo_id, id);
alter table public.bingos enable row level security;
alter table public.predictions enable row level security;
revoke all on public.bingos, public.predictions from public, anon, authenticated;

create function public.bingo_create(p_titre text default '') returns uuid language plpgsql security definer set search_path = '' as $$
declare b uuid;
begin
  if (select count(*) from public.bingos where at > now() - interval '1 minute') >= 20 then raise exception 'trop de bingos'; end if;
  delete from public.bingos where at < now() - interval '30 days';
  insert into public.bingos (titre) values (coalesce(nullif(left(btrim(p_titre), 60), ''), 'Bingo de la soirée')) returning id into b;
  return b;
end $$;
create function public.bingo_read(p_bingo uuid) returns jsonb language sql stable security definer set search_path = '' as
$$ select jsonb_build_object('titre', b.titre, 'p', coalesce((select jsonb_agg(jsonb_build_object('id', p.id, 'texte', p.texte, 'auteur', p.auteur, 'fait', p.fait) order by p.id) from public.predictions p where p.bingo_id = b.id), '[]'::jsonb)) from public.bingos b where b.id = p_bingo $$;
create function public.bingo_add(p_bingo uuid, p_texte text, p_auteur text default '') returns bigint language plpgsql security definer set search_path = '' as $$
declare n bigint;
begin
  if char_length(btrim(coalesce(p_texte, ''))) not between 1 and 80 then raise exception 'prediction invalide'; end if;
  perform 1 from public.bingos where id = p_bingo for update;
  if not found then raise exception 'bingo introuvable'; end if;
  if (select count(*) from public.predictions where bingo_id = p_bingo) >= 60 then raise exception 'bingo plein'; end if;
  insert into public.predictions (bingo_id, texte, auteur) values (p_bingo, btrim(p_texte), left(btrim(coalesce(p_auteur, '')), 30)) returning id into n;
  return n;
end $$;
create function public.bingo_tick(p_bingo uuid, p_prediction bigint, p_fait boolean) returns void language sql security definer set search_path = '' as
$$ update public.predictions set fait = coalesce(p_fait, false) where id = p_prediction and bingo_id = p_bingo $$;
create function public.bingo_remove(p_bingo uuid, p_prediction bigint) returns void language sql security definer set search_path = '' as
$$ delete from public.predictions where id = p_prediction and bingo_id = p_bingo $$;

revoke all on function public.bingo_create(text), public.bingo_read(uuid), public.bingo_add(uuid, text, text), public.bingo_tick(uuid, bigint, boolean), public.bingo_remove(uuid, bigint) from public;
grant execute on function public.bingo_create(text), public.bingo_read(uuid), public.bingo_add(uuid, text, text), public.bingo_tick(uuid, bigint, boolean), public.bingo_remove(uuid, bigint) to anon, authenticated;
commit;
select 'bingo pret' as etat;
