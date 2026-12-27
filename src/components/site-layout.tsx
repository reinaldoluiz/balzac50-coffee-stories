import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import logo from "@/assets/balzac50-logo.asset.json";
import { LanguageContext, useLanguage, type Language } from "@/lib/i18n";
const paths = ["/", "/origen", "/lote-inicial", "/diario", "/contacto"] as const;
function Navigation({ close }: { close?: () => void }) {
  const { t } = useLanguage();
  const names = [
    t("Inicio", "Início", "Home"),
    t("Origen", "Origem", "Origin"),
    t("Lote inicial", "Lote inicial", "First lot"),
    t("Diario", "Diário", "Journal"),
    t("Contacto", "Contacto", "Contact"),
  ];
  return (
    <>
      {paths.map((path, i) => (
        <Link
          key={path}
          to={path}
          onClick={close}
          activeProps={{ className: "nav-active" }}
          activeOptions={{ exact: true }}
        >
          {names[i]}
        </Link>
      ))}
    </>
  );
}
export function LegalNote() {
  const { t } = useLanguage();
  return (
    <p className="legal-note">
      {t(
        "Documentación, certificaciones y encuadre normativo de lotes y derivados (incluida cáscara/qishr) en validación para la UE.",
        "Documentação, certificações e enquadramento normativo de lotes e derivados (incluindo casca/qishr) em validação para a UE.",
        "Documentation, certifications and regulatory framework for lots and derivatives (including cascara/qishr) under validation for the EU.",
      )}
    </p>
  );
}
function Layout({ children }: { children: ReactNode }) {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
  }, []);
  return (
    <>
      <a className="skip-link" href="#contenido">
        {t("Saltar al contenido", "Ir para o conteúdo", "Skip to content")}
      </a>
      <header className="site-header wrap">
        <Link to="/" aria-label="Balzac50 — Inicio" className="logo-link">
          <img src={logo.url} alt="Balzac50" />
        </Link>
        <nav
          aria-label={t("Navegación principal", "Navegação principal", "Main navigation")}
          className="desktop-nav"
        >
          <Navigation />
        </nav>
        <div className="header-right">
          <div className="languages" aria-label="Idioma">
            {(["es", "pt", "en"] as const).map((lang) => (
              <button key={lang} aria-pressed={language === lang} onClick={() => setLanguage(lang)}>
                {lang.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            className="menu-toggle"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>
      {open && (
        <nav className="mobile-nav">
          <Navigation close={() => setOpen(false)} />
        </nav>
      )}
      <main id="contenido" data-testid={ready ? "site-ready" : "site-loading"}>
        {children}
      </main>
      <footer className="site-footer wrap">
        <div className="footer-top">
          <Link to="/" className="logo-link">
            <img src={logo.url} alt="Balzac50" />
          </Link>
          <p>
            {t(
              "El origen importa. Todo el fruto también.",
              "A origem importa. Todo o fruto também.",
              "Origin matters. So does the whole fruit.",
            )}
          </p>
          <Link to="/contacto" className="text-link">
            {t("Hablemos", "Vamos conversar", "Let’s talk")} <ArrowUpRight size={17} />
          </Link>
        </div>
        <LegalNote />
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Balzac50</span>
          <span>
            {t(
              "Café · Botánica · Territorio",
              "Café · Botânica · Território",
              "Coffee · Botanicals · Territory",
            )}
          </span>
          <Link to="/contacto" search={{ privacidad: true }}>
            {t("Privacidad", "Privacidade", "Privacy")}
          </Link>
        </div>
      </footer>
    </>
  );
}
export function SiteLayout({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("es");
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      <Layout>{children}</Layout>
    </LanguageContext.Provider>
  );
}
