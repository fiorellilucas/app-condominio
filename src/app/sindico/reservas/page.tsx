import { Suspense } from "react";
import { Carregando } from "@/components/Carregando";
import { DIAS_CURTOS, MESES, isoEmBrasilia, parseData } from "@/lib/datas";
import { obterSindico } from "@/lib/sessao";
import { cancelarReserva } from "../actions";
import { Vazio, botaoPerigo } from "../ui";

type Morador = { nome: string; bloco: string | null; apartamento: string | null } | null;

export default function ReservasSindico() {
  return (
    <Suspense fallback={<Carregando />}>
      <Lista />
    </Suspense>
  );
}

async function Lista() {
  const { supabase } = await obterSindico();
  const { data } = await supabase
    .from("reservas")
    .select("id, data, perfis(nome, bloco, apartamento)")
    .gte("data", isoEmBrasilia())
    .order("data");

  if (!data?.length) return <Vazio>Nenhuma reserva futura do salão.</Vazio>;

  return (
    <ul className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface">
      {data.map((r) => {
        const d = parseData(r.data);
        const m = r.perfis as unknown as Morador;
        return (
          <li key={r.id} className="flex items-center gap-4 border-b border-divider px-4 py-3 last:border-b-0">
            <div className="flex w-12 shrink-0 flex-col items-center">
              <span className="text-xs text-muted">{DIAS_CURTOS[d.getDay()]}</span>
              <span className="font-display text-xl font-bold">{String(d.getDate()).padStart(2, "0")}</span>
              <span className="text-[11px] text-muted">{MESES[d.getMonth()].slice(0, 3)}</span>
            </div>
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="truncate font-semibold">{m?.nome || "Morador"}</span>
              <span className="text-sm text-muted">
                {m?.bloco && m?.apartamento ? `Bloco ${m.bloco} · Apto ${m.apartamento}` : "Unidade não informada"}
              </span>
            </div>
            <form action={cancelarReserva}>
              <input type="hidden" name="id" value={r.id} />
              <button className={botaoPerigo} aria-label={`Cancelar reserva de ${d.getDate()} de ${MESES[d.getMonth()]}`}>
                Cancelar
              </button>
            </form>
          </li>
        );
      })}
    </ul>
  );
}
