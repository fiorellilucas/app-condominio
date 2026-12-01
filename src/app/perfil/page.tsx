import Link from "next/link";
import { Suspense } from "react";
import { Carregando } from "@/components/Carregando";
import { MenuFlutuante } from "@/components/MenuFlutuante";
import { obterSessao, rotuloCargo, unidade } from "@/lib/sessao";
import { sair } from "../login/actions";

export default function Perfil() {
  return (
    <>
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-5 pt-8 pb-32">
        <Suspense fallback={<Carregando linhas={4} />}>
          <Conteudo />
        </Suspense>
        <form action={sair}>
          <button className="h-12 w-full rounded-2xl border border-border font-semibold text-[#ff8a8a] transition-colors hover:bg-surface">
            Sair
          </button>
        </form>
      </main>
      <MenuFlutuante />
    </>
  );
}

async function Conteudo() {
  const { supabase, user, perfil } = await obterSessao();
  const { count } = await supabase
    .from("reclamacoes")
    .select("id", { count: "exact", head: true })
    .eq("morador_id", user.id)
    .neq("status", "resolvida");

  const nome = perfil.nome || user.email || "Morador";

  return (
    <>
      <header className="flex items-center gap-4">
        <div
          aria-hidden="true"
          className="flex size-16 shrink-0 items-center justify-center rounded-full bg-accent-soft font-display text-2xl font-bold text-[#b4b5ff]"
        >
          {nome.charAt(0).toUpperCase()}
        </div>
        <div className="flex min-w-0 flex-col">
          <h1 className="truncate font-display text-[26px] font-bold">{nome}</h1>
          <span className="text-sm text-muted">{unidade(perfil)}</span>
          {(rotuloCargo(perfil) || perfil.admin) && (
            <div className="mt-1 flex gap-1.5">
              {rotuloCargo(perfil) && (
                <span className="rounded-md bg-mint-soft px-2 py-0.5 text-[11px] font-bold tracking-wide text-mint-text uppercase">
                  {rotuloCargo(perfil)}
                </span>
              )}
              {perfil.admin && (
                <span className="rounded-md bg-accent-soft px-2 py-0.5 text-[11px] font-bold tracking-wide text-[#b4b5ff] uppercase">
                  Admin
                </span>
              )}
            </div>
          )}
        </div>
      </header>

      <nav
        aria-label="Opções do perfil"
        className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface"
      >
        <ItemLink
          href="/reclamacoes"
          titulo="Reclamações e sugestões"
          extra={count ? `${count} em aberto` : undefined}
        />
        <ItemLink href="/reservas" titulo="Minhas reservas" />
        {perfil.papel === "sindico" && <ItemLink href="/sindico" titulo="Painel do síndico" />}
        {perfil.admin && <ItemLink href="/admin" titulo="Administração" />}
      </nav>

      <section aria-labelledby="dados" className="flex flex-col gap-2">
        <h2 id="dados" className="text-xs font-semibold tracking-widest text-muted uppercase">
          Meus dados
        </h2>
        <dl className="flex flex-col rounded-2xl border border-border bg-surface">
          <Dado rotulo="E-mail" valor={user.email ?? "—"} />
          <Dado rotulo="Celular" valor={perfil.celular || "—"} />
          <Dado
            rotulo="Unidade"
            valor={perfil.bloco && perfil.apartamento ? `Bloco ${perfil.bloco}, apto ${perfil.apartamento}` : "A confirmar"}
          />
        </dl>
        <p className="text-xs text-muted">Para alterar seus dados, fale com o síndico.</p>
      </section>
    </>
  );
}

function ItemLink({ href, titulo, extra }: { href: string; titulo: string; extra?: string }) {
  return (
    <Link
      href={href}
      className="flex min-h-14 items-center justify-between gap-3 border-b border-divider px-4 last:border-b-0 hover:bg-surface-2"
    >
      <span className="font-semibold">{titulo}</span>
      <span className="flex items-center gap-2 text-sm text-muted">
        {extra}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M9 6l6 6-6 6" />
        </svg>
      </span>
    </Link>
  );
}

function Dado({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-divider px-4 py-3.5 last:border-b-0">
      <dt className="text-sm text-muted">{rotulo}</dt>
      <dd className="min-w-0 truncate text-right text-sm">{valor}</dd>
    </div>
  );
}
