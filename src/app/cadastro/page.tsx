import Link from "next/link";
import { FormAuth } from "../login/FormAuth";

export default function Cadastro() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-10 px-6 py-12">
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-[34px] leading-tight font-bold">Criar conta</h1>
        <p className="text-muted">
          Depois do cadastro, o síndico confirma seu bloco e apartamento.
        </p>
      </header>
      <FormAuth modo="cadastrar" />
      <p className="text-center text-sm text-muted">
        Já tem conta?{" "}
        <Link href="/login" className="font-semibold text-accent hover:text-accent-hover">
          Entrar
        </Link>
      </p>
    </main>
  );
}
