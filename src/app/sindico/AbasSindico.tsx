"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const abas = [
  { href: "/sindico", label: "Resumo" },
  { href: "/sindico/avisos", label: "Avisos" },
  { href: "/sindico/reclamacoes", label: "Reclamações" },
  { href: "/sindico/moradores", label: "Moradores" },
  { href: "/sindico/reservas", label: "Reservas" },
];

export function AbasSindico() {
  const pathname = usePathname();
  return (
    <nav aria-label="Seções do painel" className="-mx-5 overflow-x-auto px-5">
      <ul className="flex w-max gap-2">
        {abas.map((a) => {
          const ativo = a.href === "/sindico" ? pathname === a.href : pathname.startsWith(a.href);
          return (
            <li key={a.href}>
              <Link
                href={a.href}
                aria-current={ativo ? "page" : undefined}
                className={`flex h-10 items-center rounded-full px-4 text-sm font-semibold whitespace-nowrap transition-colors ${
                  ativo ? "bg-accent text-background" : "border border-border text-muted-2 hover:text-foreground"
                }`}
              >
                {a.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
