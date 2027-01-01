// Keep Spanish metadata for the canonical route; localize the active language view.
export const frenchPageMeta: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Une origine vivante, de la terre à la tasse",
    description: "Sélection de café de spécialité et de produits botaniques issus du fruit du café. Récolte manuelle, agriculture biodynamique et valorisation du fruit entier.",
  },
  "/origen": {
    title: "Origine",
    description: "Au sud de l’Espírito Santo, entre la forêt de Pacotuba et la réserve de Cafundó. Récolte manuelle et pratiques biodynamiques et régénératrices.",
  },
  "/lotes": {
    title: "Lots",
    description: "Deux lots Balzac50 : café, récolte 2025, et infusion botanique Keishr, récolte 2026. Fiches techniques et échantillons B2B.",
  },
  "/lotes/cafe-verde-robusta": {
    title: "Café",
    description: "Échantillon technique d’origine agricole pour les professionnels et acheteurs B2B, avec traçabilité documentaire en cours de validation pour l’UE.",
  },
  "/lotes/keishr": {
    title: "Infusion botanique — Keishr",
    description: "Échantillon en cours d’évaluation pour la sélection et le B2B ; composition et étiquetage en cours de validation pour l’UE.",
  },
  "/diario": {
    title: "Journal",
    description: "Notes sur le terroir, la préparation du café, la cascara, le qishr et la transparence. Un journal éditorial depuis l’origine.",
  },
  "/contacto": {
    title: "Contact",
    description: "Demandes de cafés et de professionnels B2B, acheteurs, échantillons de lot et qishr, presse et liste d’attente. Contactez Balzac50.",
  },
};

export const portuguesePageMeta: typeof frenchPageMeta = {
  "/": {
    title: "Origem viva, da terra à chávena",
    description: "Curadoria de café especial e botânicos do fruto do café. Colheita manual, agricultura biodinâmica e aproveitamento integral.",
  },
  "/origen": {
    title: "Origem",
    description: "Sul do Espírito Santo, entre a Floresta de Pacotuba e a Reserva de Cafundó. Colheita manual e práticas biodinâmicas e regenerativas.",
  },
  "/lotes": {
    title: "Lotes",
    description: "Dois lotes Balzac50: café, colheita 2025, e infusão botânica Keishr, colheita 2026. Fichas técnicas e amostras B2B.",
  },
  "/lotes/cafe-verde-robusta": {
    title: "Café",
    description: "Amostra técnica de origem agrícola para profissionais e compradores B2B, com rastreabilidade documental em validação para a UE.",
  },
  "/lotes/keishr": {
    title: "Infusão botânica — Keishr",
    description: "Amostra em avaliação para curadoria e B2B; composição e rotulagem em validação para a UE.",
  },
  "/diario": {
    title: "Diário",
    description: "Notas sobre território, preparação do café, casca e qishr, e transparência. Um diário editorial da origem.",
  },
  "/contacto": {
    title: "Contacto",
    description: "Consultas de cafetarias e B2B, compradores, amostras de lote e qishr, imprensa e lista de espera. Contacte a Balzac50.",
  },
};

export const englishPageMeta: typeof frenchPageMeta = {
  "/": {
    title: "Living origin, from soil to cup",
    description: "Curation of specialty coffee and coffee fruit botanicals. Hand harvesting, biodynamic agriculture and whole-fruit use.",
  },
  "/origen": {
    title: "Origin",
    description: "Southern Espírito Santo, between Pacotuba Forest and Cafundó Reserve. Hand harvesting and biodynamic and regenerative practices.",
  },
  "/lotes": {
    title: "Lots",
    description: "Two Balzac50 lots: coffee, 2025 harvest, and Keishr botanical infusion, 2026 harvest. Technical specifications and B2B samples.",
  },
  "/lotes/cafe-verde-robusta": {
    title: "Coffee",
    description: "Technical sample of agricultural origin for professionals and B2B buyers, with traceability documentation undergoing validation for the EU.",
  },
  "/lotes/keishr": {
    title: "Botanical infusion — Keishr",
    description: "Sample under evaluation for curation and B2B; composition and labelling undergoing validation for the EU.",
  },
  "/diario": {
    title: "Journal",
    description: "Notes on territory, coffee preparation, cascara and qishr, and transparency. An editorial journal from the origin.",
  },
  "/contacto": {
    title: "Contact",
    description: "Enquiries from coffee shops and B2B professionals, buyers, lot and qishr sample requests, press and waitlist. Contact Balzac50.",
  },
};