import Link from "next/link";
import { Suspense } from "react";
import { Carregando } from "@/components/Carregando";
import { MenuFlutuante } from "@/components/MenuFlutuante";
import { isoEmBrasilia } from "@/lib/datas";
import { obterSessao } from "@/lib/sessao";
import { CalendarioReserva } from "./CalendarioReserva";

export default function Reservas() {
  return (
    <>
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-5 px-5 pt-8 pb-32">
        <header className="flex flex-col gap-1.5">
          <Link href="/" className="text-sm font-semibold text-accent hover:text-accent-hover">
            ← Início
          </Link>
          <h1 className="font-display text-[32px] font-bold">Salão de festas</h1>
        </header>
        <Suspense fallback={<Carregando linhas={2} />}>
          <Calendario />
        </Suspense>
      </main>
      <MenuFlutuante />
    </>
  );
}

async function Calendario() {
  const { supabase, user } = await obterSessao();
  const hoje = isoEmBrasilia();
  const { data } = await supabase.from("reservas").select("data, morador_id").gte("data", hoje);

  const reservas: Record<string, "minha" | "outro"> = {};
  for (const r of data ?? []) reservas[r.data as string] = r.morador_id === user.id ? "minha" : "outro";

  return <CalendarioReserva hoje={hoje} reservas={reservas} />;
}
