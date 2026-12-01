import Link from "next/link";
import { FormReclamacao } from "./FormReclamacao";

export default function NovaReclamacao() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-5 px-5 pt-8 pb-10">
      <header className="flex flex-col gap-1.5">
        <Link href="/reclamacoes" className="text-sm font-semibold text-accent hover:text-accent-hover">
          ← Voltar
        </Link>
        <h1 className="font-display text-[32px] font-bold">Nova mensagem</h1>
        <p className="text-sm text-muted">Vai direto para o síndico. Você acompanha a resposta por aqui.</p>
      </header>
      <FormReclamacao />
    </main>
  );
}
