// Peças visuais compartilhadas do painel do síndico.

export const campo =
  "w-full rounded-2xl border border-border bg-surface-2 px-4 text-base text-foreground placeholder:text-muted focus:border-accent focus:outline-none";

export const botaoPrimario =
  "h-12 rounded-2xl bg-accent px-5 font-bold text-background transition-colors hover:bg-accent-hover disabled:opacity-50";

export const botaoPerigo =
  "h-10 rounded-xl border border-border px-4 text-sm font-semibold text-[#ff8a8a] transition-colors hover:bg-surface-2";

export function Cartao({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 ${className}`}>{children}</div>
  );
}

export function Vazio({ children }: { children: React.ReactNode }) {
  return <p className="rounded-2xl border border-border bg-surface p-5 text-sm text-muted">{children}</p>;
}

export function Rotulo({ texto, children }: { texto: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-2 text-sm font-semibold">
      {texto}
      {children}
    </label>
  );
}
