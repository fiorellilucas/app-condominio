import { Suspense } from "react";
import { Carregando } from "@/components/Carregando";
import { diaMesCurto, horaEmBrasilia, isoEmBrasilia } from "@/lib/datas";
import { obterSindico } from "@/lib/sessao";
import { apagarAviso } from "../actions";
import { Cartao, Vazio, botaoPerigo } from "../ui";
import { FormAviso } from "./FormAviso";

export default function AvisosSindico() {
  return (
    <>
      <FormAviso />
      <h2 className="pt-2 text-xs font-semibold tracking-widest text-muted uppercase">Publicados</h2>
      <Suspense fallback={<Carregando />}>
        <Lista />
      </Suspense>
    </>
  );
}

async function Lista() {
  const { supabase } = await obterSindico();
  const { data } = await supabase
    .from("avisos")
    .select("id, tipo, titulo, corpo, evento_em, publicado_em")
    .order("publicado_em", { ascending: false })
    .limit(50);

  if (!data?.length) return <Vazio>Nenhum aviso publicado ainda.</Vazio>;

  return (
    <ul className="flex flex-col gap-3">
      {data.map((a) => (
        <li key={a.id}>
          <Cartao>
            <div className="flex items-center justify-between gap-2 text-xs text-muted">
              <span className="font-bold tracking-wide uppercase">{a.tipo === "reuniao" ? "Reunião" : "Aviso"}</span>
              <span>
                {a.evento_em
                  ? `Evento ${diaMesCurto(isoEmBrasilia(a.evento_em))} · ${horaEmBrasilia(a.evento_em)}`
                  : `Publicado ${diaMesCurto(isoEmBrasilia(a.publicado_em))}`}
              </span>
            </div>
            <h3 className="font-semibold">{a.titulo}</h3>
            {a.corpo && <p className="line-clamp-3 text-sm whitespace-pre-line text-muted-2">{a.corpo}</p>}
            <form action={apagarAviso} className="self-end">
              <input type="hidden" name="id" value={a.id} />
              <button className={botaoPerigo}>Apagar</button>
            </form>
          </Cartao>
        </li>
      ))}
    </ul>
  );
}
