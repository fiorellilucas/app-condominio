-- Cria o perfil de quem se cadastrou antes do gatilho existir.
-- Pode rodar quantas vezes quiser: não duplica nada.
-- Cole no Supabase: SQL Editor › New query › Run

insert into public.perfis (id, nome)
select u.id, coalesce(u.raw_user_meta_data ->> 'nome', '')
from auth.users u
on conflict (id) do nothing;
