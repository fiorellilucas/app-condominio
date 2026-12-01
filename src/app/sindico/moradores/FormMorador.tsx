"use client";

import { useActionState } from "react";
import { salvarMorador, type Estado } from "../actions";
import { Cartao, campo } from "../ui";

type Morador = {
  id: string;
  nome: string;
  bloco: string | null;
  apartamento: string | null;
  celular: string | null;
  papel: string;
};

export function FormMorador({ morador: m, euMesmo }: { morador: Morador; euMesmo: boolean }) {
  const [estado, acao, enviando] = useActionState<Estado, FormData>(salvarMorador, undefined);
  const semUnidade = !(m.bloco && m.apartamento);
  const c = `${campo} h-11 text-sm`;

  return (
    <Cartao className={semUnidade ? "border-accent/50" : ""}>
      <form action={acao} className="flex flex-col gap-3">
        <input type="hidden" name="id" value={m.id} />
        <div className="flex items-center justify-between gap-2">
          <span className="font-semibold">
            {m.nome || "Sem nome"}
            {euMesmo && <span className="ml-2 text-xs text-muted">(você)</span>}
          </span>
          {semUnidade && (
            <span className="rounded-md bg-accent-soft px-2 py-0.5 text-[11px] font-bold text-[#b4b5ff] uppercase">
              Sem unidade
            </span>
          )}
        </div>

        <Campo rotulo="Nome">
          <input name="nome" defaultValue={m.nome} className={c} />
        </Campo>
        <div className="grid grid-cols-2 gap-2">
          <Campo rotulo="Bloco">
            <input name="bloco" defaultValue={m.bloco ?? ""} placeholder="Ex.: B" className={c} />
          </Campo>
          <Campo rotulo="Apartamento">
            <input name="apartamento" defaultValue={m.apartamento ?? ""} placeholder="Ex.: 21" className={c} />
          </Campo>
        </div>
        <Campo rotulo="Celular">
          <input name="celular" type="tel" defaultValue={m.celular ?? ""} className={c} />
        </Campo>
        <div className="flex items-end gap-2">
          <Campo rotulo="Papel" className="flex-1">
            <select name="papel" defaultValue={m.papel} disabled={euMesmo} className={c}>
              <option value="morador">Morador</option>
              <option value="sindico">Síndico</option>
            </select>
          </Campo>
          {euMesmo && <input type="hidden" name="papel" value="sindico" />}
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
    </Cartao>
  );
}

function Campo({ rotulo, className = "", children }: { rotulo: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={`flex flex-col gap-1.5 text-xs font-semibold text-muted ${className}`}>
      {rotulo}
      {children}
    </label>
  );
}
