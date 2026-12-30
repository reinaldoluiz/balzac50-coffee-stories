// Keep Spanish metadata for the canonical route; localize the active French view.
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
    description: "Deux lots Balzac50 : café vert Robusta, récolte 2025, et infusion botanique Keishr, récolte 2026. Fiches techniques et échantillons B2B.",
  },
  "/lotes/cafe-verde-robusta": {
    title: "Café vert Robusta (Coffea canephora)",
    description: "Échantillon technique d’origine agricole pour les torréfacteurs et acheteurs B2B, avec traçabilité documentaire en cours de validation pour l’UE.",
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