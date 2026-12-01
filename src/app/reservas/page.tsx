import Link from "next/link";
import { Suspense } from "react";
import { Carregando } from "@/components/Carregando";
import { MenuFlutuante } from "@/components/MenuFlutuante";
import { isoEmBrasilia } from "@/lib/datas";
import { obterSessao } from "@/lib/sessao";
import { CalendarioReserva, type ReservaDia } from "./CalendarioReserva";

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
  const reservas: Record<string, ReservaDia> = {};

  // Com nome e unidade (migração 0005); se a função ainda não existir, cai no básico.
  const { data: comNomes, error } = await supabase.rpc("reservas_do_salao", { desde: hoje });
  if (!error && comNomes) {
    for (const r of comNomes as {
      data: string;
      minha: boolean;
      primeiro_nome: string | null;
      bloco: string | null;
      apartamento: string | null;
    }[]) {
      const unidade =
        r.bloco && r.apartamento
          ? `Bloco ${r.bloco}, apto ${r.apartamento}`
          : r.apartamento
            ? `Apto ${r.apartamento}`
            : r.bloco
              ? `Bloco ${r.bloco}`
              : null;
      reservas[r.data] = { minha: r.minha, nome: r.primeiro_nome, unidade, comDetalhes: true };
    }
  } else {
    const { data } = await supabase.from("reservas").select("data, morador_id").gte("data", hoje);
    for (const r of data ?? []) reservas[r.data as string] = {
        minha: r.morador_id === user.id,
        nome: null,
        unidade: null,
        comDetalhes: false,
      };
  }

  return <CalendarioReserva hoje={hoje} reservas={reservas} />;
}
