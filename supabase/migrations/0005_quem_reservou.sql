-- Mostra no calendário quem reservou cada dia.
-- Os perfis continuam privados: esta função expõe só primeiro nome + unidade,
-- e só de reservas a partir de hoje.
-- Cole no Supabase: SQL Editor › New query › Run

create function public.reservas_do_salao(desde date default public.hoje_brasilia())
returns table (data date, minha boolean, primeiro_nome text, bloco text, apartamento text)
language sql stable security definer set search_path = '' as $$
  select
    r.data,
    r.morador_id = auth.uid(),
    nullif(split_part(trim(p.nome), ' ', 1), ''),
    p.bloco,
    p.apartamento
  from public.reservas r
  join public.perfis p on p.id = r.morador_id
  where r.data >= greatest(desde, public.hoje_brasilia())
    and auth.uid() is not null
  order by r.data;
$$;

revoke execute on function public.reservas_do_salao(date) from public, anon;
grant execute on function public.reservas_do_salao(date) to authenticated;
