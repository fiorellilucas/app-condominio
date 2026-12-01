import Link from "next/link";
import { MenuFlutuante } from "@/components/MenuFlutuante";
import { contato, minhasReclamacoes, morador } from "@/lib/mock";

export default function Perfil() {
  const emAberto = minhasReclamacoes.filter((r) => r.status !== "resolvida").length;

  return (
    <>
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-5 pt-8 pb-32">
        <header className="flex items-center gap-4">
          <div
            aria-hidden="true"
            className="flex size-16 items-center justify-center rounded-full bg-accent-soft font-display text-2xl font-bold text-[#b4b5ff]"
          >
            {morador.nome.charAt(0)}
          </div>
          <div className="flex flex-col">
            <h1 className="font-display text-[26px] font-bold">{morador.nome}</h1>
            <span className="text-sm text-muted">
              Bloco {morador.bloco} · Apto {morador.apartamento}
            </span>
          </div>
        </header>

        <nav aria-label="Opções do perfil" className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface">
          <ItemLink href="/reclamacoes" titulo="Reclamações e sugestões" extra={emAberto ? `${emAberto} em aberto` : undefined} />
          <ItemLink href="/reservas" titulo="Minhas reservas" />
        </nav>

        <section aria-labelledby="dados" className="flex flex-col gap-2">
          <h2 id="dados" className="text-xs font-semibold tracking-widest text-muted uppercase">
            Meus dados
          </h2>
          <dl className="flex flex-col rounded-2xl border border-border bg-surface">
            <Dado rotulo="E-mail" valor={contato.email} />
            <Dado rotulo="Celular" valor={contato.celular} />
            <Dado rotulo="Unidade" valor={`Bloco ${morador.bloco}, apto ${morador.apartamento}`} />
          </dl>
          <p className="text-xs text-muted">Para alterar seus dados, fale com o síndico.</p>
        </section>

        <button className="h-12 rounded-2xl border border-border font-semibold text-[#ff8a8a] transition-colors hover:bg-surface">
          Sair
        </button>
      </main>
      <MenuFlutuante />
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
      <dd className="text-right text-sm">{valor}</dd>
    </div>
  );
}
