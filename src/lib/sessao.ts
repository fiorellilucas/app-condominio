import "server-only";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { criarClienteServidor } from "@/lib/supabase/server";

export type Perfil = {
  nome: string;
  bloco: string | null;
  apartamento: string | null;
  celular: string | null;
  papel: "morador" | "sindico";
};

/** Usuário logado + perfil. Redireciona para /login se não houver sessão. */
export const obterSessao = cache(async () => {
  // Tudo que depende da sessão é por request (nunca pré-renderizado)
  await connection();
  const supabase = await criarClienteServidor();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data } = await supabase
    .from("perfis")
    .select("nome, bloco, apartamento, celular, papel")
    .eq("id", user.id)
    .single();

  const perfil: Perfil = data ?? {
    nome: "",
    bloco: null,
    apartamento: null,
    celular: null,
    papel: "morador",
  };
  return { supabase, user, perfil };
});

/** Igual a obterSessao, mas só deixa passar o síndico (os outros voltam ao Início). */
export async function obterSindico() {
  const sessao = await obterSessao();
  if (sessao.perfil.papel !== "sindico") redirect("/");
  return sessao;
}

export function unidade(p: Perfil) {
  return p.bloco && p.apartamento
    ? `Bloco ${p.bloco} · Apto ${p.apartamento}`
    : "Unidade a confirmar pelo síndico";
}

export function primeiroNome(p: Perfil) {
  return p.nome.trim().split(/\s+/)[0] || "morador";
}
