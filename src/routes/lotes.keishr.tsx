import { createFileRoute } from "@tanstack/react-router";
import { LotDetail } from "@/components/lot-catalogue";
import { keishrLot } from "@/lib/lots";
import { pageHead } from "@/lib/i18n";

export const Route = createFileRoute("/lotes/keishr")({
  head: () => pageHead(keishrLot.title, keishrLot.subtitle),
  component: KeishrLotPage,
});

function KeishrLotPage() {
  return <LotDetail lot={keishrLot} />;
}