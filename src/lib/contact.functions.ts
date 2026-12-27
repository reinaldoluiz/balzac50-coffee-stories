import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact-schema";
export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin.from("contact_submissions").insert({ id, ...data });
    if (error) {
      console.error("Contact submission failed", error.code);
      return { ok: false };
    }
    if (!data.trap) {
      const { notifyOwner } = await import("@lovable.dev/email-js");
      const result = await notifyOwner(
        {
          subject: "Nueva consulta — Balzac50",
          text: `Nombre: ${data.name}\nCorreo: ${data.email}\nOrganización: ${data.company}\nConsulta: ${data.category}\nConsentimiento RGPD / LOPDGDD: sí\n\n${data.message}`,
          replyTo: data.email,
        },
        { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
      );
      console.log("owner notification", JSON.stringify(result));
    }
    return { ok: true };
  });
