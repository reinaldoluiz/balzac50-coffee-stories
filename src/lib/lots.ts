import { translateFrench } from "./french";
import { translatePortuguese, translateEnglish } from "./translations";
import type { Language } from "./i18n";

export type LotSpec = readonly [label: string, value: string];
export type Lot = {
  slug: string;
  path: "/lotes/cafe-verde-robusta" | "/lotes/keishr";
  title: string;
  subtitle: string;
  category: string;
  harvest: string;
  specs: readonly LotSpec[];
};

export const coffeeLot: Lot = {
  slug: "cafe-verde-robusta",
  path: "/lotes/cafe-verde-robusta",
  title: "Café",
  subtitle: "Muestra técnica de origen agrícola para profesionales y compradores B2B, con trazabilidad documental en validación para la UE.",
  category: "CAFÉ · ROBUSTA",
  harvest: "2025",
  specs: [
    ["Categoría", "Café, cultivo orgánico y biodinámico"],
    ["Especie / base", "Coffea canephora (Robusta)"],
    ["Cosecha", "2025"],
    ["Calidad / estándar", "Estándar COB 2/3 · SCA 82,5+ · Tamiz 14"],
    ["Sensorial", "Frutal, refrescante, miel de cacao, dulce, aterciopelado"],
    ["Presentación", "Sacos de 30 kg / 60 kg"],
    ["Vida útil recomendada", "Pendiente de validación documental"],
    ["Estado comercial", "Muestra B2B / curaduría"],
  ],
};

export const keishrLot: Lot = {
  slug: "keishr",
  path: "/lotes/keishr",
  title: "Infusión botánica — Keishr",
  subtitle: "Muestra en evaluación para curaduría y B2B; composición y etiquetado en validación para la UE.",
  category: "BOTÁNICA DEL CAFÉ · KEISHR",
  harvest: "2026",
  specs: [
    ["Categoría", "Infusiones (cáscara de café robusta con especias)"],
    ["Especie / base", "Cáscara deshidratada de café robusta + especias"],
    ["Cosecha", "2026"],
    ["Calidad / estándar", "En evaluación (sin escala SCA/COB aplicable)"],
    ["Ingredientes", "Cáscara deshidratada de café robusta, canela, cáscara de naranja, jengibre, nuez moscada y clavo"],
    ["Notas sensoriales", "Canela, naranja, clavo, jengibre, nuez moscada, té mate, aroma dulce"],
    ["Presentación", "Caja de 30 g"],
    ["Tueste / molienda", "No aplicable"],
    ["Vida útil recomendada", "12 meses"],
    ["Preparación sugerida", "5 a 8 g/litro en agua caliente, colador o infusor, 5 min (caliente o fría)"],
    ["Estado comercial", "Muestra B2B / revisión de fórmula y etiquetado"],
  ],
};

export const lots = [coffeeLot, keishrLot] as const;

export function sampleLot(subject?: string, slug?: string) {
  return subject === "muestra" ? lots.find((item) => item.slug === slug) : undefined;
}

export function sampleEnquiry(slug?: string, language: Language = "es") {
  const lot = lots.find((item) => item.slug === slug);
  if (lot && language === "pt") return `Solicito uma amostra B2B do lote: ${translatePortuguese(lot.title)}.`;
  if (lot && language === "en") return `I would like to request a B2B sample of the lot: ${translateEnglish(lot.title)}.`;
  if (lot && language === "fr") return `Je souhaite recevoir un échantillon B2B du lot : ${translateFrench(lot.title)}.`;
  return lot ? `Solicito una muestra B2B del lote: ${lot.title}.` : "";
}