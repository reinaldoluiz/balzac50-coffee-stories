import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import botanical from "@/assets/coffee-botanical.asset.json";
import { pageHead, useLanguage } from "@/lib/i18n";
import { LegalNote } from "@/components/site-layout";
export const Route = createFileRoute("/lote-inicial")({
  head: () =>
    pageHead(
      "Lote inicial",
      "Café Especial Robusta en grano o molido. Procesado natural sin aditivos. Cáscara de café y qishr en evaluación técnica para cata y B2B.",
    ),
  component: Lot,
});
function Lot() {
  const { t } = useLanguage();
  return (
    <div className="wrap page-body">
      <div className="page-intro">
        <div className="eyebrow">
          {t("NUESTRO PRIMER CAPÍTULO", "O NOSSO PRIMEIRO CAPÍTULO", "OUR FIRST CHAPTER")}
        </div>
        <h1>
          {t("Un fruto.", "Um fruto.", "One fruit.")}
          <br />
          <em>
            {t(
              "Dos formas de descubrirlo.",
              "Duas formas de o descobrir.",
              "Two ways to discover it.",
            )}
          </em>
        </h1>
        <p>
          {t(
            "Una selección que empieza en el origen y se expresa en cada preparación. Sin aditivos, sin perder de vista el territorio.",
            "Uma seleção que começa na origem e se expressa em cada preparação. Sem aditivos, sem perder de vista o território.",
            "A selection that begins at the origin and comes to life in every preparation. No additives, no loss of connection to the territory.",
          )}
        </p>
      </div>
      <article className="lot-block">
        <div className="feature-photo bean-photo">
          <img src={botanical.url} alt="Café Especial Robusta" fetchPriority="high" />
        </div>
        <div className="lot-copy">
          <div className="eyebrow">
            {t("LOTE INICIAL · CAFÉ", "LOTE INICIAL · CAFÉ", "FIRST LOT · COFFEE")}
          </div>
          <h2>{t("Café Especial Robusta", "Café Especial Robusta", "Specialty Robusta Coffee")}</h2>
          <p>
            {t(
              "Cuerpo presente, notas dulces de caramelo y chocolate y una acidez cítrica elegante. Una expresión natural del fruto.",
              "Corpo presente, notas doces de caramelo e chocolate e uma acidez cítrica elegante. Uma expressão natural do fruto.",
              "Full body, sweet caramel and chocolate notes, and elegant citrus acidity. A natural expression of the fruit.",
            )}
          </p>
          <dl className="specs">
            <div>
              <dt>{t("PROCESADO", "PROCESSAMENTO", "PROCESSING")}</dt>
              <dd>
                {t("Natural, sin aditivos", "Natural, sem aditivos", "Natural, no additives")}
              </dd>
            </div>
            <div>
              <dt>{t("FORMATO", "FORMATO", "FORMAT")}</dt>
              <dd>{t("Grano o molido", "Grão ou moído", "Whole bean or ground")}</dd>
            </div>
            <div>
              <dt>{t("COSECHA", "COLHEITA", "HARVEST")}</dt>
              <dd>{t("100 % manual", "100 % manual", "100% hand harvested")}</dd>
            </div>
            <div>
              <dt>{t("ORIGEN", "ORIGEM", "ORIGIN")}</dt>
              <dd>Espírito Santo, Brasil</dd>
            </div>
          </dl>
          <Link
            to="/contacto"
            search={{ consulta: "Muestras de lote / Qishr" }}
            className="solid-button"
          >
            {t("Consultar sobre el lote", "Consultar sobre o lote", "Enquire about the lot")}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </article>
      <article className="lot-block">
        <div className="feature-photo cascara-photo">
          <img
            src={botanical.url}
            alt={t("Cáscara de café seca", "Casca de café seca", "Dried coffee cascara")}
            loading="lazy"
          />
        </div>
        <div className="lot-copy">
          <div className="eyebrow">
            {t("BOTÁNICA DEL CAFÉ", "BOTÂNICA DO CAFÉ", "COFFEE BOTANICALS")}
          </div>
          <h2>{t("Cáscara de café / Qishr", "Casca de café / Qishr", "Coffee cascara / Qishr")}</h2>
          <p>
            {t(
              "Infusión tradicional de piel y pulpa seca del fruto del café. Su perfil puede ser herbal, frutal y especiado, según la preparación.",
              "Infusão tradicional de pele e polpa seca do fruto do café. O perfil pode ser herbal, frutado e especiado, conforme a preparação.",
              "A traditional infusion of dried coffee fruit skin and pulp. The profile can be herbal, fruity and spiced, depending on preparation.",
            )}
          </p>
          <span className="status">
            {t(
              "Consulta técnica / Próximamente",
              "Consulta técnica / Em breve",
              "Technical enquiry / Coming soon",
            )}
          </span>
          <p>
            {t(
              "En evaluación para cata y B2B. No se presenta como un producto autorizado para su comercialización en la UE.",
              "Em avaliação para prova e B2B. Não é apresentado como produto autorizado para comercialização na UE.",
              "Under evaluation for tasting and B2B. Not presented as a product authorised for sale in the EU.",
            )}
          </p>
          <Link
            to="/contacto"
            search={{ consulta: "Muestras de lote / Qishr" }}
            className="text-link mt-5"
          >
            {t(
              "Solicitar información técnica",
              "Pedir informação técnica",
              "Request technical information",
            )}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </article>
      <LegalNote />
    </div>
  );
}
