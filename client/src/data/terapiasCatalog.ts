/**
 * Catálogo de terapias do portal.
 *
 * Para adicionar uma nova terapia:
 * 1. Inclua um item em THERAPIES_CATALOG com slug, name e categoryId
 * 2. A rota /terapias/:slug e a sidebar atualizam automaticamente
 * 3. Preencha description / howItWorks aqui (explicação da página)
 * 4. Opcional: conteúdo extra no admin (/admin/terapias) com o mesmo slug
 * 5. Notícias relacionadas: ao criar post no admin, escolha a terapia (therapySlug)
 */
export type TherapyCategoryId =
  | "hipnose"
  | "energeticas"
  | "oraculos"
  | "naturais"
  | "especializacoes";

export type TherapyCatalogItem = {
  slug: string;
  name: string;
  categoryId: TherapyCategoryId;
  tagline?: string;
  note?: string;
  /** Explicação principal da terapia (preencha quando quiser) */
  description?: string;
  /** Como a terapia funciona */
  howItWorks?: string;
};

export type TherapyCategory = {
  id: TherapyCategoryId;
  name: string;
};

export const THERAPY_CATEGORIES: TherapyCategory[] = [
  { id: "hipnose", name: "Hipnose e Reprogramação Mental" },
  { id: "energeticas", name: "Terapias Energéticas e Vibracionais" },
  { id: "oraculos", name: "Oráculos, Numerologia e Autoconhecimento" },
  { id: "naturais", name: "Terapias Naturais e Integrativas" },
  { id: "especializacoes", name: "Especializações Específicas" },
];

export const THERAPIES_CATALOG: TherapyCatalogItem[] = [
  // Hipnose e Reprogramação Mental
  {
    slug: "hipnose-eriksoniana-avancada",
    name: "Hipnose Eriksoniana Avançada",
    categoryId: "hipnose",
    description:
      "Abordagem hipnótica baseada no trabalho de Milton Erickson, que utiliza linguagem indireta, metáforas e recursos do inconsciente para facilitar mudanças profundas e respeitosas ao ritmo de cada pessoa.",
    howItWorks:
      "Na sessão, o terapeuta conduz um estado de relaxamento focado e trabalha sugestões alinhadas aos objetivos do cliente — reduzindo resistência e ampliando a capacidade de reorganização mental e emocional.",
  },
  {
    slug: "hipnose-classica",
    name: "Hipnose Clássica",
    categoryId: "hipnose",
    tagline: "3 formações distintas",
  },
  {
    slug: "practitioner-auto-hipnose",
    name: "Practitioner em Auto-Hipnose",
    categoryId: "hipnose",
  },
  {
    slug: "hipnose-clinica-para-terapeutas",
    name: "Hipnose Clínica para terapeutas",
    categoryId: "hipnose",
  },
  {
    slug: "pnl-para-terapeutas",
    name: "Programação Neurolinguística (PNL) para terapeutas",
    categoryId: "hipnose",
  },
  {
    slug: "eft-tft-master-practitioner",
    name: "EFT e TFT — Master Practitioner",
    categoryId: "hipnose",
    tagline: "Emotional Freedom Techniques e Thought Field Therapy",
  },
  {
    slug: "cbt-e-psicanalise",
    name: "Terapia Cognitivo-Comportamental (CBT) e Psicanálise",
    categoryId: "hipnose",
    tagline: "Estudos atuais em Psicanálise",
  },
  {
    slug: "matrix-reimprinting",
    name: "Matrix Reimprinting",
    categoryId: "hipnose",
  },
  {
    slug: "sedona-method",
    name: "Sedona Method",
    categoryId: "hipnose",
    tagline: "Técnica de liberação emocional",
  },
  {
    slug: "desbloqueios-mentais-energeticos-espirituais",
    name: "Practitioner em Desbloqueios Mentais, Energéticos e Espirituais",
    categoryId: "hipnose",
  },

  // Terapias Energéticas e Vibracionais
  {
    slug: "reiki-usui",
    name: "Reiki Usui",
    categoryId: "energeticas",
    tagline: "Níveis I, II e IIIB",
  },
  {
    slug: "reiki-karuna",
    name: "Reiki Karuna",
    categoryId: "energeticas",
    tagline: "Nível II",
  },
  {
    slug: "reiki-xamanico-estelar",
    name: "Reiki Xamânico Estelar",
    categoryId: "energeticas",
  },
  {
    slug: "cura-xamanica-estelar",
    name: "Cura Xamânica Estelar",
    categoryId: "energeticas",
  },
  {
    slug: "bioenergetica",
    name: "Bioenergética",
    categoryId: "energeticas",
  },
  {
    slug: "chama-trina",
    name: "Chama Trina",
    categoryId: "energeticas",
  },
  {
    slug: "limpeza-energetica",
    name: "Limpeza Energética",
    categoryId: "energeticas",
  },
  {
    slug: "harmonizacao-de-chakras",
    name: "Harmonização de Chakras",
    categoryId: "energeticas",
  },

  // Oráculos, Numerologia e Autoconhecimento
  {
    slug: "tarot-terapeutico-e-convencional",
    name: "Tarot Terapêutico e Tarot Convencional",
    categoryId: "oraculos",
  },
  {
    slug: "baralho-cigano-lenormand",
    name: "Baralho Cigano Lenormand",
    categoryId: "oraculos",
    tagline: "2 formações",
  },
  {
    slug: "numerologia-cabalistica",
    name: "Numerologia Cabalística",
    categoryId: "oraculos",
  },
  {
    slug: "registros-akashicos",
    name: "Registros Akáshicos",
    categoryId: "oraculos",
  },
  {
    slug: "ciganologia",
    name: "Ciganologia",
    categoryId: "oraculos",
  },
  {
    slug: "constelacao-familiar",
    name: "Constelação Familiar",
    categoryId: "oraculos",
  },
  {
    slug: "regressao-terapeutica-e-tvp",
    name: "Regressão Terapêutica e TVP",
    categoryId: "oraculos",
    tagline: "Terapia de Vidas Passadas",
  },
  {
    slug: "astrologia",
    name: "Astrologia",
    categoryId: "oraculos",
    note: "Formação concluída, porém não atuante no momento",
  },

  // Terapias Naturais e Integrativas
  {
    slug: "cromoterapia-e-cristaloterapia",
    name: "Cromoterapia e Cristaloterapia",
    categoryId: "naturais",
    tagline: "Cristais e Ervas",
  },
  {
    slug: "radiestesia-e-mesa-radionica",
    name: "Radiestesia e Mesa Radiónica",
    categoryId: "naturais",
  },
  {
    slug: "terapia-floral",
    name: "Terapia Floral",
    categoryId: "naturais",
    tagline: "Florais de Bach e Florais Etéreos",
  },
  {
    slug: "fitoterapia-elixires-e-essencias",
    name: "Fitoterapia, Elixires e Essências",
    categoryId: "naturais",
  },
  {
    slug: "auriculoterapia",
    name: "Auriculoterapia",
    categoryId: "naturais",
  },
  {
    slug: "aromaterapia",
    name: "Aromaterapia",
    categoryId: "naturais",
    note: "Formação concluída, listada como não atuante",
  },
  {
    slug: "meditacao-e-hooponopono",
    name: "Meditação e Ho'oponopono",
    categoryId: "naturais",
  },
  {
    slug: "elementos-da-natureza",
    name: "Elementos da Natureza",
    categoryId: "naturais",
  },

  // Especializações Específicas
  {
    slug: "terapias-holisticas-para-pets",
    name: "Terapias Holísticas para Pets",
    categoryId: "especializacoes",
    tagline: "Florais, Reiki e Cromoterapia Pets",
  },
  {
    slug: "gestao-empresarial-e-regulamentacao",
    name: "Gestão Empresarial e Regulamentação das Terapias Holísticas",
    categoryId: "especializacoes",
  },
];

export function getTherapyBySlug(slug: string | undefined): TherapyCatalogItem | undefined {
  if (!slug) return undefined;
  return THERAPIES_CATALOG.find((t) => t.slug === slug);
}

export function getCategoryById(id: TherapyCategoryId): TherapyCategory | undefined {
  return THERAPY_CATEGORIES.find((c) => c.id === id);
}

export function getTherapiesByCategory(categoryId: TherapyCategoryId): TherapyCatalogItem[] {
  return THERAPIES_CATALOG.filter((t) => t.categoryId === categoryId);
}

export function getCatalogGrouped() {
  return THERAPY_CATEGORIES.map((category) => ({
    category,
    therapies: getTherapiesByCategory(category.id),
  }));
}
