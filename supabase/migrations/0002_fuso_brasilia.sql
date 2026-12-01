-- As regras de reserva usavam current_date, que no Supabase é a data em UTC.
-- Depois das 21h em Brasília isso já é "amanhã" e bloqueava reservas de hoje.
-- Cole no Supabase: SQL Editor › New query › Run

create or replace function public.hoje_brasilia() returns date
language sql stable as $$
  select (now() at time zone 'America/Sao_Paulo')::date;
$$;

drop policy "reservar para si, a partir de hoje" on public.reservas;
create policy "reservar para si, a partir de hoje" on public.reservas
  for insert to authenticated
  with check (morador_id = auth.uid() and data >= public.hoje_brasilia());

drop policy "cancelar a propria (ate 2 dias antes) ou sindico" on public.reservas;
create policy "cancelar a propria (ate 2 dias antes) ou sindico" on public.reservas
  for delete to authenticated
  using ((morador_id = auth.uid() and data >= public.hoje_brasilia() + 2) or public.eh_sindico());
