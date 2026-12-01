"use client";

import { useActionState } from "react";
import { responderReclamacao, type Estado } from "../actions";
import { campo } from "../ui";

const opcoes = [
  ["aberta", "Aberta"],
  ["em_analise", "Em análise"],
  ["resolvida", "Resolvida"],
] as const;

export function FormResposta({ id, status, resposta }: { id: number; status: string; resposta: string }) {
  const [estado, acao, enviando] = useActionState<Estado, FormData>(responderReclamacao, undefined);

  return (
    <form action={acao} className="flex flex-col gap-3 border-t border-divider pt-3">
      <input type="hidden" name="id" value={id} />
      <label className="flex flex-col gap-2 text-sm font-semibold">
        Resposta ao morador
        <textarea
          name="resposta"
          rows={2}
          defaultValue={resposta}
          placeholder="Opcional"
          className={`${campo} resize-none py-2.5 text-sm`}
        />
      </label>
      <div className="flex items-center gap-2">
        <label className="sr-only" htmlFor={`status-${id}`}>
          Status
        </label>
        <select
          id={`status-${id}`}
          name="status"
          defaultValue={status}
          className={`${campo} h-11 flex-1 text-sm`}
        >
          {opcoes.map(([v, l]) => (
            <option key={v} value={v}>
              {l}
            </option>
          ))}
        </select>
        <button
          type="submit"
          disabled={enviando}
          className="h-11 rounded-xl bg-accent px-4 text-sm font-bold text-background hover:bg-accent-hover disabled:opacity-50"
        >
          {enviando ? "…" : "Salvar"}
        </button>
      </div>
      {(estado?.erro || estado?.ok) && (
        <p role="status" className={`text-xs font-semibold ${estado.erro ? "text-[#ff8a8a]" : "text-mint-text"}`}>
          {estado.erro ?? estado.ok}
        </p>
      )}
    </form>
  );
}
