import Link from "next/link";
import { Suspense } from "react";
import { Carregando } from "@/components/Carregando";
import { obterAdmin } from "@/lib/sessao";
import { ListaUsuarios } from "./ListaUsuarios";

export default function Admin() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-5 px-5 pt-8 pb-16">
      <header className="flex flex-col gap-1.5">
        <Link href="/perfil" className="text-sm font-semibold text-accent hover:text-accent-hover">
          ← Perfil
        </Link>
        <h1 className="font-display text-[32px] font-bold">Administração</h1>
        <p className="text-sm text-muted">
          Defina quem é síndico (e o cargo de cada um) e quem tem acesso a esta tela.
        </p>
      </header>
      <Suspense fallback={<Carregando linhas={4} />}>
        <Conteudo />
      </Suspense>
    </main>
  );
}

async function Conteudo() {
  const { supabase, user } = await obterAdmin();
  const { data } = await supabase
    .from("perfis")
    .select("id, nome, bloco, apartamento, papel, cargo, admin")
    .order("nome");

  return <ListaUsuarios usuarios={data ?? []} meuId={user.id} />;
}
