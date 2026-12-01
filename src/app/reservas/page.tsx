import Link from "next/link";
import { MenuFlutuante } from "@/components/MenuFlutuante";
import { CalendarioReserva } from "./CalendarioReserva";

export default function Reservas() {
  return (
    <>
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-5 px-5 pt-8 pb-32">
        <header className="flex flex-col gap-1.5">
          <Link href="/" className="text-sm font-semibold text-accent hover:text-accent-hover">
            ← Início
          </Link>
          <h1 className="font-display text-[32px] font-bold">Salão de festas</h1>
        </header>
        <CalendarioReserva />
      </main>
      <MenuFlutuante />
    </>
  );
}
