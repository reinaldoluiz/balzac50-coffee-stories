import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { pageHead, useLanguage } from "@/lib/i18n";
import { sampleLot, sampleEnquiry } from "@/lib/lots";
import { contactCategories, contactSchema } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
export const Route = createFileRoute("/contacto")({
  validateSearch: (s: Record<string, unknown>): { consulta?: string; privacidad?: boolean; asunto?: string; lote?: string } => ({
    ...(typeof s["asunto"] === "string" ? { asunto: s["asunto"] } : {}),
    ...(typeof s["lote"] === "string" ? { lote: s["lote"] } : {}),
    ...(typeof s["consulta"] === "string" ? { consulta: s["consulta"] } : {}),
    ...(s["privacidad"] === true || s["privacidad"] === "true" ? { privacidad: true } : {}),
  }),
  head: () =>
    pageHead(
      "Contacto",
      "Consultas de cafeterías y B2B, compradores, muestras de lote y qishr, prensa y lista de espera. Contacta con Balzac50.",
    ),
  component: Contact,
});
function Contact() {
  const { t, language } = useLanguage();
  const search = Route.useSearch();
  const requestedLot = sampleLot(search.asunto, search.lote);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const sampleMessage = sampleEnquiry(requestedLot?.slug, language);
  const previousSampleMessage = useRef(sampleMessage);
  useEffect(() => {
    if (messageRef.current?.value === previousSampleMessage.current) {
      messageRef.current.value = sampleMessage;
    }
    previousSampleMessage.current = sampleMessage;
  }, [sampleMessage]);
  const initial = requestedLot ? "Muestras de lote / Qishr" : contactCategories.find((c) => c === search.consulta) ?? "Cafetería / B2B";
  const [category, setCategory] = useState<string>(initial);
  useEffect(() => { setCategory(initial); }, [initial]);
  const [error, setError] = useState("");
  const send = useServerFn(submitContact);
  const mutation = useMutation({ mutationFn: send });
  const labels = [
    t("Cafetería / B2B", "Cafetaria / B2B", "Coffee shop / B2B"),
    t("Comprador", "Comprador", "Buyer"),
    t("Muestras de lote / Qishr", "Amostras de lote / Qishr", "Lot samples / Qishr"),
    t("Prensa", "Imprensa", "Press"),
    t("Lista de espera", "Lista de espera", "Waitlist"),
  ];
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    const form = new FormData(event.currentTarget);
    const parsed = contactSchema.safeParse({
      name: form.get("name"),
      email: form.get("email"),
      company: form.get("company"),
      category,
      message: form.get("message"),
      consent: form.get("consent") === "on",
      trap: form.get("trap") ?? "",
    });
    if (!parsed.success) {
      setError(
        t(
          "Revisa los campos y acepta el consentimiento. El mensaje debe tener al menos 10 caracteres.",
          "Reveja os campos e aceite o consentimento. A mensagem deve ter pelo menos 10 caracteres.",
          "Check the fields and accept consent. Your message must have at least 10 characters.",
        ),
      );
      return;
    }
    setError("");
    mutation.mutate({ data: parsed.data });
  }
  return (
    <div className="wrap">
      <div className="page-intro">
        <div className="eyebrow">
          {t("ABRAMOS UNA CONVERSACIÓN", "VAMOS CONVERSAR", "LET’S START A CONVERSATION")}
        </div>
        <h1>
          {t("El siguiente capítulo", "O próximo capítulo", "The next chapter")}
          <br />
          <em>{t("empieza contigo.", "começa consigo.", "starts with you.")}</em>
        </h1>
        <p>
          {t(
            "Para quienes comparten nuestra curiosidad por el café, su origen y todo el potencial del fruto.",
            "Para quem partilha a nossa curiosidade pelo café, pela sua origem e por todo o potencial do fruto.",
            "For those who share our curiosity about coffee, its origin and the full potential of the fruit.",
          )}
        </p>
      </div>
      <div className="contact-grid">
        <aside className="contact-side">
          <h2>{t("Hablemos de café.", "Vamos falar de café.", "Let’s talk coffee.")}</h2>
          <p>
            {t(
              "Cafeterías, profesionales, compradores y prensa: cuéntanos qué buscas. También puedes solicitar información sobre muestras y la preparación comercial de los lotes de cáscara de café y qishr.",
              "Cafetarias, profissionais, compradores e imprensa: diga-nos o que procura. Também pode pedir informações sobre amostras e preparação comercial dos lotes de casca de café e qishr.",
              "Coffee shops, professionals, buyers and press: tell us what you’re looking for. You can also request information on samples and commercial preparation of coffee cascara and qishr lots.",
            )}
          </p>
          <a className="text-link" href="mailto:balzac50coffee@gmail.com">
            balzac50coffee@gmail.com
            <ArrowUpRight size={17} />
          </a>
          <div className="privacy-panel" id="privacidad">
            <h2>
              {t(
                "Tus datos, con cuidado.",
                "Os seus dados, com cuidado.",
                "Your data, handled with care.",
              )}
            </h2>
            <p>
              {t(
                "Usamos los datos enviados para atender tu consulta o gestionar tu solicitud de lista de espera. No incluyas información sensible. Puedes solicitar acceso, rectificación o supresión escribiendo a nuestro correo.",
                "Usamos os dados enviados para responder à sua consulta ou gerir o pedido de lista de espera. Não inclua informação sensível. Pode pedir acesso, retificação ou eliminação por correio.",
                "We use the submitted details to respond to your enquiry or manage your waitlist request. Do not include sensitive information. You can request access, correction or deletion by emailing us.",
              )}
            </p>
          </div>
        </aside>
        {mutation.data?.ok ? (
          <div className="form-alert" role="status">
            <h2>
              {t(
                "Gracias por escribirnos.",
                "Obrigado pela sua mensagem.",
                "Thank you for writing.",
              )}
            </h2>
            <p className="mt-4">
              {t(
                "Tu consulta ha quedado registrada.",
                "A sua consulta ficou registada.",
                "Your enquiry has been recorded.",
              )}
            </p>
            <button className="text-link mt-4" onClick={() => mutation.reset()}>
              {t("Enviar otra consulta", "Enviar outra consulta", "Send another enquiry")}
            </button>
          </div>
        ) : (
          <form key={requestedLot?.slug ?? "general"} className="contact-form" onSubmit={handleSubmit}>
            {requestedLot && <p className="form-alert">{t("Solicitud de muestra B2B", "Pedido de amostra B2B", "B2B sample request")}: {t(requestedLot.title)}</p>}
            <div className="form-row">
              <label className="field">
                {t("Nombre *", "Nome *", "Name *")}
                <input name="name" required minLength={2} maxLength={100} autoComplete="name" />
              </label>
              <label className="field">
                {t("Correo electrónico *", "Email *", "Email *")}
                <input name="email" type="email" required maxLength={254} autoComplete="email" />
              </label>
            </div>
            <label className="field">
              {t("Empresa / Organización", "Empresa / Organização", "Company / Organisation")}
              <input name="company" maxLength={150} autoComplete="organization" />
            </label>
            <div className="field">
              <label id="category-label">
                {t("Tipo de consulta *", "Tipo de consulta *", "Enquiry type *")}
              </label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger
                  aria-labelledby="category-label"
                  className="h-11 rounded-none shadow-none"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {contactCategories.map((c, i) => (
                    <SelectItem key={c} value={c}>
                      {labels[i]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <label className="field">
              {t("Mensaje *", "Mensagem *", "Message *")}
              <textarea ref={messageRef} name="message" required minLength={10} maxLength={3000} defaultValue={sampleMessage} />
            </label>
            <div hidden aria-hidden="true">
              <label>
                Website
                <input name="trap" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <label className="consent">
              <input type="checkbox" name="consent" required />
              <span>
                {t(
                  "Consiento el tratamiento de mis datos para atender esta consulta o gestionar mi solicitud de lista de espera, conforme al RGPD y la LOPDGDD.",
                  "Consinto o tratamento dos meus dados para responder à consulta ou gerir o pedido de lista de espera, nos termos do RGPD e da LOPDGDD.",
                  "I consent to the processing of my data to respond to this enquiry or manage my waitlist request under GDPR and LOPDGDD.",
                )}
              </span>
            </label>
            {(error || mutation.isError || mutation.data?.ok === false) && (
              <p role="alert" className="form-alert">
                {error ||
                  t(
                    "No se ha podido registrar tu consulta. Inténtalo de nuevo.",
                    "Não foi possível registar a consulta. Tente novamente.",
                    "Your enquiry could not be recorded. Please try again.",
                  )}
              </p>
            )}
            <button className="solid-button" disabled={mutation.isPending} type="submit">
              {mutation.isPending
                ? t("Enviando…", "A enviar…", "Sending…")
                : t("Enviar consulta", "Enviar consulta", "Send enquiry")}
              <ArrowUpRight size={17} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
