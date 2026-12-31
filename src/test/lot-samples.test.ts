import { describe, expect, it } from "vitest";
import { sampleLot, sampleEnquiry } from "@/lib/lots";

describe("Lot-specific B2B sample requests", () => {
  it("identifies the coffee sample and includes its name in the message", () => {
    expect(sampleLot("muestra", "cafe-verde-robusta")?.title).toBe("Café");
    expect(sampleEnquiry("cafe-verde-robusta")).toBe("Solicito una muestra B2B del lote: Café.");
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
    expect(sampleEnquiry("cafe-verde-robusta", "fr")).toContain("Café");
    expect(sampleEnquiry("keishr", "fr")).toContain("Infusion botanique — Keishr");
    expect(sampleEnquiry("unknown", "fr")).toBe("");
  });
  it("keeps Portuguese sample requests associated with the correct lot", () => {
    expect(sampleEnquiry("cafe-verde-robusta", "pt")).toBe("Solicito uma amostra B2B do lote: Café.");
    expect(sampleEnquiry("keishr", "pt")).toBe("Solicito uma amostra B2B do lote: Infusão botânica — Keishr.");
    expect(sampleEnquiry("unknown", "pt")).toBe("");
  });
  it("keeps English sample requests associated with the correct lot", () => {
    expect(sampleEnquiry("cafe-verde-robusta", "en")).toBe("I would like to request a B2B sample of the lot: Coffee.");
    expect(sampleEnquiry("keishr", "en")).toBe("I would like to request a B2B sample of the lot: Botanical infusion — Keishr.");
    expect(sampleEnquiry("unknown", "en")).toBe("");
  });
});