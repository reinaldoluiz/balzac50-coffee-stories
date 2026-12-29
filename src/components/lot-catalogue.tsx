import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { lots, type Lot, type LotSpec } from "@/lib/lots";
import { cascaraLegalCopy, cascaraProductCopy } from "@/lib/regulatory-copy";
import botanical from "@/assets/coffee-botanical.asset.json";

function LotPhoto({ lot, priority = false }: { lot: Lot; priority?: boolean }) {
  return (
    <div className={`feature-photo ${lot.slug === "keishr" ? "cascara-photo" : "bean-photo"}`}>
      <img
        src={botanical.url}
        alt={lot.slug === "keishr" ? "Imagen ilustrativa de cáscara seca del fruto del café" : "Imagen ilustrativa de granos de café en un cuenco de cerámica"}
        width={1536}
        height={864}
        {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
      />
    </div>
  );
}

export function SpecTable({ rows }: { rows: readonly LotSpec[] }) {
  return (
    <dl className="spec-table" aria-label="Ficha técnica">
      {rows.map(([label, value]) => (
        <div className="spec-row" key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ComplianceNotice() {
  return <aside className="compliance-notice" aria-label="Información normativa"><p className="legal-note">{cascaraLegalCopy[0]}</p></aside>;
}

export function LotCards() {
  return (
    <div className="feature-grid lot-cards" lang="es">
      {lots.map((lot, index) => (
        <article className="feature-card editorial-lot-card" key={lot.slug}>
          <LotPhoto lot={lot} />
          <div className="lot-card-top"><span className="eyebrow">{lot.category}</span><span className="lot-number">0{index + 1}</span></div>
          <div className="feature-content">
            <span className="status">Cosecha {lot.harvest} · Muestra B2B</span>
            <h3>{lot.title}</h3>
            <p>{lot.subtitle}</p>
            {lot.slug === "keishr" && <p className="lot-card-compliance">{cascaraProductCopy[0]}</p>}
            <Link to={lot.path} className="text-link">Ver ficha técnica <ArrowUpRight size={17} /></Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function LotDetail({ lot }: { lot: Lot }) {
  return (
    <div className="wrap page-body lot-detail" lang="es">
      <nav className="lot-navigation" aria-label="Navegación de lotes">
        <Link to="/lotes" className="text-link">Todos los lotes</Link>
        <div>{lots.map((item) => <Link key={item.slug} to={item.path} activeProps={{ "aria-current": "page" }} className="lot-tab">{item.slug === "keishr" ? "Keishr" : "Café verde Robusta"}</Link>)}</div>
      </nav>
      <div className="page-intro">
        <div className="eyebrow">{lot.category} · COSECHA {lot.harvest}</div>
        <h1>{lot.title}</h1>
        <p>{lot.subtitle}</p>
      </div>
      <div className="lot-detail-photo"><LotPhoto lot={lot} priority /></div>
      <section aria-labelledby="technical-heading">
        <div className="section-heading"><h2 id="technical-heading">Ficha técnica</h2><span className="status">Muestra B2B</span></div>
        <SpecTable rows={lot.specs} />
      </section>
      <div className="lot-request">
        <Link to="/contacto" search={{ asunto: "muestra", lote: lot.slug }} className="solid-button">Solicitar muestra B2B <ArrowUpRight size={17} /></Link>
      </div>
      <ComplianceNotice />
    </div>
  );
}