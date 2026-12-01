"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const itens = [
  {
    href: "/",
    label: "Início",
    icone: <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  },
  {
    href: "/reservas",
    label: "Reservas",
    icone: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M3 10h18M8 3v4M16 3v4" />
      </>
    ),
  },
  {
    href: "/avisos",
    label: "Avisos",
    icone: (
      <>
        <path d="M4 10v4h3l6 4V6L7 10H4z" />
        <path d="M17 9a4 4 0 0 1 0 6" />
      </>
    ),
  },
  {
    href: "/perfil",
    label: "Perfil",
    icone: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
      </>
    ),
  },
];

export function MenuFlutuante() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Menu principal"
      className="fixed bottom-[max(1.75rem,env(safe-area-inset-bottom))] left-1/2 z-10 flex -translate-x-1/2 gap-1 rounded-full border border-border bg-surface p-1.5 shadow-lg shadow-black/40"
    >
      {itens.map((item) => {
        const ativo =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href) ||
              (item.href === "/perfil" && pathname.startsWith("/reclamacoes"));
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-label={item.label}
            aria-current={ativo ? "page" : undefined}
            className={`flex h-11 w-13 items-center justify-center rounded-full transition-colors ${
              ativo ? "bg-accent text-background" : "text-muted hover:text-foreground"
            }`}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {item.icone}
            </svg>
          </Link>
        );
      })}
    </nav>
  );
}
