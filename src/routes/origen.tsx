import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import landscape from "@/assets/coffee-landscape.asset.json";
import { pageHead, useLanguage } from "@/lib/i18n";
export const Route = createFileRoute("/origen")({
  head: () =>
    pageHead(
      "Origen",
      "Sur de Espírito Santo, entre el Bosque de Pacotuba y la Reserva de Cafundó. Cosecha manual y prácticas biodinámicas y regenerativas.",
    ),
  component: Origin,
});
function Origin() {
  const { t } = useLanguage();
  const practices = [
    {
      title: t("La cosecha, a mano", "A colheita, à mão", "Harvested by hand"),
      text: t(
        "La selección manual de cada fruto sitúa el cuidado en el centro del proceso, desde el cafetal hasta la poscosecha.",
        "A seleção manual de cada fruto coloca o cuidado no centro do processo, do cafezal à pós-colheita.",
        "Hand selection places care at the heart of the process, from the coffee field to post-harvest.",
      ),
    },
    {
      title: t("Un suelo con vida", "Um solo com vida", "Living soil"),
      text: t(
        "La integración con ovinos forma parte de una agricultura biodinámica y regenerativa que busca acompañar los ciclos del territorio.",
        "A integração com ovinos faz parte de uma agricultura biodinâmica e regenerativa que acompanha os ciclos do território.",
        "Integration with sheep is part of biodynamic and regenerative agriculture that follows the territory’s cycles.",
      ),
    },
    {
      title: t(
        "El agua, un recurso compartido",
        "A água, um recurso partilhado",
        "Water, a shared resource",
      ),
      text: t(
        "Cajas secas para la gestión hídrica y reutilización del agua en la poscosecha: prácticas orientadas al uso responsable de los recursos.",
        "Caixas secas para a gestão hídrica e reutilização da água na pós-colheita: práticas para o uso responsável dos recursos.",
        "Dry infiltration boxes and post-harvest water reuse support responsible resource management.",
      ),
    },
    {
      title: t("Nada termina en el grano", "Nada termina no grão", "It doesn’t end with the bean"),
      text: t(
        "Secado responsable y trazabilidad de la piel y la pulpa del café. El aprovechamiento integral se estudia con el mismo rigor que el grano.",
        "Secagem responsável e rastreabilidade da pele e polpa do café. O aproveitamento integral é estudado com o mesmo rigor que o grão.",
        "Responsible drying and traceability of coffee skin and pulp. Whole-fruit use is studied with the same rigour as the bean.",
      ),
    },
  ];
  return (
    <div className="wrap page-body">
      <div className="page-intro">
        <div className="eyebrow">{t("NUESTRO ORIGEN", "A NOSSA ORIGEM", "OUR ORIGIN")}</div>
        <h1>
          {t("El territorio,", "O território,", "The territory,")}
          <br />
          <em>{t("antes que la taza.", "antes da chávena.", "before the cup.")}</em>
        </h1>
        <p>
          {t(
            "En el sur de Espírito Santo, en la región de Cachoeiro de Itapemirim, el café crece entre el Bosque de Pacotuba y la Reserva de Cafundó.",
            "No sul do Espírito Santo, na região de Cachoeiro de Itapemirim, o café cresce entre a Floresta de Pacotuba e a Reserva de Cafundó.",
            "In southern Espírito Santo, in the Cachoeiro de Itapemirim region, coffee grows between Pacotuba Forest and Cafundó Reserve.",
          )}
        </p>
      </div>
      <img
        className="origin-photo"
        src={landscape.url}
        alt={t(
          "Paisaje ilustrativo de cafetales y bosque atlántico",
          "Paisagem ilustrativa de cafezais e mata atlântica",
          "Illustrative coffee fields and Atlantic forest",
        )}
        fetchPriority="high"
      />
      <div className="content-grid">
        <div>
          <div className="section-label">
            {t("AGRICULTURA Y TERRITORIO", "AGRICULTURA E TERRITÓRIO", "AGRICULTURE AND TERRITORY")}
          </div>
          <h2 className="mt-5">
            {t("Cultivar es cuidar.", "Cultivar é cuidar.", "To cultivate is to care.")}
          </h2>
          <p>
            {t(
              "Nuestro primer lote parte de un cultivo orgánico y biodinámico. Una mirada regenerativa que une suelo, agua, animales y cosecha, sin separar el café de su entorno.",
              "O nosso primeiro lote parte de um cultivo orgânico e biodinâmico. Um olhar regenerativo que une solo, água, animais e colheita, sem separar o café do seu ambiente.",
              "Our first lot starts with organic and biodynamic cultivation. A regenerative approach connecting soil, water, animals and harvest, without separating coffee from its environment.",
            )}
          </p>
          <Link to="/lote-inicial" className="text-link">
            {t(
              "Del territorio al primer lote",
              "Do território ao primeiro lote",
              "From territory to first lot",
            )}
            <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="practice-list">
          {practices.map((p) => (
            <article key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
