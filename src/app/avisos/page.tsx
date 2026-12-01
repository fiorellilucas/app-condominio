import { MenuFlutuante } from "@/components/MenuFlutuante";
import { ListaAvisos } from "./ListaAvisos";

export default function Avisos() {
  return (
    <>
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-5 px-5 pt-8 pb-32">
        <h1 className="font-display text-[32px] font-bold">Avisos</h1>
        <ListaAvisos />
      </main>
      <MenuFlutuante />
    </>
  );
}
