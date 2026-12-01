"use client";

import { useState } from "react";

export type AvisoItem = {
  id: number;
  tipo: "aviso" | "reuniao";
  titulo: string;
  corpo: string;
  quando: string;
};

const filtros = [
  { id: "todos", label: "Todos" },
  { id: "aviso", label: "Avisos" },
  { id: "reuniao", label: "Reuniões" },
] as const;

type Filtro = (typeof filtros)[number]["id"];

export function ListaAvisos({ avisos }: { avisos: AvisoItem[] }) {
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const lista = avisos.filter((a) => filtro === "todos" || a.tipo === filtro);

  return (
    <>
      <div className="flex gap-2" role="group" aria-label="Filtrar avisos">
        {filtros.map((f) => {
          const ativo = filtro === f.id;
          return (
            <button
              key={f.id}
              onClick={() => setFiltro(f.id)}
              aria-pressed={ativo}
              className={`h-10 rounded-full px-4 text-sm font-semibold transition-colors ${
                ativo ? "bg-accent text-background" : "border border-border text-muted-2 hover:text-foreground"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {lista.length === 0 ? (
        <p className="rounded-2xl border border-border bg-surface p-5 text-sm text-muted">
          {avisos.length === 0 ? "Nenhum aviso publicado ainda." : "Nada nesse filtro."}
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {lista.map((a) => (
            <li key={a.id}>
              <article className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-md px-2 py-1 text-[11px] font-bold tracking-wide uppercase ${
                      a.tipo === "reuniao" ? "bg-mint-soft text-mint-text" : "bg-accent-soft text-[#b4b5ff]"
                    }`}
                  >
                    {a.tipo === "reuniao" ? "Reunião" : "Aviso"}
                  </span>
                  <span className="text-xs text-muted">{a.quando}</span>
                </div>
                <h2 className="font-semibold">{a.titulo}</h2>
                {a.corpo && <p className="text-sm leading-relaxed whitespace-pre-line text-muted-2">{a.corpo}</p>}
              </article>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
