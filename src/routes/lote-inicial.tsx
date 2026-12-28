import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/lote-inicial")({
  beforeLoad: () => { throw redirect({ to: "/lotes", statusCode: 301 }); },
});
