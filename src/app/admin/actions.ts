"use server";

import { revalidatePath } from "next/cache";
import { obterAdmin } from "@/lib/sessao";

export type Estado = { ok?: string; erro?: string } | undefined;

function erroDe(error: { code?: string; message?: string }) {
  console.error("[admin]", JSON.stringify({ code: error.code, message: error.message }));
  if (error.message?.includes("próprio acesso de admin")) return "Você não pode remover seu próprio acesso de admin.";
  return "Não deu para salvar.";
}

/** Torna síndico (com cargo) ou volta a morador. */
export async function salvarPapel(_: Estado, f: FormData): Promise<Estado> {
  const { supabase } = await obterAdmin();
  const sindico = f.get("sindico") === "on";
  const cargo = String(f.get("cargo") ?? "").trim().slice(0, 40);

  const { error } = await supabase
    .from("perfis")
    .update({ papel: sindico ? "sindico" : "morador", cargo: sindico ? cargo || null : null })
    .eq("id", String(f.get("id")));
  if (error) return { erro: erroDe(error) };

  revalidatePath("/", "layout");
  return { ok: "Salvo." };
}

export async function salvarAdmin(_: Estado, f: FormData): Promise<Estado> {
  const { supabase, user } = await obterAdmin();
  const alvo = String(f.get("id"));
  const admin = f.get("admin") === "sim";
  if (alvo === user.id && !admin) return { erro: "Você não pode remover seu próprio acesso de admin." };

  const { error } = await supabase.from("perfis").update({ admin }).eq("id", alvo);
  if (error) return { erro: erroDe(error) };

  revalidatePath("/", "layout");
  return { ok: admin ? "Agora é admin." : "Admin removido." };
}
