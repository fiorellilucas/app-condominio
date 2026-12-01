import Link from "next/link";
import { Suspense } from "react";
import { Carregando } from "@/components/Carregando";
import { MenuFlutuante } from "@/components/MenuFlutuante";
import {
  DIAS,
  DIAS_CURTOS,
  MESES,
  horaAgoraBrasilia,
  horaEmBrasilia,
  isoEmBrasilia,
  parseData,
} from "@/lib/datas";
import { obterSessao, primeiroNome } from "@/lib/sessao";

type Evento = {
  chave: string;
  data: string;
  tipo: "aviso" | "reuniao" | "reserva";
  etiqueta: string;
  titulo: string;
  detalhe: string;
};

export default function Inicio() {
  return (
    <>
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-7 px-6 pt-8 pb-32">
        <Suspense
          fallback={
            <>
              <div className="h-24 w-48 animate-pulse rounded-2xl bg-surface" />
              <Carregando />
            </>
          }
        >
          <Conteudo />
        </Suspense>

        <Atalho href="/reservas" texto="Reservar o salão" cor="text-accent" icone={<path d="M5 12h14M13 6l6 6-6 6" />} />
        <Atalho
          href="/reclamacoes/nova"
          texto="Reclamação ou sugestão"
          cor="text-mint"
          icone={<path d="M4 5h16v11H9l-5 4z" />}
          className="-mt-4"
        />
      </main>
      <MenuFlutuante />
    </>
  );
}

async function Conteudo() {
  const { supabase, user, perfil } = await obterSessao();
  const hoje = isoEmBrasilia();

  const [{ data: reservas }, { data: avisos }] = await Promise.all([
    supabase.from("reservas").select("id, data").eq("morador_id", user.id).gte("data", hoje).order("data"),
    supabase
      .from("avisos")
      .select("id, tipo, titulo, corpo, evento_em")
      .gte("evento_em", new Date().toISOString())
      .order("evento_em")
      .limit(5),
  ]);

  const eventos: Evento[] = [
    ...(reservas ?? []).map((r) => ({
      chave: `r${r.id}`,
      data: r.data as string,
      tipo: "reserva" as const,
      etiqueta: "Sua reserva",
      titulo: "Salão de festas",
      detalhe: "Dia inteiro",
    })),
    ...(avisos ?? []).map((a) => ({
      chave: `a${a.id}`,
      data: isoEmBrasilia(a.evento_em),
      tipo: a.tipo as "aviso" | "reuniao",
      etiqueta: `${a.tipo === "reuniao" ? "Reunião" : "Aviso"} · ${horaEmBrasilia(a.evento_em)}`,
      titulo: a.titulo as string,
      detalhe: a.corpo as string,
    })),
  ]
    .sort((x, y) => x.data.localeCompare(y.data))
    .slice(0, 6);

  const h = parseData(hoje);
  const hora = horaAgoraBrasilia();
  const saudacao = hora < 12 ? "Bom dia" : hora < 18 ? "Boa tarde" : "Boa noite";

  return (
    <>
      <header className="flex flex-col gap-1.5">
        <span className="text-sm text-muted first-letter:uppercase">
          {`${DIAS[h.getDay()]}, ${h.getDate()} de ${MESES[h.getMonth()]}`}
        </span>
        <h1 className="font-display text-[34px] leading-tight font-bold">
          {saudacao},
          <br />
          {primeiroNome(perfil)}.
        </h1>
      </header>

      <section aria-labelledby="proximos" className="flex flex-col">
        <h2 id="proximos" className="pb-2 text-xs font-semibold tracking-widest text-muted uppercase">
          Próximos dias
        </h2>
        {eventos.length === 0 ? (
          <p className="border-b border-divider py-4 text-sm text-muted">
            Nada marcado por enquanto. Avisos com data e suas reservas aparecem aqui.
          </p>
        ) : (
          <ul>
            {eventos.map((ev) => {
              const d = parseData(ev.data);
              const minha = ev.tipo === "reserva";
              return (
                <li key={ev.chave} className="flex gap-4 border-b border-divider py-4">
                  <div className="flex w-12 shrink-0 flex-col items-center">
                    <span className="text-xs text-muted">{DIAS_CURTOS[d.getDay()]}</span>
                    <span className={`font-display text-2xl font-bold ${minha ? "text-mint" : ""}`}>
                      {String(d.getDate()).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className={`text-xs font-semibold ${minha ? "text-mint" : "text-accent"}`}>
                      {ev.etiqueta}
                    </span>
                    <span className="font-semibold">{ev.titulo}</span>
                    {ev.detalhe && <span className="line-clamp-2 text-sm text-muted">{ev.detalhe}</span>}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}

function Atalho({
  href,
  texto,
  cor,
  icone,
  className = "",
}: {
  href: string;
  texto: string;
  cor: string;
  icone: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`flex items-center justify-between rounded-2xl border border-border px-5 py-[18px] font-semibold transition-colors hover:bg-surface ${className}`}
    >
      {texto}
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className={cor}
        aria-hidden="true"
      >
        {icone}
      </svg>
    </Link>
  );
}
