import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Hand, Sprout, Recycle } from "lucide-react";
import landscape from "@/assets/coffee-landscape.asset.json";
import { LotCards } from "@/components/lot-catalogue";
import { useLanguage, pageHead } from "@/lib/i18n";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Origen vivo, de la tierra a la taza",
      "Curaduría de café de especialidad y botánicos del fruto del café. Cosecha manual, agricultura biodinámica y aprovechamiento integral.",
    ),
  component: Home,
});
function Home() {
  const { t } = useLanguage();
  const pillars = [
    {
      icon: Hand,
      n: "01",
      title: t("Cosecha 100 % manual", "Colheita 100 % manual", "100% hand harvested"),
      text: t(
        "Cada fruto, recogido en su momento. Una selección que empieza en la tierra.",
        "Cada fruto, colhido no seu tempo. Uma seleção que começa na terra.",
        "Every fruit, picked at its moment. Selection begins in the soil.",
      ),
    },
    {
      icon: Sprout,
      n: "02",
      title: t(
        "Agricultura que regenera",
        "Agricultura que regenera",
        "Agriculture that regenerates",
      ),
      text: t(
        "Prácticas biodinámicas y regenerativas que respetan los ciclos y la vida del suelo.",
        "Práticas biodinâmicas e regenerativas que respeitam os ciclos e a vida do solo.",
        "Biodynamic and regenerative practices that respect natural cycles and living soil.",
      ),
    },
    {
      icon: Recycle,
      n: "03",
      title: t(
        "Un fruto, un ciclo completo",
        "Um fruto, um ciclo completo",
        "One fruit, a complete cycle",
      ),
      text: t(
        "Grano, cáscara y qishr. Exploramos el valor de todo el fruto, sin dejar atrás su origen.",
        "Grão, casca e qishr. Exploramos o valor de todo o fruto, sem esquecer a origem.",
        "Beans, cascara and qishr. Exploring the whole fruit without losing sight of its origin.",
      ),
    },
  ];
  return (
    <>
      <section className="home-intro wrap">
        <div className="eyebrow">
          <span className="small-line" />
          {t(
            "CAFÉ DE ESPECIALIDAD · BOTÁNICA DEL CAFÉ",
            "CAFÉ ESPECIAL · BOTÂNICA DO CAFÉ",
            "SPECIALTY COFFEE · COFFEE BOTANICALS",
          )}
        </div>
        <div className="intro-grid">
          <h1>
            {t("Origen vivo,", "Origem viva,", "Living origin,")}
            <br />
            <em>{t("de la tierra a la taza.", "da terra à chávena.", "from soil to cup.")}</em>
          </h1>
          <div className="intro-copy">
            <p>
              {t(
                "Nuestro primer lote nace de un cultivo orgánico y biodinámico, de la cosecha manual y de una mirada que abraza todo el fruto del café.",
                "O nosso primeiro lote nasce de um cultivo orgânico e biodinâmico, da colheita manual e de um olhar que abraça todo o fruto do café.",
                "Our first lot comes from organic and biodynamic cultivation, hand harvesting and an approach that embraces the entire coffee fruit.",
              )}
            </p>
            <Link to="/origen" className="text-link">
              {t("Conoce nuestro origen", "Conheça a nossa origem", "Discover our origin")}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="landscape-section wrap">
        <div className="landscape-image">
          <img
            src={landscape.url}
            alt={t(
              "Paisaje ilustrativo de cafetales y bosque atlántico en Brasil",
              "Paisagem ilustrativa de cafezais e mata atlântica no Brasil",
              "Illustrative coffee landscape and Atlantic forest in Brazil",
            )}
            fetchPriority="high"
          />
          <div className="image-caption">
            <span>
              {t("ESPÍRITO SANTO, BRASIL", "ESPÍRITO SANTO, BRASIL", "ESPÍRITO SANTO, BRAZIL")}
            </span>
            <span>
              {t(
                "Un territorio que da sentido a cada taza.",
                "Um território que dá sentido a cada chávena.",
                "A territory that gives meaning to every cup.",
              )}
            </span>
          </div>
          <Link
            to="/origen"
            aria-label={t(
              "Explorar el territorio",
              "Explorar o território",
              "Explore the territory",
            )}
            className="image-link"
          >
            <ArrowUpRight size={26} />
          </Link>
        </div>
        <div className="photo-foot">
          <span>
            {t(
              "Entre bosque, tierra y café.",
              "Entre floresta, terra e café.",
              "Between forest, soil and coffee.",
            )}
          </span>
          <span>{t("UNA MIRADA AL ORIGEN", "UM OLHAR À ORIGEM", "A LOOK AT THE ORIGIN")} ↗</span>
        </div>
      </section>
      <section className="pillars wrap">
        <div className="section-label">
          {t("NUESTRA FORMA DE CULTIVAR", "A NOSSA FORMA DE CULTIVAR", "HOW WE CULTIVATE")}
        </div>
        <div className="pillar-grid">
          {pillars.map(({ icon: Icon, n, title, text }) => (
            <article className="pillar" key={n}>
              <div className="pillar-top">
                <Icon size={28} strokeWidth={1.2} />
                <span>{n}</span>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="featured wrap">
        <div className="section-heading">
          <div>
            <div className="section-label">
              {t(
                "DEL FRUTO A NUEVAS POSIBILIDADES",
                "DO FRUTO A NOVAS POSSIBILIDADES",
                "FROM FRUIT TO NEW POSSIBILITIES",
              )}
            </div>
            <h2>
              {t(
                "Un origen. Todo su potencial.",
                "Uma origem. Todo o seu potencial.",
                "One origin. All its potential.",
              )}
            </h2>
          </div>
          <Link to="/lotes" className="text-link">
            {t("Explorar los lotes", "Explorar os lotes", "Explore the lots")}
            <ArrowUpRight size={17} />
          </Link>
        </div>
        <LotCards />
      </section>
      <section className="manifesto wrap">
        <span className="section-label">BALZAC50</span>
        <h2>
          {t(
            "No solo lo que hay en la taza.",
            "Não só o que está na chávena.",
            "Not just what’s in the cup.",
          )}
          <br />
          <em>
            {t(
              "Todo lo que la hace posible.",
              "Tudo o que a torna possível.",
              "Everything that makes it possible.",
            )}
          </em>
        </h2>
        <Link to="/diario" className="text-link">
          {t("Notas desde el origen", "Notas da origem", "Notes from the origin")}
          <ArrowUpRight size={17} />
        </Link>
      </section>
    </>
  );
}
