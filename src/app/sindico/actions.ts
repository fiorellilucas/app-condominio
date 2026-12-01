"use server";

import { revalidatePath } from "next/cache";
import { obterSindico } from "@/lib/sessao";

export type Estado = { ok?: string; erro?: string } | undefined;

const texto = (f: FormData, k: string, max = 4000) => String(f.get(k) ?? "").trim().slice(0, max);
const id = (f: FormData) => Number(f.get("id"));

function registrar(onde: string, error: { code?: string; message?: string }) {
  console.error(`[sindico:${onde}]`, JSON.stringify({ code: error.code, message: error.message }));
}

// ---------- Avisos ----------
export async function publicarAviso(_: Estado, f: FormData): Promise<Estado> {
  const { supabase, user } = await obterSindico();
  const titulo = texto(f, "titulo", 160);
  if (!titulo) return { erro: "Dê um título ao aviso." };

  const tipo = f.get("tipo") === "reuniao" ? "reuniao" : "aviso";
  const data = texto(f, "data", 10);
  const hora = texto(f, "hora", 5) || "00:00";
  if (tipo === "reuniao" && !data) return { erro: "Reunião precisa de data." };
  // Brasil sem horário de verão: Brasília é sempre UTC-3
  const evento_em = data ? new Date(`${data}T${hora}:00-03:00`).toISOString() : null;

  const { error } = await supabase
    .from("avisos")
    .insert({ tipo, titulo, corpo: texto(f, "corpo"), evento_em, autor_id: user.id });
  if (error) {
    registrar("publicarAviso", error);
    return { erro: "Não deu para publicar. Tente de novo." };
  }
  revalidatePath("/", "layout");
  return { ok: "Publicado!" };
}

export async function apagarAviso(f: FormData) {
  const { supabase } = await obterSindico();
  const { error } = await supabase.from("avisos").delete().eq("id", id(f));
  if (error) registrar("apagarAviso", error);
  revalidatePath("/", "layout");
}

// ---------- Reclamações ----------
export async function responderReclamacao(_: Estado, f: FormData): Promise<Estado> {
  const { supabase } = await obterSindico();
  const status = String(f.get("status"));
  if (!["aberta", "em_analise", "resolvida"].includes(status)) return { erro: "Status inválido." };
  const resposta = texto(f, "resposta") || null;

  const { error } = await supabase
    .from("reclamacoes")
    .update({ status, resposta, respondida_em: resposta ? new Date().toISOString() : null })
    .eq("id", id(f));
  if (error) {
    registrar("responderReclamacao", error);
    return { erro: "Não deu para salvar." };
  }
  revalidatePath("/", "layout");
  return { ok: "Salvo." };
}

// ---------- Moradores ----------
export async function salvarMorador(_: Estado, f: FormData): Promise<Estado> {
  const { supabase, user } = await obterSindico();
  const alvo = String(f.get("id"));
  const papel = f.get("papel") === "sindico" ? "sindico" : "morador";
  if (alvo === user.id && papel !== "sindico") {
    return { erro: "Você não pode tirar seu próprio acesso de síndico." };
  }

  const { error } = await supabase
    .from("perfis")
    .update({
      nome: texto(f, "nome", 120),
      bloco: texto(f, "bloco", 20) || null,
      apartamento: texto(f, "apartamento", 20) || null,
      celular: texto(f, "celular", 30) || null,
      papel,
    })
    .eq("id", alvo);
  if (error) {
    registrar("salvarMorador", error);
    return { erro: "Não deu para salvar." };
  }
  revalidatePath("/", "layout");
  return { ok: "Salvo." };
}

// ---------- Reservas ----------
export async function cancelarReserva(f: FormData) {
  const { supabase } = await obterSindico();
  const { error } = await supabase.from("reservas").delete().eq("id", id(f));
  if (error) registrar("cancelarReserva", error);
  revalidatePath("/", "layout");
}
