"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { criarClienteServidor } from "@/lib/supabase/server";

export type EstadoForm = { erro?: string; ok?: string } | undefined;

function traduzir(msg: string) {
  if (/invalid login credentials/i.test(msg)) return "E-mail ou senha incorretos.";
  if (/email not confirmed/i.test(msg)) return "Confirme seu e-mail antes de entrar (veja sua caixa de entrada).";
  if (/already registered/i.test(msg)) return "Esse e-mail já tem cadastro. Tente entrar.";
  if (/password should be at least/i.test(msg)) return "A senha precisa ter pelo menos 6 caracteres.";
  if (/rate limit/i.test(msg)) return "Muitas tentativas. Espere um pouco e tente de novo.";
  return "Algo deu errado. Tente de novo.";
}

export async function entrar(_: EstadoForm, form: FormData): Promise<EstadoForm> {
  const supabase = await criarClienteServidor();
  const { error } = await supabase.auth.signInWithPassword({
    email: String(form.get("email") ?? "").trim(),
    password: String(form.get("senha") ?? ""),
  });
  if (error) {
    console.error("[entrar]", JSON.stringify({ code: error.code, status: error.status, message: error.message }));
    return { erro: traduzir(error.message) };
  }
  redirect("/");
}

export async function cadastrar(_: EstadoForm, form: FormData): Promise<EstadoForm> {
  const supabase = await criarClienteServidor();
  const origem = (await headers()).get("origin") ?? "";
  const { data, error } = await supabase.auth.signUp({
    email: String(form.get("email") ?? "").trim(),
    password: String(form.get("senha") ?? ""),
    options: {
      data: { nome: String(form.get("nome") ?? "").trim() },
      emailRedirectTo: `${origem}/auth/callback`,
    },
  });
  if (error) {
    console.error("[cadastrar]", JSON.stringify({ code: error.code, status: error.status, message: error.message }));
    return { erro: traduzir(error.message) };
  }
  if (data.session) redirect("/");
  return { ok: "Quase lá! Enviamos um link de confirmação para o seu e-mail." };
}

export async function sair() {
  const supabase = await criarClienteServidor();
  await supabase.auth.signOut();
  redirect("/login");
}
