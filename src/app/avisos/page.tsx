import { Suspense } from "react";
import { Carregando } from "@/components/Carregando";
import { MenuFlutuante } from "@/components/MenuFlutuante";
import { diaMesCurto, horaEmBrasilia, isoEmBrasilia } from "@/lib/datas";
import { obterSessao } from "@/lib/sessao";
import { ListaAvisos, type AvisoItem } from "./ListaAvisos";

export default function Avisos() {
  return (
    <>
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-5 px-5 pt-8 pb-32">
        <h1 className="font-display text-[32px] font-bold">Avisos</h1>
        <Suspense fallback={<Carregando linhas={4} />}>
          <Lista />
        </Suspense>
      </main>
      <MenuFlutuante />
    </>
  );
}

async function Lista() {
  const { supabase } = await obterSessao();
  const { data } = await supabase
    .from("avisos")
    .select("id, tipo, titulo, corpo, evento_em, publicado_em")
    .order("publicado_em", { ascending: false })
    .limit(50);

  const hoje = isoEmBrasilia();
  const avisos: AvisoItem[] = (data ?? []).map((a) => {
    const publicado = isoEmBrasilia(a.publicado_em);
    const quando = a.evento_em
      ? `${diaMesCurto(isoEmBrasilia(a.evento_em))} · ${horaEmBrasilia(a.evento_em)}`
      : publicado === hoje
        ? "Hoje"
        : diaMesCurto(publicado);
    return { id: a.id, tipo: a.tipo, titulo: a.titulo, corpo: a.corpo, quando };
  });

  return <ListaAvisos avisos={avisos} />;
}
