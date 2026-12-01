-- Admin (escritório / manutenção do app) e cargos de síndico.
-- - admin: independente de morar no prédio; é quem define síndicos e outros admins.
-- - cargo: só um rótulo para síndicos (Síndico, Subsíndico, Conselheiro...). Todos têm os mesmos acessos.
-- Cole no Supabase: SQL Editor › New query › Run

alter table public.perfis
  add column admin boolean not null default false,
  add column cargo text;

create function public.eh_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.perfis where id = auth.uid() and admin);
$$;

-- Admin vê e edita todos os perfis
create policy "admin ve perfis" on public.perfis
  for select to authenticated using (public.eh_admin());
create policy "admin edita perfis" on public.perfis
  for update to authenticated using (public.eh_admin());

-- Só admin muda papel/cargo/admin. Ninguém tira o próprio admin.
-- (Edições feitas pelo painel do Supabase, sem usuário logado, continuam liberadas.)
create function public.proteger_papeis() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then
    return new;
  end if;

  if (new.papel is distinct from old.papel
      or new.cargo is distinct from old.cargo
      or new.admin is distinct from old.admin)
     and not public.eh_admin() then
    raise exception 'Só um admin pode alterar papel, cargo ou admin'
      using errcode = '42501';
  end if;

  if old.id = auth.uid() and old.admin and not new.admin then
    raise exception 'Você não pode remover seu próprio acesso de admin'
      using errcode = '42501';
  end if;

  -- Quem deixa de ser síndico perde o cargo
  if new.papel = 'morador' then
    new.cargo := null;
  end if;

  return new;
end;
$$;

create trigger proteger_papeis
  before update on public.perfis
  for each row execute function public.proteger_papeis();

-- Primeiro admin: troque o e-mail se for outro
update public.perfis set admin = true
where id = (select id from auth.users where email = 'fiorellilucas@gmail.com');
