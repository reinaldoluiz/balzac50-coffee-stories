import { describe, it, expect } from "vitest";
import { contactSchema, contactCategories } from "@/lib/contact-schema";
const valid = {
  name: "Ana García",
  email: "ana@example.com",
  company: "",
  category: "Comprador",
  message: "Información sobre el lote inicial.",
  consent: true,
  trap: "",
};
describe("Contact consent and enquiry types", () => {
  it("rejects a submission without RGPD / LOPDGDD consent", () => {
    expect(contactSchema.safeParse({ ...valid, consent: false }).success).toBe(false);
  });
  it("accepts the five requested enquiry types", () => {
    for (const category of contactCategories)
      expect(contactSchema.safeParse({ ...valid, category }).success).toBe(true);
  });
});
