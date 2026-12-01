import Link from "next/link";
import { Suspense } from "react";
import { Carregando } from "@/components/Carregando";
import { MenuFlutuante } from "@/components/MenuFlutuante";
import { diaMesCurto, isoEmBrasilia } from "@/lib/datas";
import { obterSessao } from "@/lib/sessao";

type Status = "aberta" | "em_analise" | "resolvida";

const status: Record<Status, { label: string; cls: string }> = {
  aberta: { label: "Aberta", cls: "bg-accent-soft text-[#b4b5ff]" },
  em_analise: { label: "Em análise", cls: "bg-[#3a2a0c] text-[#f5c46b]" },
  resolvida: { label: "Resolvida", cls: "bg-mint-soft text-mint-text" },
};

export default function Reclamacoes() {
  return (
    <>
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-5 px-5 pt-8 pb-32">
        <header className="flex flex-col gap-1.5">
          <Link href="/perfil" className="text-sm font-semibold text-accent hover:text-accent-hover">
            ← Perfil
          </Link>
          <h1 className="font-display text-[32px] leading-tight font-bold">Reclamações e sugestões</h1>
        </header>

        <Link
          href="/reclamacoes/nova"
          className="flex h-14 items-center justify-center rounded-2xl bg-accent font-bold text-background transition-colors hover:bg-accent-hover"
        >
          Nova reclamação ou sugestão
        </Link>

        <Suspense fallback={<Carregando />}>
          <Lista />
        </Suspense>
      </main>
      <MenuFlutuante />
    </>
  );
}

async function Lista() {
  const { supabase, user } = await obterSessao();
  const { data } = await supabase
    .from("reclamacoes")
    .select("id, tipo, assunto, corpo, status, resposta, criada_em")
    .eq("morador_id", user.id)
    .order("criada_em", { ascending: false });

  if (!data?.length) {
    return (
      <p className="rounded-2xl border border-border bg-surface p-5 text-sm text-muted">
        Você ainda não enviou nenhuma mensagem ao síndico.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {data.map((r) => {
        const s = status[r.status as Status];
        return (
          <li key={r.id}>
            <article className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
              <div className="flex items-center justify-between gap-2">
                <span className={`rounded-md px-2 py-1 text-[11px] font-bold tracking-wide uppercase ${s.cls}`}>
                  {s.label}
                </span>
                <span className="text-xs text-muted">
                  {r.tipo === "sugestao" ? "Sugestão" : "Reclamação"} · {diaMesCurto(isoEmBrasilia(r.criada_em))}
                </span>
              </div>
              <h2 className="font-semibold">{r.assunto}</h2>
              <p className="text-sm leading-relaxed whitespace-pre-line text-muted-2">{r.corpo}</p>
              {r.resposta && (
                <div className="mt-1 flex flex-col gap-1 rounded-xl bg-surface-2 p-3">
                  <span className="text-xs font-semibold text-muted">Resposta do síndico</span>
                  <p className="text-sm whitespace-pre-line">{r.resposta}</p>
                </div>
              )}
            </article>
          </li>
        );
      })}
    </ul>
  );
}
