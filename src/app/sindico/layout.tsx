import Link from "next/link";
import { AbasSindico } from "./AbasSindico";

export default function LayoutSindico({ children }: LayoutProps<"/sindico">) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-5 px-5 pt-8 pb-16">
      <header className="flex flex-col gap-1.5">
        <Link href="/perfil" className="text-sm font-semibold text-accent hover:text-accent-hover">
          ← Perfil
        </Link>
        <h1 className="font-display text-[32px] font-bold">Painel do síndico</h1>
      </header>
      <AbasSindico />
      {children}
    </main>
  );
}
