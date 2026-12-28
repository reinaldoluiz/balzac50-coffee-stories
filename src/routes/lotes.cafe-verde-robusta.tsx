import { createFileRoute } from "@tanstack/react-router";
import { LotDetail } from "@/components/lot-catalogue";
import { coffeeLot } from "@/lib/lots";
import { pageHead } from "@/lib/i18n";

export const Route = createFileRoute("/lotes/cafe-verde-robusta")({
  head: () => pageHead(coffeeLot.title, coffeeLot.subtitle),
  component: CoffeeLotPage,
});

function CoffeeLotPage() {
  return <LotDetail lot={coffeeLot} />;
}