"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { obterSessao } from "@/lib/sessao";

export type EstadoReclamacao = { erro?: string } | undefined;

export async function criarReclamacao(_: EstadoReclamacao, form: FormData): Promise<EstadoReclamacao> {
  const tipo = form.get("tipo") === "sugestao" ? "sugestao" : "reclamacao";
  const assunto = String(form.get("assunto") ?? "").trim().slice(0, 120);
  const corpo = String(form.get("corpo") ?? "").trim().slice(0, 4000);
  if (!assunto || !corpo) return { erro: "Preencha o assunto e os detalhes." };

  const { supabase, user } = await obterSessao();
  const { error } = await supabase.from("reclamacoes").insert({ tipo, assunto, corpo, morador_id: user.id });
  if (error) return { erro: "Não deu para enviar. Tente de novo." };

  revalidatePath("/reclamacoes");
  revalidatePath("/perfil");
  redirect("/reclamacoes");
}
