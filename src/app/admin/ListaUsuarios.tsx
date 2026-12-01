"use client";

import { useActionState, useState } from "react";
import { salvarAdmin, salvarPapel, type Estado } from "./actions";

type Usuario = {
  id: string;
  nome: string;
  bloco: string | null;
  apartamento: string | null;
  papel: string;
  cargo: string | null;
  admin: boolean;
};

const campo =
  "h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none";

const CARGOS = ["Síndico", "Subsíndico", "Conselheiro"];

export function ListaUsuarios({ usuarios, meuId }: { usuarios: Usuario[]; meuId: string }) {
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState<"todos" | "sindicos" | "admins">("todos");

  const termo = busca.trim().toLowerCase();
  const lista = usuarios
    .filter((u) => filtro === "todos" || (filtro === "sindicos" ? u.papel === "sindico" : u.admin))
    .filter(
      (u) =>
        !termo ||
        u.nome.toLowerCase().includes(termo) ||
        `${u.bloco ?? ""}${u.apartamento ?? ""}`.toLowerCase().includes(termo.replace(/\s/g, "")),
    );

  const nSindicos = usuarios.filter((u) => u.papel === "sindico").length;
  const nAdmins = usuarios.filter((u) => u.admin).length;

  return (
    <>
      <label className="sr-only" htmlFor="busca">
        Buscar
      </label>
      <input
        id="busca"
        type="search"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        placeholder="Buscar por nome ou unidade (ex.: B21)"
        className={`${campo} h-12 rounded-2xl px-4 text-base`}
      />

      <div className="flex gap-2" role="group" aria-label="Filtrar">
        {(
          [
            ["todos", `Todos (${usuarios.length})`],
            ["sindicos", `Síndicos (${nSindicos})`],
            ["admins", `Admins (${nAdmins})`],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setFiltro(id)}
            aria-pressed={filtro === id}
            className={`h-10 rounded-full px-3.5 text-sm font-semibold whitespace-nowrap ${
              filtro === id ? "bg-accent text-background" : "border border-border text-muted-2"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <datalist id="cargos">
        {CARGOS.map((c) => (
          <option key={c} value={c} />
        ))}
      </datalist>

      {lista.length === 0 ? (
        <p className="rounded-2xl border border-border bg-surface p-5 text-sm text-muted">Ninguém encontrado.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {lista.map((u) => (
            <li key={u.id}>
              <CartaoUsuario u={u} euMesmo={u.id === meuId} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function CartaoUsuario({ u, euMesmo }: { u: Usuario; euMesmo: boolean }) {
  const [sindico, setSindico] = useState(u.papel === "sindico");
  const [estadoPapel, acaoPapel, salvandoPapel] = useActionState<Estado, FormData>(salvarPapel, undefined);
  const [estadoAdmin, acaoAdmin, salvandoAdmin] = useActionState<Estado, FormData>(salvarAdmin, undefined);
  const msg = estadoPapel ?? estadoAdmin;

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-col">
          <span className="truncate font-semibold">
            {u.nome || "Sem nome"}
            {euMesmo && <span className="ml-2 text-xs text-muted">(você)</span>}
          </span>
          <span className="text-xs text-muted">
            {u.bloco && u.apartamento ? `Bloco ${u.bloco} · Apto ${u.apartamento}` : "Sem unidade"}
          </span>
        </div>
        <div className="flex shrink-0 gap-1.5">
          {u.papel === "sindico" && (
            <span className="rounded-md bg-mint-soft px-2 py-0.5 text-[11px] font-bold text-mint-text uppercase">
              {u.cargo || "Síndico"}
            </span>
          )}
          {u.admin && (
            <span className="rounded-md bg-accent-soft px-2 py-0.5 text-[11px] font-bold text-[#b4b5ff] uppercase">
              Admin
            </span>
          )}
        </div>
      </div>

      <form action={acaoPapel} className="flex flex-col gap-2 border-t border-divider pt-3">
        <input type="hidden" name="id" value={u.id} />
        <label className="flex cursor-pointer items-center gap-3 text-sm font-semibold">
          <input
            type="checkbox"
            name="sindico"
            checked={sindico}
            onChange={(e) => setSindico(e.target.checked)}
            className="size-5 accent-[#8b8cff]"
          />
          Faz parte da gestão (acesso ao painel do síndico)
        </label>
        <div className="flex gap-2">
          <label className="sr-only" htmlFor={`cargo-${u.id}`}>
            Cargo
          </label>
          <input
            id={`cargo-${u.id}`}
            name="cargo"
            list="cargos"
            defaultValue={u.cargo ?? ""}
            disabled={!sindico}
            placeholder="Cargo (ex.: Subsíndico)"
            className={`${campo} flex-1 disabled:opacity-40`}
          />
          <button
            type="submit"
            disabled={salvandoPapel}
            className="h-11 rounded-xl bg-accent px-4 text-sm font-bold text-background hover:bg-accent-hover disabled:opacity-50"
          >
            {salvandoPapel ? "…" : "Salvar"}
          </button>
        </div>
      </form>

      <form action={acaoAdmin} className="flex items-center justify-between gap-2 border-t border-divider pt-3">
        <input type="hidden" name="id" value={u.id} />
        <input type="hidden" name="admin" value={u.admin ? "nao" : "sim"} />
        <span className="text-sm text-muted">Acesso a esta tela de administração</span>
        <button
          type="submit"
          disabled={salvandoAdmin || (euMesmo && u.admin)}
          className={`h-10 shrink-0 rounded-xl border border-border px-3 text-sm font-semibold disabled:opacity-40 ${
            u.admin ? "text-[#ff8a8a]" : "text-accent"
          }`}
        >
          {u.admin ? "Remover admin" : "Tornar admin"}
        </button>
      </form>

      {(msg?.erro || msg?.ok) && (
        <p role="status" className={`text-xs font-semibold ${msg.erro ? "text-[#ff8a8a]" : "text-mint-text"}`}>
          {msg.erro ?? msg.ok}
        </p>
      )}
    </div>
  );
}
