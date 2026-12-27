import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead, useLanguage } from "@/lib/i18n";
import landscape from "@/assets/coffee-landscape.asset.json";
import botanical from "@/assets/coffee-botanical.asset.json";
export const Route = createFileRoute("/diario")({
  validateSearch: (search: Record<string, unknown>): { categoria?: string } => ({
    ...(typeof search["categoria"] === "string" ? { categoria: search["categoria"] } : {}),
  }),
  head: () =>
    pageHead(
      "Diario",
      "Notas sobre territorio, preparación del café, cáscara y qishr, y transparencia. Un diario editorial desde el origen.",
    ),
  component: Journal,
});
function Journal() {
  const { t } = useLanguage();
  const { categoria } = Route.useSearch();
  const categories: [string, string][] = [
    ["Territorio", t("Territorio", "Território", "Territory")],
    ["Preparación", t("Preparación", "Preparação", "Preparation")],
    ["Cáscara y Qishr", t("Cáscara y Qishr", "Casca e Qishr", "Cascara and Qishr")],
    ["Transparencia", t("Transparencia", "Transparência", "Transparency")],
  ];
  const entries = [
    {
      category: "Territorio",
      label: categories[0]?.[1],
      image: landscape.url,
      title: t(
        "Entre el bosque y el cafetal",
        "Entre a floresta e o cafezal",
        "Between forest and coffee field",
      ),
      intro: t(
        "Un acercamiento al sur de Espírito Santo y a la relación entre el café y su entorno.",
        "Um olhar sobre o sul do Espírito Santo e a relação entre o café e o seu ambiente.",
        "A look at southern Espírito Santo and the relationship between coffee and its environment.",
      ),
      body: t(
        "Nuestro origen se sitúa en la región de Cachoeiro de Itapemirim, entre el Bosque de Pacotuba y la Reserva de Cafundó. Conocer este territorio es el primer paso para entender el lote y las prácticas que lo acompañan.",
        "A nossa origem situa-se na região de Cachoeiro de Itapemirim, entre a Floresta de Pacotuba e a Reserva de Cafundó. Conhecer este território é o primeiro passo para compreender o lote e as suas práticas.",
        "Our origin is in Cachoeiro de Itapemirim, between Pacotuba Forest and Cafundó Reserve. Understanding this territory is the first step towards understanding the lot and its practices.",
      ),
    },
    {
      category: "Preparación",
      label: categories[1]?.[1],
      image: botanical.url,
      title: t(
        "Preparar es también escuchar",
        "Preparar é também escutar",
        "Preparation is also listening",
      ),
      intro: t(
        "Cuerpo, dulzor y acidez: tres puntos de partida para descubrir el Café Especial Robusta.",
        "Corpo, doçura e acidez: três pontos de partida para descobrir o Café Especial Robusta.",
        "Body, sweetness and acidity: three starting points for discovering Specialty Robusta.",
      ),
      body: t(
        "El lote presenta notas dulces de caramelo y chocolate y acidez cítrica elegante. La molienda, el agua y el método influyen en cómo se expresa. En grano o molido, la preparación invita a explorar sin añadir ingredientes al procesado natural.",
        "O lote apresenta notas doces de caramelo e chocolate e acidez cítrica elegante. A moagem, a água e o método influenciam a sua expressão. Em grão ou moído, a preparação convida a explorar o processamento natural sem aditivos.",
        "The lot offers sweet caramel and chocolate notes and elegant citrus acidity. Grind, water and method influence its expression. Whole bean or ground, preparation invites exploration of its natural, additive-free processing.",
      ),
    },
    {
      category: "Cáscara y Qishr",
      label: categories[2]?.[1],
      image: botanical.url,
      title: t("La otra vida del fruto", "A outra vida do fruto", "The other life of the fruit"),
      intro: t(
        "Piel, pulpa y tradición. Qué entendemos por cáscara de café y qishr.",
        "Pele, polpa e tradição. O que entendemos por casca de café e qishr.",
        "Skin, pulp and tradition. What we mean by coffee cascara and qishr.",
      ),
      body: t(
        "El qishr es una infusión tradicional vinculada a la piel y la pulpa seca del café. El perfil herbal, frutal y especiado depende de la preparación. En Balzac50 su evaluación para cata y B2B está abierta; la documentación y el encuadre normativo para la UE siguen en validación.",
        "O qishr é uma infusão tradicional ligada à pele e polpa seca do café. O perfil herbal, frutado e especiado depende da preparação. A avaliação para prova e B2B está aberta; a documentação e o enquadramento normativo da UE continuam em validação.",
        "Qishr is a traditional infusion associated with dried coffee skin and pulp. Its herbal, fruity and spiced profile depends on preparation. Tasting and B2B evaluation remains open; EU documentation and regulatory validation are ongoing.",
      ),
    },
    {
      category: "Transparencia",
      label: categories[3]?.[1],
      image: landscape.url,
      title: t(
        "Lo que sabemos. Lo que validamos.",
        "O que sabemos. O que validamos.",
        "What we know. What we validate.",
      ),
      intro: t(
        "Distinguir las prácticas de cultivo de las certificaciones es parte de nuestra responsabilidad.",
        "Distinguir as práticas de cultivo das certificações faz parte da nossa responsabilidade.",
        "Distinguishing cultivation practices from certifications is part of our responsibility.",
      ),
      body: t(
        "Describimos el cultivo orgánico y biodinámico y la cosecha manual como prácticas del origen. No presentamos certificaciones como definitivas: documentación, certificaciones y encuadre normativo de lotes y derivados, incluida cáscara/qishr, están en validación para la UE.",
        "Descrevemos o cultivo orgânico e biodinâmico e a colheita manual como práticas de origem. Não apresentamos certificações como definitivas: documentação, certificações e enquadramento normativo dos lotes e derivados estão em validação para a UE.",
        "We describe organic and biodynamic cultivation and hand harvesting as origin practices. We do not present certifications as final: documentation, certifications and regulatory frameworks for lots and derivatives are under EU validation.",
      ),
    },
  ];
  return (
    <div className="wrap page-body">
      <div className="page-intro">
        <div className="eyebrow">
          {t("CUADERNO DE ORIGEN", "CADERNO DE ORIGEM", "ORIGIN NOTEBOOK")}
        </div>
        <h1>
          {t("Notas desde", "Notas da", "Notes from")}
          <br />
          <em>{t("el origen.", "origem.", "the origin.")}</em>
        </h1>
        <p>
          {t(
            "Territorio, preparación y preguntas abiertas. Un espacio para conocer el café más allá de la taza.",
            "Território, preparação e perguntas abertas. Um espaço para conhecer o café para além da chávena.",
            "Territory, preparation and open questions. A place to explore coffee beyond the cup.",
          )}
        </p>
      </div>
      <nav
        className="filters"
        aria-label={t("Categorías del diario", "Categorias do diário", "Journal categories")}
      >
        <Link to="/diario" search={{}} aria-current={!categoria ? "page" : undefined}>
          {t("Todas las notas", "Todas as notas", "All notes")}
        </Link>
        {categories.map(([id, label]) => (
          <Link
            key={id}
            to="/diario"
            search={{ categoria: id }}
            aria-current={categoria === id ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
      <div className="journal-grid">
        {entries
          .filter((e) => !categoria || e.category === categoria)
          .map((e) => (
            <article key={e.category} className="journal-card">
              <img src={e.image} alt={e.title} loading="lazy" />
              <div className="section-label">{e.label}</div>
              <h2>{e.title}</h2>
              <p>{e.intro}</p>
              <details>
                <summary>{t("Leer la nota", "Ler a nota", "Read the note")} ↗</summary>
                <p>{e.body}</p>
              </details>
            </article>
          ))}
      </div>
    </div>
  );
}
