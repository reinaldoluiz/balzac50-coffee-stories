import { createFileRoute } from "@tanstack/react-router";
import { LotCards } from "@/components/lot-catalogue";
import { pageHead } from "@/lib/i18n";

export const Route = createFileRoute("/lotes/")({
  head: () => pageHead("Lotes", "Dos lotes Balzac50: café verde Robusta, cosecha 2025, e infusión botánica Keishr, cosecha 2026. Fichas técnicas y muestras B2B."),
  component: Lots,
});

function Lots() {
  return <div className="wrap page-body" lang="es"><div className="page-intro"><div className="eyebrow">NUESTRA SELECCIÓN · BALZAC50</div><h1>Un fruto.<br /><em>Dos formas de descubrirlo.</em></h1><p>Café verde para tostadores y una infusión botánica con especias. Dos lotes con identidad propia, para curaduría y compradores B2B.</p></div><LotCards /></div>;
}