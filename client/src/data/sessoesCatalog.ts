/**
 * Catálogo de sessões agendáveis com preços.
 * Ajuste name, durationMinutes e priceReais conforme sua tabela real.
 * priceReais: null = "Sob consulta"
 */
export type SessaoItem = {
  id: string;
  therapySlug?: string;
  name: string;
  durationMinutes: number;
  priceReais: number | null;
  description: string;
  featured?: boolean;
};

export const SESSOES_CATALOG: SessaoItem[] = [
  {
    id: "hipnose-eriksoniana",
    therapySlug: "hipnose-eriksoniana-avancada",
    name: "Sessão de Hipnose Eriksoniana",
    durationMinutes: 60,
    priceReais: 280,
    description: "Sessão individual com foco em reprogramação mental e objetivos pessoais.",
    featured: true,
  },
  {
    id: "hipnose-clinica",
    therapySlug: "hipnose-clinica-para-terapeutas",
    name: "Sessão de Hipnose Clínica",
    durationMinutes: 60,
    priceReais: 260,
    description: "Abordagem clínica para ansiedade, hábitos e bloqueios emocionais.",
  },
  {
    id: "reiki-usui",
    therapySlug: "reiki-usui",
    name: "Sessão de Reiki Usui",
    durationMinutes: 50,
    priceReais: 180,
    description: "Harmonização energética e relaxamento profundo.",
    featured: true,
  },
  {
    id: "cromoterapia",
    therapySlug: "cromoterapia-e-cristaloterapia",
    name: "Sessão de Cromoterapia e Cristaloterapia",
    durationMinutes: 50,
    priceReais: 200,
    description: "Equilíbrio com cores, cristais e ervas de suporte.",
  },
  {
    id: "tarot-terapeutico",
    therapySlug: "tarot-terapeutico-e-convencional",
    name: "Consulta de Tarot Terapêutico",
    durationMinutes: 60,
    priceReais: 220,
    description: "Leitura terapêutica para clareza e autoconhecimento.",
  },
  {
    id: "constelacao",
    therapySlug: "constelacao-familiar",
    name: "Sessão de Constelação Familiar",
    durationMinutes: 90,
    priceReais: 320,
    description: "Trabalho sistêmico individual para dinâmicas familiares.",
  },
  {
    id: "regressao-tvp",
    therapySlug: "regressao-terapeutica-e-tvp",
    name: "Sessão de Regressão / TVP",
    durationMinutes: 90,
    priceReais: 300,
    description: "Regressão terapêutica e terapia de vidas passadas.",
  },
  {
    id: "terapia-floral",
    therapySlug: "terapia-floral",
    name: "Consulta de Terapia Floral",
    durationMinutes: 45,
    priceReais: 160,
    description: "Avaliação e indicação de florais (Bach e etéreos).",
  },
  {
    id: "eft-tft",
    therapySlug: "eft-tft-master-practitioner",
    name: "Sessão de EFT / TFT",
    durationMinutes: 50,
    priceReais: 200,
    description: "Liberação emocional com técnicas de tapping.",
  },
  {
    id: "pnl",
    therapySlug: "pnl-para-terapeutas",
    name: "Sessão com PNL",
    durationMinutes: 60,
    priceReais: 240,
    description: "Reestruturação de padrões com Programação Neurolinguística.",
  },
  {
    id: "pets",
    therapySlug: "terapias-holisticas-para-pets",
    name: "Sessão Holística para Pets",
    durationMinutes: 45,
    priceReais: 150,
    description: "Reiki, florais ou cromoterapia voltados a animais.",
  },
  {
    id: "outras",
    name: "Outras terapias",
    durationMinutes: 60,
    priceReais: null,
    description: "Modalidades do catálogo sob consulta — valores e duração a combinar.",
  },
];

export function formatPriceReais(price: number | null): string {
  if (price === null) return "Sob consulta";
  return price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function getSessaoById(id: string | undefined): SessaoItem | undefined {
  if (!id) return undefined;
  return SESSOES_CATALOG.find((s) => s.id === id);
}

export function getSessaoByTherapySlug(slug: string | undefined): SessaoItem | undefined {
  if (!slug) return undefined;
  return SESSOES_CATALOG.find((s) => s.therapySlug === slug);
}

export function getSessoesOrdered(): SessaoItem[] {
  return [...SESSOES_CATALOG].sort((a, b) => {
    if (Boolean(a.featured) !== Boolean(b.featured)) return a.featured ? -1 : 1;
    if (a.priceReais === null && b.priceReais !== null) return 1;
    if (a.priceReais !== null && b.priceReais === null) return -1;
    return a.name.localeCompare(b.name, "pt-BR");
  });
}
