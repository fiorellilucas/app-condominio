-- App do Condomínio: esquema inicial
-- Cole no Supabase: SQL Editor › New query › Run

-- ============ Perfis (1 por usuário do auth) ============
create table public.perfis (
  id uuid primary key references auth.users (id) on delete cascade,
  nome text not null default '',
  bloco text,
  apartamento text,
  celular text,
  papel text not null default 'morador' check (papel in ('morador', 'sindico')),
  criado_em timestamptz not null default now()
);

-- Cria o perfil automaticamente quando alguém se cadastra
create function public.criar_perfil() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.perfis (id, nome)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'nome', ''));
  return new;
end;
$$;

create trigger ao_criar_usuario
  after insert on auth.users
  for each row execute function public.criar_perfil();

-- Ajuda nas regras: o usuário logado é síndico?
create function public.eh_sindico() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.perfis where id = auth.uid() and papel = 'sindico'
  );
$$;

-- ============ Reservas do salão (uma por dia, dia inteiro) ============
create table public.reservas (
  id bigint generated always as identity primary key,
  data date not null unique,
  morador_id uuid not null default auth.uid() references public.perfis (id) on delete cascade,
  criada_em timestamptz not null default now()
);

-- ============ Avisos e reuniões ============
create table public.avisos (
  id bigint generated always as identity primary key,
  tipo text not null default 'aviso' check (tipo in ('aviso', 'reuniao')),
  titulo text not null,
  corpo text not null default '',
  evento_em timestamptz,
  autor_id uuid default auth.uid() references public.perfis (id) on delete set null,
  publicado_em timestamptz not null default now()
);

-- ============ Reclamações e sugestões ============
create table public.reclamacoes (
  id bigint generated always as identity primary key,
  morador_id uuid not null default auth.uid() references public.perfis (id) on delete cascade,
  tipo text not null check (tipo in ('reclamacao', 'sugestao')),
  assunto text not null,
  corpo text not null,
  status text not null default 'aberta' check (status in ('aberta', 'em_analise', 'resolvida')),
  resposta text,
  respondida_em timestamptz,
  criada_em timestamptz not null default now()
);

-- ============ Segurança (RLS) ============
alter table public.perfis enable row level security;
alter table public.reservas enable row level security;
alter table public.avisos enable row level security;
alter table public.reclamacoes enable row level security;

-- Perfis: cada um vê o seu; síndico vê e edita todos.
-- (Morador não edita o próprio perfil, para não virar síndico sozinho.)
create policy "ver proprio perfil ou sindico" on public.perfis
  for select to authenticated using (id = auth.uid() or public.eh_sindico());
create policy "sindico edita perfis" on public.perfis
  for update to authenticated using (public.eh_sindico());

-- Reservas: todos logados veem quais dias estão ocupados.
create policy "ver reservas" on public.reservas
  for select to authenticated using (true);
create policy "reservar para si, a partir de hoje" on public.reservas
  for insert to authenticated
  with check (morador_id = auth.uid() and data >= current_date);
create policy "cancelar a propria (ate 2 dias antes) ou sindico" on public.reservas
  for delete to authenticated
  using ((morador_id = auth.uid() and data >= current_date + 2) or public.eh_sindico());

-- Avisos: todos logados leem; só síndico escreve.
create policy "ler avisos" on public.avisos
  for select to authenticated using (true);
create policy "sindico publica avisos" on public.avisos
  for insert to authenticated with check (public.eh_sindico());
create policy "sindico edita avisos" on public.avisos
  for update to authenticated using (public.eh_sindico());
create policy "sindico apaga avisos" on public.avisos
  for delete to authenticated using (public.eh_sindico());

-- Reclamações: morador vê e cria as suas; síndico vê todas e responde.
create policy "ver proprias reclamacoes ou sindico" on public.reclamacoes
  for select to authenticated using (morador_id = auth.uid() or public.eh_sindico());
create policy "criar reclamacao propria" on public.reclamacoes
  for insert to authenticated
  with check (morador_id = auth.uid() and status = 'aberta' and resposta is null);
create policy "sindico responde" on public.reclamacoes
  for update to authenticated using (public.eh_sindico());
