"use client";

import { useState, useTransition } from "react";
import { DIAS, MESES, capitalizar, isoData, parseData } from "@/lib/datas";
import { cancelar, reservar, type Resultado } from "./actions";

type Estado = "livre" | "ocupado" | "minha" | "passado";

/** Reserva de um dia: se é minha e, quando o banco informa, quem reservou. */
export type ReservaDia = {
  minha: boolean;
  /** null quando o banco não informa (migração 0005 não aplicada) */
  nome: string | null;
  unidade: string | null;
  comDetalhes: boolean;
};

export function CalendarioReserva({
  hoje,
  reservas,
}: {
  hoje: string;
  reservas: Record<string, ReservaDia>;
}) {
  const h = parseData(hoje);
  const [mes, setMes] = useState({ ano: h.getFullYear(), mes: h.getMonth() });
  const [selecionado, setSelecionado] = useState<string | null>(null);
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const [concordo, setConcordo] = useState(false);
  const [enviando, iniciar] = useTransition();

  const primeiroDia = new Date(mes.ano, mes.mes, 1).getDay();
  const diasNoMes = new Date(mes.ano, mes.mes + 1, 0).getDate();
  const noMesAtual = mes.ano === h.getFullYear() && mes.mes === h.getMonth();

  function estadoDe(iso: string): Estado {
    if (iso < hoje) return "passado";
    const r = reservas[iso];
    if (!r) return "livre";
    return r.minha ? "minha" : "ocupado";
  }

  function mudarMes(delta: number) {
    const d = new Date(mes.ano, mes.mes + delta, 1);
    setMes({ ano: d.getFullYear(), mes: d.getMonth() });
    setSelecionado(null);
    setResultado(null);
  }

  function escolher(iso: string) {
    setSelecionado(iso);
    setResultado(null);
  }

  const estadoSel = selecionado ? estadoDe(selecionado) : null;
  const dataSel = selecionado ? parseData(selecionado) : null;

  function confirmar() {
    if (!selecionado) return;
    const dia = selecionado;
    iniciar(async () => {
      const r = estadoSel === "minha" ? await cancelar(dia) : await reservar(dia, concordo);
      setResultado(r);
      if (r.ok) setConcordo(false);
    });
  }

  return (
    <>
      <div className="flex flex-col gap-3 rounded-[20px] border border-border bg-surface p-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => mudarMes(-1)}
            disabled={noMesAtual}
            aria-label="Mês anterior"
            className="flex size-11 items-center justify-center rounded-full text-muted hover:text-foreground disabled:opacity-30"
          >
            <Seta d="M15 6l-6 6 6 6" />
          </button>
          <span className="font-display text-[17px] font-semibold" aria-live="polite">
            {capitalizar(MESES[mes.mes])} {mes.ano}
          </span>
          <button
            onClick={() => mudarMes(1)}
            aria-label="Próximo mês"
            className="flex size-11 items-center justify-center rounded-full text-muted hover:text-foreground"
          >
            <Seta d="M9 6l6 6-6 6" />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-muted" aria-hidden="true">
          {["D", "S", "T", "Q", "Q", "S", "S"].map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: primeiroDia }, (_, i) => (
            <span key={`v${i}`} />
          ))}
          {Array.from({ length: diasNoMes }, (_, i) => {
            const dia = i + 1;
            const iso = isoData(mes.ano, mes.mes, dia);
            const estado = estadoDe(iso);
            const sel = selecionado === iso;
            const estilo = sel
              ? estado === "ocupado"
                ? "bg-[#4a1c1c] text-[#ffb3b3] line-through ring-2 ring-accent ring-inset"
                : "bg-accent text-background"
              : estado === "minha"
                ? "ring-2 ring-mint ring-inset"
                : estado === "ocupado"
                  ? "bg-[#3a1717] text-[#ff8a8a] line-through"
                  : estado === "passado"
                    ? "text-[#5c626d]"
                    : "hover:bg-surface-2";
            return (
              <button
                key={iso}
                onClick={() => escolher(iso)}
                disabled={estado === "passado"}
                aria-pressed={sel}
                aria-label={`${dia} de ${MESES[mes.mes]}${
                  estado === "ocupado" ? ", ocupado" : estado === "minha" ? ", sua reserva" : ""
                }`}
                className={`h-11 rounded-xl text-[15px] font-semibold transition-colors disabled:cursor-default ${estilo}`}
              >
                {dia}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-4 pt-1 text-xs text-muted">
          <Legenda className="bg-[#ff8a8a]">Reservado</Legenda>
          <Legenda className="border-2 border-mint">Sua reserva</Legenda>
          <Legenda className="bg-accent">Selecionado</Legenda>
        </div>
      </div>

      <div className="flex flex-col gap-1 rounded-[20px] border border-border bg-surface p-4">
        <span className="text-xs text-muted">
          {estadoSel === "minha" ? "Sua reserva" : estadoSel === "ocupado" ? "Dia reservado" : "Data selecionada"}
        </span>
        <span className="font-display text-xl font-semibold">
          {dataSel
            ? `${dataSel.getDate()} de ${MESES[dataSel.getMonth()]} · ${DIAS[dataSel.getDay()]}`
            : "Escolha um dia livre"}
        </span>
        {estadoSel === "ocupado" ? (
          <span className="flex items-center gap-2 pt-1 text-sm text-muted-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
            </svg>
            {quemReservou(selecionado ? reservas[selecionado] : undefined)}
          </span>
        ) : (
          <span className="text-sm text-muted-2">
            Dia inteiro · reserva gratuita, cancele até 2 dias antes
          </span>
        )}
      </div>

      {resultado && (
        <p
          role="status"
          className={`rounded-2xl px-4 py-3 text-sm font-semibold ${
            resultado.ok ? "bg-mint-soft text-mint-text" : "bg-[#3a1717] text-[#ff8a8a]"
          }`}
        >
          {resultado.msg}
        </p>
      )}

      {estadoSel === "minha" ? (
        <button
          onClick={confirmar}
          disabled={enviando}
          className="h-14 rounded-2xl border border-border font-bold text-[#ff8a8a] transition-colors hover:bg-surface disabled:opacity-40"
        >
          {enviando ? "Cancelando…" : "Cancelar minha reserva"}
        </button>
      ) : (
        <>
        {estadoSel === "livre" && (
          <div className="flex flex-col gap-3 rounded-[20px] border border-[#5a4a1a] bg-[#2a220c] p-4">
            <p className="text-sm leading-relaxed text-[#f5dfa8]">
              <strong className="font-semibold text-[#f5c46b]">Combinado do salão:</strong> devolva o salão
              limpo e organizado no fim do dia: lixo retirado, louça lavada, móveis no lugar e luzes
              apagadas.
            </p>
            <label className="flex cursor-pointer items-start gap-3 text-sm font-semibold">
              <input
                type="checkbox"
                checked={concordo}
                onChange={(e) => setConcordo(e.target.checked)}
                className="mt-0.5 size-5 shrink-0 accent-[#8b8cff]"
              />
              Concordo em deixar o salão limpo e organizado
            </label>
          </div>
        )}
        <button
          onClick={confirmar}
          disabled={!selecionado || estadoSel !== "livre" || !concordo || enviando}
          className="h-14 rounded-2xl bg-accent font-bold text-background transition-colors hover:bg-accent-hover disabled:opacity-40"
        >
          {enviando ? "Reservando…" : estadoSel === "ocupado" ? "Dia já reservado" : "Reservar este dia"}
        </button>
        </>
      )}
    </>
  );
}

function quemReservou(r: ReservaDia | undefined) {
  if (!r?.comDetalhes) return "Reservado por outro morador";
  const nome = r.nome ?? "Morador";
  return `Reservado por ${nome} · ${r.unidade ?? "unidade não informada"}`;
}

function Seta({ d }: { d: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

function Legenda({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={`box-border size-2.5 rounded-full ${className}`} />
      {children}
    </span>
  );
}
