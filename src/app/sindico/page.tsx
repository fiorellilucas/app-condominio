import Link from "next/link";
import { Suspense } from "react";
import { Carregando } from "@/components/Carregando";
import { isoEmBrasilia } from "@/lib/datas";
import { obterSindico } from "@/lib/sessao";

export default function ResumoSindico() {
  return (
    <Suspense fallback={<Carregando linhas={3} />}>
      <Resumo />
    </Suspense>
  );
}

async function Resumo() {
  const { supabase } = await obterSindico();
  const hoje = isoEmBrasilia();

  const [abertas, semUnidade, reservas] = await Promise.all([
    supabase.from("reclamacoes").select("id", { count: "exact", head: true }).neq("status", "resolvida"),
    supabase.from("perfis").select("id", { count: "exact", head: true }).or("bloco.is.null,apartamento.is.null"),
    supabase.from("reservas").select("id", { count: "exact", head: true }).gte("data", hoje),
  ]);

  const blocos = [
    { href: "/sindico/reclamacoes", n: abertas.count ?? 0, texto: "reclamações em aberto", cor: "text-[#f5c46b]" },
    { href: "/sindico/moradores", n: semUnidade.count ?? 0, texto: "moradores sem unidade", cor: "text-accent" },
    { href: "/sindico/reservas", n: reservas.count ?? 0, texto: "reservas futuras do salão", cor: "text-mint" },
  ];

  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        {blocos.map((b, i) => (
          <Link
            key={b.href}
            href={b.href}
            className={`flex flex-col gap-1 rounded-2xl border border-border bg-surface p-4 transition-colors hover:bg-surface-2 ${
              i === 0 ? "col-span-2" : ""
            }`}
          >
            <span className={`font-display text-3xl font-bold ${b.cor}`}>{b.n}</span>
            <span className="text-sm text-muted-2">{b.texto}</span>
          </Link>
        ))}
      </div>
      <Link
        href="/sindico/avisos"
        className="flex h-14 items-center justify-center rounded-2xl bg-accent font-bold text-background transition-colors hover:bg-accent-hover"
      >
        Publicar aviso ou reunião
      </Link>
    </>
  );
}
