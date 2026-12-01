import { Suspense } from "react";
import { Carregando } from "@/components/Carregando";
import { obterSindico } from "@/lib/sessao";
import { Vazio } from "../ui";
import { FormMorador } from "./FormMorador";

export default function MoradoresSindico() {
  return (
    <>
      <p className="text-sm text-muted">
        Moradores se cadastram pelo app. Aqui você confirma bloco e apartamento. Quem é síndico é definido pela administração.
      </p>
      <Suspense fallback={<Carregando />}>
        <Lista />
      </Suspense>
    </>
  );
}

async function Lista() {
  const { supabase, user } = await obterSindico();
  const { data } = await supabase
    .from("perfis")
    .select("id, nome, bloco, apartamento, celular, papel, cargo, criado_em")
    .order("criado_em", { ascending: false });

  if (!data?.length) return <Vazio>Nenhum morador cadastrado.</Vazio>;

  // Sem unidade primeiro (precisam de atenção)
  const lista = [...data].sort(
    (a, b) => Number(Boolean(a.bloco && a.apartamento)) - Number(Boolean(b.bloco && b.apartamento)),
  );

  return (
    <ul className="flex flex-col gap-3">
      {lista.map((m) => (
        <li key={m.id}>
          <FormMorador morador={m} euMesmo={m.id === user.id} />
        </li>
      ))}
    </ul>
  );
}
