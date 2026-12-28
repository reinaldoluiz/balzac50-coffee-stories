import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/lotes")({ component: LotsLayout });

function LotsLayout() {
  return <Outlet />;
}