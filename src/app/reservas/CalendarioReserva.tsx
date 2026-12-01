"use client";

import { useState } from "react";
import { DIAS, MESES, capitalizar, isoData, parseData } from "@/lib/datas";
import { HOJE, reservas } from "@/lib/mock";

type Estado = "livre" | "ocupado" | "minha" | "passado";

export function CalendarioReserva() {
  const hoje = parseData(HOJE);
  const [mes, setMes] = useState({ ano: hoje.getFullYear(), mes: hoje.getMonth() });
  const [selecionado, setSelecionado] = useState<string | null>(null);

  const primeiroDia = new Date(mes.ano, mes.mes, 1).getDay();
  const diasNoMes = new Date(mes.ano, mes.mes + 1, 0).getDate();
  const noMesAtual = mes.ano === hoje.getFullYear() && mes.mes === hoje.getMonth();

  function estadoDe(dia: number): Estado {
    const iso = isoData(mes.ano, mes.mes, dia);
    if (iso < HOJE) return "passado";
    const r = reservas[iso];
    if (r === "minha") return "minha";
    if (r === "outro") return "ocupado";
    return "livre";
  }

  function mudarMes(delta: number) {
    const d = new Date(mes.ano, mes.mes + delta, 1);
    setMes({ ano: d.getFullYear(), mes: d.getMonth() });
    setSelecionado(null);
  }

  const dataSel = selecionado ? parseData(selecionado) : null;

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
            const estado = estadoDe(dia);
            const sel = selecionado === iso;
            const estilo = sel
              ? "bg-accent text-background"
              : estado === "minha"
                ? "ring-2 ring-mint ring-inset"
                : estado === "ocupado"
                  ? "bg-[#1c1e24] text-[#5c626d] line-through"
                  : estado === "passado"
                    ? "text-[#5c626d]"
                    : "hover:bg-surface-2";
            return (
              <button
                key={iso}
                onClick={() => setSelecionado(iso)}
                disabled={estado !== "livre"}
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
          <Legenda className="bg-[#2a2d35]">Ocupado</Legenda>
          <Legenda className="border-2 border-mint">Sua reserva</Legenda>
          <Legenda className="bg-accent">Selecionado</Legenda>
        </div>
      </div>

      <div className="flex flex-col gap-1 rounded-[20px] border border-border bg-surface p-4">
        <span className="text-xs text-muted">Data selecionada</span>
        <span className="font-display text-xl font-semibold">
          {dataSel
            ? `${dataSel.getDate()} de ${MESES[dataSel.getMonth()]} · ${DIAS[dataSel.getDay()]}`
            : "Escolha um dia livre"}
        </span>
        <span className="text-sm text-muted-2">
          Dia inteiro · reserva gratuita, cancele até 48h antes
        </span>
      </div>

      <button
        disabled={!selecionado}
        onClick={() => alert("Em breve: reserva de verdade com o Supabase")}
        className="h-14 rounded-2xl bg-accent font-bold text-background transition-colors hover:bg-accent-hover disabled:opacity-40"
      >
        Reservar este dia
      </button>
    </>
  );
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
