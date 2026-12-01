export const DIAS_CURTOS = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];
export const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
export const MESES = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
];

export const FUSO = "America/Sao_Paulo";

/** "YYYY-MM-DD" -> Date local (sem fuso). */
export function parseData(iso: string) {
  const [a, m, d] = iso.split("-").map(Number);
  return new Date(a, m - 1, d);
}

export function isoData(a: number, m: number, d: number) {
  return `${a}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

export function capitalizar(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Data (YYYY-MM-DD) de um instante, no horário de Brasília. */
export function isoEmBrasilia(instante: Date | string = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: FUSO }).format(new Date(instante));
}

/** Hora "19h30" / "8h" de um instante, no horário de Brasília. */
export function horaEmBrasilia(instante: Date | string) {
  const p = new Intl.DateTimeFormat("pt-BR", {
    timeZone: FUSO,
    hour: "numeric",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(instante));
  const h = p.find((x) => x.type === "hour")?.value ?? "";
  const m = p.find((x) => x.type === "minute")?.value ?? "00";
  return m === "00" ? `${Number(h)}h` : `${Number(h)}h${m}`;
}

/** Hora cheia (0–23) agora em Brasília. */
export function horaAgoraBrasilia() {
  return Number(
    new Intl.DateTimeFormat("en-US", { timeZone: FUSO, hour: "numeric", hourCycle: "h23" }).format(new Date()),
  );
}

/** "24 nov" */
export function diaMesCurto(iso: string) {
  const d = parseData(iso);
  return `${d.getDate()} ${MESES[d.getMonth()].slice(0, 3)}`;
}
