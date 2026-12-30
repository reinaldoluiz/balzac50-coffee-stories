import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { lots, type Lot, type LotSpec } from "@/lib/lots";
import { cascaraLegalCopy, cascaraProductCopy } from "@/lib/regulatory-copy";
import botanical from "@/assets/coffee-botanical.asset.json";
import { useLanguage } from "@/lib/i18n";

function LotPhoto({ lot, priority = false }: { lot: Lot; priority?: boolean }) {
  const { t } = useLanguage();
  return (
    <div className={`feature-photo ${lot.slug === "keishr" ? "cascara-photo" : "bean-photo"}`}>
      <img
        src={botanical.url}
        alt={t(lot.slug === "keishr" ? "Imagen ilustrativa de cáscara seca del fruto del café" : "Imagen ilustrativa de granos de café en un cuenco de cerámica")}
        width={1536}
        height={864}
        {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
      />
    </div>
  );
}

export function SpecTable({ rows }: { rows: readonly LotSpec[] }) {
  const { t } = useLanguage();
  return (
    <dl className="spec-table" aria-label={t("Ficha técnica")}>
      {rows.map(([label, value]) => (
        <div className="spec-row" key={label}>
          <dt>{t(label)}</dt>
          <dd>{t(value)}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ComplianceNotice() {
  const { t } = useLanguage();
  return <aside className="compliance-notice" aria-label={t("Información normativa")}><p className="legal-note">{t(...cascaraLegalCopy)}</p></aside>;
}

export function LotCards() {
  const { t, language } = useLanguage();
  return (
    <div className="feature-grid lot-cards" lang={language}>
      {lots.map((lot, index) => (
        <article className="feature-card editorial-lot-card" key={lot.slug}>
          <LotPhoto lot={lot} />
          <div className="lot-card-top"><span className="eyebrow">{t(lot.category)}</span><span className="lot-number">0{index + 1}</span></div>
          <div className="feature-content">
            <span className="status">{t("Cosecha")} {lot.harvest} · {t("Muestra B2B")}</span>
            <h3>{t(lot.title)}</h3>
            <p>{t(lot.subtitle)}</p>
            {lot.slug === "keishr" && <p className="lot-card-compliance">{t(...cascaraProductCopy)}</p>}
            <Link to={lot.path} className="text-link">{t("Ver ficha técnica")} <ArrowUpRight size={17} /></Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function LotDetail({ lot }: { lot: Lot }) {
  const { t, language } = useLanguage();
  return (
    <div className="wrap page-body lot-detail" lang={language}>
      <nav className="lot-navigation" aria-label={t("Navegación de lotes")}>
        <Link to="/lotes" className="text-link">{t("Todos los lotes")}</Link>
        <div>{lots.map((item) => <Link key={item.slug} to={item.path} activeProps={{ "aria-current": "page" }} className="lot-tab">{item.slug === "keishr" ? "Keishr" : t("Café verde Robusta")}</Link>)}</div>
      </nav>
      <div className="page-intro">
        <div className="eyebrow">{t(lot.category)} · {t("COSECHA")} {lot.harvest}</div>
        <h1>{t(lot.title)}</h1>
        <p>{t(lot.subtitle)}</p>
      </div>
      <div className="lot-detail-photo"><LotPhoto lot={lot} priority /></div>
      <section aria-labelledby="technical-heading">
        <div className="section-heading"><h2 id="technical-heading">{t("Ficha técnica")}</h2><span className="status">{t("Muestra B2B")}</span></div>
        <SpecTable rows={lot.specs} />
      </section>
      <div className="lot-request">
        <Link to="/contacto" search={{ asunto: "muestra", lote: lot.slug }} className="solid-button">{t("Solicitar muestra B2B")} <ArrowUpRight size={17} /></Link>
      </div>
      <ComplianceNotice />
    </div>
  );
}