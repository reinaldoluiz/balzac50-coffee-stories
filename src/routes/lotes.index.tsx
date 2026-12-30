import { createFileRoute } from "@tanstack/react-router";
import { LotCards } from "@/components/lot-catalogue";
import { pageHead, useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/lotes/")({
  head: () => pageHead("Lotes", "Dos lotes Balzac50: café verde Robusta, cosecha 2025, e infusión botánica Keishr, cosecha 2026. Fichas técnicas y muestras B2B."),
  component: Lots,
});

function Lots() {
  const { t, language } = useLanguage();
  return <div className="wrap page-body" lang={language}><div className="page-intro"><div className="eyebrow">{t("NUESTRA SELECCIÓN · BALZAC50")}</div><h1>{t("Un fruto.")}<br /><em>{t("Dos formas de descubrirlo.")}</em></h1><p>{t("Café verde para tostadores y una infusión botánica con especias. Dos lotes con identidad propia, para curaduría y compradores B2B.")}</p></div><LotCards /></div>;
}