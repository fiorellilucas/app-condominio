"use server";

import { revalidatePath } from "next/cache";
import { obterSessao } from "@/lib/sessao";

export type Resultado = { ok: true; msg: string } | { ok: false; msg: string };

const DATA_VALIDA = /^\d{4}-\d{2}-\d{2}$/;

export async function reservar(data: string, concordaLimpeza: boolean): Promise<Resultado> {
  if (!DATA_VALIDA.test(data)) return { ok: false, msg: "Data inválida." };
  if (concordaLimpeza !== true) {
    return { ok: false, msg: "Para reservar, é preciso concordar em deixar o salão limpo e organizado." };
  }
  const { supabase, user } = await obterSessao();

  const { error } = await supabase.from("reservas").insert({ data, morador_id: user.id });
  if (error) {
    console.error(
      "[reservar]",
      data,
      JSON.stringify({ code: error.code, message: error.message, details: error.details, hint: error.hint }),
    );
    if (error.code === "23505") return { ok: false, msg: "Esse dia acabou de ser reservado por outra pessoa." };
    if (error.code === "23503") return { ok: false, msg: "Seu perfil ainda não foi criado. Fale com o síndico." };
    if (error.code === "42501") return { ok: false, msg: "Não é possível reservar essa data." };
    return { ok: false, msg: "Não deu para reservar. Tente de novo." };
  }

  revalidatePath("/reservas");
  revalidatePath("/");
  return { ok: true, msg: "Salão reservado!" };
}

export async function cancelar(data: string): Promise<Resultado> {
  if (!DATA_VALIDA.test(data)) return { ok: false, msg: "Data inválida." };
  const { supabase, user } = await obterSessao();

  const { data: apagadas, error } = await supabase
    .from("reservas")
    .delete()
    .eq("data", data)
    .eq("morador_id", user.id)
    .select("id");

  if (error) {
    console.error(
      "[cancelar]",
      data,
      JSON.stringify({ code: error.code, message: error.message, details: error.details, hint: error.hint }),
    );
    return { ok: false, msg: "Não deu para cancelar. Tente de novo." };
  }
  if (!apagadas?.length) {
    return { ok: false, msg: "Só dá para cancelar até 2 dias antes. Fale com o síndico." };
  }

  revalidatePath("/reservas");
  revalidatePath("/");
  return { ok: true, msg: "Reserva cancelada." };
}
