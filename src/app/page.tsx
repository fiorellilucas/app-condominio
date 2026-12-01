import Link from "next/link";
import { MenuFlutuante } from "@/components/MenuFlutuante";
import { DIAS, DIAS_CURTOS, MESES, parseData } from "@/lib/datas";
import { HOJE, morador, proximosEventos, type TipoEvento } from "@/lib/mock";

const corEtiqueta: Record<TipoEvento, string> = {
  aviso: "text-accent",
  reuniao: "text-accent",
  reserva: "text-mint",
};

export default function Inicio() {
  const hoje = parseData(HOJE);
  const dataHoje = `${DIAS[hoje.getDay()]}, ${hoje.getDate()} de ${MESES[hoje.getMonth()]}`;

  return (
    <>
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-7 px-6 pt-8 pb-32">
        <header className="flex flex-col gap-1.5">
          <span className="text-sm text-muted first-letter:uppercase">{dataHoje}</span>
          <h1 className="font-display text-[34px] leading-tight font-bold">
            Bom dia,
            <br />
            {morador.nome}.
          </h1>
        </header>

        <section aria-labelledby="proximos" className="flex flex-col">
          <h2
            id="proximos"
            className="pb-2 text-xs font-semibold tracking-widest text-muted uppercase"
          >
            Próximos dias
          </h2>
          <ul>
            {proximosEventos.map((ev) => {
              const d = parseData(ev.data);
              const minha = ev.tipo === "reserva";
              return (
                <li key={ev.data + ev.titulo} className="flex gap-4 border-b border-divider py-4">
                  <div className="flex w-12 shrink-0 flex-col items-center">
                    <span className="text-xs text-muted">{DIAS_CURTOS[d.getDay()]}</span>
                    <span
                      className={`font-display text-2xl font-bold ${minha ? "text-mint" : ""}`}
                    >
                      {String(d.getDate()).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-1">
                    <span className={`text-xs font-semibold ${corEtiqueta[ev.tipo]}`}>
                      {ev.etiqueta}
                    </span>
                    <span className="font-semibold">{ev.titulo}</span>
                    <span className="text-sm text-muted">{ev.detalhe}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <Link
          href="/reservas"
          className="flex items-center justify-between rounded-2xl border border-border px-5 py-[18px] font-semibold transition-colors hover:bg-surface"
        >
          Reservar o salão
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="text-accent"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>

        <Link
          href="/reclamacoes/nova"
          className="-mt-4 flex items-center justify-between rounded-2xl border border-border px-5 py-[18px] font-semibold transition-colors hover:bg-surface"
        >
          Reclamação ou sugestão
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="text-mint"
            aria-hidden="true"
          >
            <path d="M4 5h16v11H9l-5 4z" />
          </svg>
        </Link>
      </main>
      <MenuFlutuante />
    </>
  );
}
