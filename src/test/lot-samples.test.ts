import { describe, expect, it } from "vitest";
import { sampleLot, sampleEnquiry } from "@/lib/lots";

describe("Lot-specific B2B sample requests", () => {
  it("identifies the green coffee sample and includes its name in the message", () => {
    expect(sampleLot("muestra", "cafe-verde-robusta")?.title).toBe("Café verde Robusta (Coffea canephora)");
    expect(sampleEnquiry("cafe-verde-robusta")).toBe("Solicito una muestra B2B del lote: Café verde Robusta (Coffea canephora).");
  });
  it("identifies Keishr separately and includes its name in the message", () => {
    expect(sampleLot("muestra", "keishr")?.title).toBe("Infusión botánica — Keishr");
    expect(sampleEnquiry("keishr")).toBe("Solicito una muestra B2B del lote: Infusión botánica — Keishr.");
  });
  it("does not preselect an unknown lot or a non-sample enquiry", () => {
    expect(sampleLot("muestra", "unknown")).toBeUndefined();
    expect(sampleLot("other", "keishr")).toBeUndefined();
    expect(sampleEnquiry("unknown")).toBe("");
  });
  it("keeps French sample requests associated with the correct lot", () => {
    expect(sampleEnquiry("cafe-verde-robusta", "fr")).toContain("Café vert Robusta (Coffea canephora)");
    expect(sampleEnquiry("keishr", "fr")).toContain("Infusion botanique — Keishr");
    expect(sampleEnquiry("unknown", "fr")).toBe("");
  });
});