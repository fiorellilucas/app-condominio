import { Suspense } from "react";
import { Carregando } from "@/components/Carregando";
import { diaMesCurto, isoEmBrasilia } from "@/lib/datas";
import { obterSindico } from "@/lib/sessao";
import { Cartao, Vazio } from "../ui";
import { FormResposta } from "./FormResposta";

type Morador = { nome: string; bloco: string | null; apartamento: string | null } | null;

export default function ReclamacoesSindico() {
  return (
    <Suspense fallback={<Carregando />}>
      <Lista />
    </Suspense>
  );
}

async function Lista() {
  const { supabase } = await obterSindico();
  const { data } = await supabase
    .from("reclamacoes")
    .select("id, tipo, assunto, corpo, status, resposta, criada_em, perfis(nome, bloco, apartamento)")
    .order("criada_em", { ascending: false })
    .limit(100);

  if (!data?.length) return <Vazio>Nenhuma reclamação ou sugestão recebida.</Vazio>;

  // Abertas e em análise primeiro
  const ordem = { aberta: 0, em_analise: 1, resolvida: 2 } as Record<string, number>;
  const lista = [...data].sort((a, b) => ordem[a.status] - ordem[b.status]);

  return (
    <ul className="flex flex-col gap-3">
      {lista.map((r) => {
        const m = r.perfis as unknown as Morador;
        const quem = m
          ? `${m.nome || "Sem nome"}${m.bloco && m.apartamento ? ` · ${m.bloco}/${m.apartamento}` : ""}`
          : "Morador";
        return (
          <li key={r.id}>
            <Cartao>
              <div className="flex items-center justify-between gap-2 text-xs text-muted">
                <span className="font-semibold text-muted-2">{quem}</span>
                <span>
                  {r.tipo === "sugestao" ? "Sugestão" : "Reclamação"} · {diaMesCurto(isoEmBrasilia(r.criada_em))}
                </span>
              </div>
              <h3 className="font-semibold">{r.assunto}</h3>
              <p className="text-sm whitespace-pre-line text-muted-2">{r.corpo}</p>
              <FormResposta id={r.id} status={r.status} resposta={r.resposta ?? ""} />
            </Cartao>
          </li>
        );
      })}
    </ul>
  );
}
