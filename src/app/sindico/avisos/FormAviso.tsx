"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { publicarAviso, type Estado } from "../actions";
import { Cartao, Rotulo, botaoPrimario, campo } from "../ui";

export function FormAviso() {
  const [tipo, setTipo] = useState<"aviso" | "reuniao">("aviso");
  const [estado, acao, enviando] = useActionState<Estado, FormData>(publicarAviso, undefined);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (estado?.ok) form.current?.reset();
  }, [estado]);

  return (
    <Cartao>
      <form ref={form} action={acao} className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Tipo">
          {(
            [
              ["aviso", "Aviso"],
              ["reuniao", "Reunião"],
            ] as const
          ).map(([id, label]) => (
            <label
              key={id}
              className={`flex h-11 cursor-pointer items-center justify-center rounded-xl text-sm font-semibold has-focus-visible:ring-2 has-focus-visible:ring-accent ${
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

        <Rotulo texto="Título">
          <input name="titulo" required maxLength={160} className={`${campo} h-12`} />
        </Rotulo>
        <Rotulo texto="Texto">
          <textarea name="corpo" rows={4} className={`${campo} resize-none py-3`} />
        </Rotulo>

        <div className="grid grid-cols-[1fr_7rem] gap-2">
          <Rotulo texto={tipo === "reuniao" ? "Data" : "Data do evento (opcional)"}>
            <input name="data" type="date" required={tipo === "reuniao"} className={`${campo} h-12`} />
          </Rotulo>
          <Rotulo texto="Hora">
            <input name="hora" type="time" className={`${campo} h-12`} />
          </Rotulo>
        </div>
        <p className="-mt-2 text-xs text-muted">Com data, o aviso aparece em “Próximos dias” no Início dos moradores.</p>

        {(estado?.erro || estado?.ok) && (
          <p role="status" className={`text-sm font-semibold ${estado.erro ? "text-[#ff8a8a]" : "text-mint-text"}`}>
            {estado.erro ?? estado.ok}
          </p>
        )}

        <button type="submit" disabled={enviando} className={botaoPrimario}>
          {enviando ? "Publicando…" : "Publicar"}
        </button>
      </form>
    </Cartao>
  );
}
