-- SlamKade: salvataggio atomico dei progressi per utente e gioco.
-- Richiede la migration 202612020001_initial_profiles_and_saves.sql.
-- SECURITY INVOKER mantiene attive le policy RLS di game_saves.

create or replace function public.save_game_progress(
  p_game_slug text,
  p_save_data jsonb,
  p_format_version integer default 1
)
returns table (revision bigint, updated_at timestamptz)
language plpgsql
security invoker
set search_path = ''
as $$
declare
  current_user_id uuid := auth.uid();
begin
  if current_user_id is null then
    raise exception 'Autenticazione richiesta per salvare i progressi.';
  end if;

  if p_game_slug is null or p_game_slug !~ '^[a-z0-9-]{2,80}$' then
    raise exception 'Identificativo gioco non valido.';
  end if;

  if p_save_data is null or jsonb_typeof(p_save_data) <> 'object' then
    raise exception 'Il salvataggio deve essere un oggetto JSON.';
  end if;

  if octet_length(p_save_data::text) > 262144 then
    raise exception 'Il salvataggio supera il limite di 256 KB.';
  end if;

  if p_format_version is null or p_format_version < 1 then
    raise exception 'Versione del formato salvataggio non valida.';
  end if;

  return query
  insert into public.game_saves as existing (
    user_id, game_slug, save_data, format_version, revision, updated_at
  ) values (
    current_user_id, p_game_slug, p_save_data, p_format_version, 1, now()
  )
  on conflict (user_id, game_slug) do update set
    save_data = excluded.save_data,
    format_version = excluded.format_version,
    revision = existing.revision + 1,
    updated_at = now()
  returning existing.revision, existing.updated_at;
end;
$$;

revoke execute on function public.save_game_progress(text, jsonb, integer) from public, anon;
grant execute on function public.save_game_progress(text, jsonb, integer) to authenticated;

comment on function public.save_game_progress(text, jsonb, integer) is
  'Salva in modo atomico il progresso del gioco per auth.uid(); rispetta RLS e incrementa revision.';
