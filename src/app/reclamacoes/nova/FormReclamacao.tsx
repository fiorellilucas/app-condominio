"use client";

import { useActionState, useState } from "react";
import { criarReclamacao, type EstadoReclamacao } from "../actions";

const campo =
  "w-full rounded-2xl border border-border bg-surface px-4 text-base text-foreground placeholder:text-muted focus:border-accent focus:outline-none";

export function FormReclamacao() {
  const [tipo, setTipo] = useState<"reclamacao" | "sugestao">("reclamacao");
  const [estado, acao, enviando] = useActionState<EstadoReclamacao, FormData>(criarReclamacao, undefined);

  return (
    <form action={acao} className="flex flex-col gap-5">
      <fieldset className="flex flex-col gap-2">
        <legend className="pb-2 text-sm font-semibold">Tipo</legend>
        <div className="grid grid-cols-2 gap-2">
          {(
            [
              ["reclamacao", "Reclamação"],
              ["sugestao", "Sugestão"],
            ] as const
          ).map(([id, label]) => (
            <label
              key={id}
              className={`flex h-12 cursor-pointer items-center justify-center rounded-2xl text-sm font-semibold transition-colors has-focus-visible:ring-2 has-focus-visible:ring-accent ${
                tipo === id ? "bg-accent text-background" : "border border-border text-muted-2"
              }`}
            >
              <input
                type="radio"
                name="tipo"
                value={id}
                checked={tipo === id}
                onChange={() => setTipo(id)}
                className="sr-only"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex flex-col gap-2 text-sm font-semibold">
        Assunto
        <input name="assunto" required maxLength={120} placeholder="Resumo em uma linha" className={`${campo} h-13`} />
      </label>

      <label className="flex flex-col gap-2 text-sm font-semibold">
        Detalhes
        <textarea
          name="corpo"
          required
          rows={6}
          maxLength={4000}
          placeholder={tipo === "sugestao" ? "Conte sua ideia" : "O que aconteceu, onde e quando"}
          className={`${campo} resize-none py-3`}
        />
      </label>

      {estado?.erro && (
        <p role="alert" className="text-sm font-semibold text-[#ff8a8a]">
          {estado.erro}
        </p>
      )}

      <button
        type="submit"
        disabled={enviando}
        className="h-14 rounded-2xl bg-accent font-bold text-background transition-colors hover:bg-accent-hover disabled:opacity-50"
      >
        {enviando ? "Enviando…" : "Enviar"}
      </button>
    </form>
  );
}
