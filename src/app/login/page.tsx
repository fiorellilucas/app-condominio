import Link from "next/link";
import { FormAuth } from "./FormAuth";

export default function Login() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-10 px-6 py-12">
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-[34px] leading-tight font-bold">
          Bem-vindo
          <br />
          de volta.
        </h1>
        <p className="text-muted">Entre com sua conta de morador.</p>
      </header>
      <FormAuth modo="entrar" />
      <p className="text-center text-sm text-muted">
        Primeira vez aqui?{" "}
        <Link href="/cadastro" className="font-semibold text-accent hover:text-accent-hover">
          Criar conta
        </Link>
      </p>
    </main>
  );
}
