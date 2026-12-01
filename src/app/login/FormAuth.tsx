"use client";

import { useActionState } from "react";
import { cadastrar, entrar, type EstadoForm } from "./actions";

const campo =
  "h-13 w-full rounded-2xl border border-border bg-surface px-4 text-base text-foreground placeholder:text-muted focus:border-accent focus:outline-none";

export function FormAuth({ modo }: { modo: "entrar" | "cadastrar" }) {
  const [estado, acao, enviando] = useActionState<EstadoForm, FormData>(
    modo === "entrar" ? entrar : cadastrar,
    undefined,
  );

  if (estado?.ok) {
    return (
      <p role="status" className="rounded-2xl border border-border bg-surface p-5 text-muted-2">
        {estado.ok}
      </p>
    );
  }

  return (
    <form action={acao} className="flex flex-col gap-4">
      {modo === "cadastrar" && (
        <label className="flex flex-col gap-2 text-sm font-semibold">
          Nome
          <input name="nome" required autoComplete="name" placeholder="Como os vizinhos te conhecem" className={campo} />
        </label>
      )}
      <label className="flex flex-col gap-2 text-sm font-semibold">
        E-mail
        <input name="email" type="email" required autoComplete="email" placeholder="voce@email.com" className={campo} />
      </label>
      <label className="flex flex-col gap-2 text-sm font-semibold">
        Senha
        <input
          name="senha"
          type="password"
          required
          minLength={6}
          autoComplete={modo === "entrar" ? "current-password" : "new-password"}
          className={campo}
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
        className="mt-2 h-13 rounded-2xl bg-accent font-bold text-background transition-colors hover:bg-accent-hover disabled:opacity-50"
      >
        {enviando ? "Aguarde…" : modo === "entrar" ? "Entrar" : "Criar conta"}
      </button>
    </form>
  );
}
