// Dados de exemplo enquanto não temos o Supabase.

export const HOJE = "2026-11-30";

export const morador = {
  nome: "Lucas",
  bloco: "B",
  apartamento: "21",
};

export type TipoEvento = "aviso" | "reuniao" | "reserva";

export type Evento = {
  data: string; // YYYY-MM-DD
  tipo: TipoEvento;
  etiqueta: string;
  titulo: string;
  detalhe: string;
};

export const proximosEventos: Evento[] = [
  {
    data: "2026-12-03",
    tipo: "aviso",
    etiqueta: "Aviso",
    titulo: "Sem água, 8h às 12h",
    detalhe: "Manutenção da caixa d'água · blocos A e B",
  },
  {
    data: "2026-12-13",
    tipo: "reserva",
    etiqueta: "Sua reserva",
    titulo: "Salão de festas",
    detalhe: "Dia inteiro · cancele até 11/12",
  },
  {
    data: "2026-12-18",
    tipo: "reuniao",
    etiqueta: "Reunião · 19h30",
    titulo: "Assembleia de fim de ano",
    detalhe: "Orçamento 2027 e pintura da fachada",
  },
];

export type Aviso = {
  id: number;
  tipo: "aviso" | "reuniao";
  titulo: string;
  corpo: string;
  publicadoEm: string; // YYYY-MM-DD
  evento?: string; // data/hora do evento, quando houver
};

export const avisos: Aviso[] = [
  {
    id: 1,
    tipo: "aviso",
    titulo: "Manutenção da caixa d'água",
    corpo: "Quinta, das 8h às 12h, sem água nos blocos A e B.",
    publicadoEm: "2026-11-30",
  },
  {
    id: 2,
    tipo: "reuniao",
    titulo: "Assembleia de fim de ano",
    corpo: "Pauta: orçamento 2027 e pintura da fachada. No salão de festas.",
    publicadoEm: "2026-11-28",
    evento: "18 dez · 19h30",
  },
  {
    id: 3,
    tipo: "aviso",
    titulo: "Coleta de recicláveis",
    corpo: "A partir de janeiro a coleta passa para as terças-feiras.",
    publicadoEm: "2026-11-24",
  },
  {
    id: 4,
    tipo: "aviso",
    titulo: "Portão da garagem",
    corpo: "O controle antigo deixa de funcionar dia 10. Retire o novo na portaria.",
    publicadoEm: "2026-11-20",
  },
];

export type StatusReclamacao = "aberta" | "em_analise" | "resolvida";

export type Reclamacao = {
  id: number;
  tipo: "reclamacao" | "sugestao";
  assunto: string;
  corpo: string;
  criadaEm: string; // YYYY-MM-DD
  status: StatusReclamacao;
  resposta?: string;
};

export const minhasReclamacoes: Reclamacao[] = [
  {
    id: 1,
    tipo: "reclamacao",
    assunto: "Lâmpada queimada na escada do bloco B",
    corpo: "A lâmpada do 2º andar está queimada há uma semana.",
    criadaEm: "2026-11-26",
    status: "em_analise",
    resposta: "Já pedimos a troca, deve ser feita até sexta.",
  },
  {
    id: 2,
    tipo: "sugestao",
    assunto: "Bicicletário coberto",
    corpo: "Sugiro colocar uma cobertura no bicicletário da garagem.",
    criadaEm: "2026-11-10",
    status: "aberta",
  },
  {
    id: 3,
    tipo: "reclamacao",
    assunto: "Barulho de obra fora do horário",
    corpo: "Obra no bloco C começando antes das 8h no sábado.",
    criadaEm: "2026-10-18",
    status: "resolvida",
    resposta: "O morador foi notificado sobre o horário de obras.",
  },
];

export const contato = {
  email: "lucas@exemplo.com",
  celular: "(11) 90000-0000",
};

// Reservas do salão: data -> de quem é
export const reservas: Record<string, "minha" | "outro"> = {
  "2026-12-05": "outro",
  "2026-12-13": "minha",
  "2026-12-20": "outro",
  "2026-12-26": "outro",
  "2026-12-31": "outro",
  "2027-01-09": "outro",
};
