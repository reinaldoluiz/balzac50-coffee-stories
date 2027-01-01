import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cascaraLegalCopy } from "@/lib/regulatory-copy";
import logo from "@/assets/balzac50-logo.asset.json";
import { LanguageContext, useLanguage, type Language } from "@/lib/i18n";
import { frenchPageMeta, portuguesePageMeta, englishPageMeta } from "@/lib/page-translations";
const paths = ["/", "/origen", "/lotes", "/diario", "/contacto"] as const;
function Navigation({ close }: { close?: () => void }) {
  const { t } = useLanguage();
  const names = [
    t("Inicio", "Início", "Home"),
    t("Origen", "Origem", "Origin"),
    t("Lotes", "Lotes", "Lots"),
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
          activeOptions={{ exact: path !== "/lotes" }}
        >
          {names[i]}
        </Link>
      ))}
    </>
  );
}
export function LegalNote() {
  const { t } = useLanguage();
  return <p className="legal-note">{t(...cascaraLegalCopy)}</p>;
}
function Layout({ children }: { children: ReactNode }) {
  const { language, setLanguage, t } = useLanguage();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const navigationStatus = useRouterState({ select: (state) => state.status });
  useEffect(() => {
    if (language === "es" || navigationStatus !== "idle") return;
    const translations = language === "pt" ? portuguesePageMeta : language === "en" ? englishPageMeta : frenchPageMeta;
    const metadata = translations[pathname.replace(/\/$/, "") || "/"];
    if (!metadata) return;
    const originalTitle = document.title;
    document.title = `${metadata.title} — Balzac50`;
    const originals: [Element, string][] = [];
    for (const [selector, content] of [
      ['meta[name="description"]', metadata.description],
      ['meta[property="og:title"]', `${metadata.title} — Balzac50`],
      ['meta[property="og:description"]', metadata.description],
    ] as const) {
      for (const element of document.querySelectorAll(selector)) {
        originals.push([element, element.getAttribute("content") ?? ""]);
        element.setAttribute("content", content);
      }
    }
    return () => {
      document.title = originalTitle;
      for (const [element, content] of originals) element.setAttribute("content", content);
    };
  }, [language, pathname, navigationStatus]);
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
        <Link to="/" aria-label={t("Balzac50 — Inicio")} className="logo-link">
          <img src={logo.url} alt="Balzac50" />
        </Link>
        <nav
          aria-label={t("Navegación principal", "Navegação principal", "Main navigation")}
          className="desktop-nav"
        >
          <Navigation />
        </nav>
        <div className="header-right">
          <div className="languages" aria-label={t("Idioma")}>
            {(["es", "pt", "en", "fr"] as const).map((lang) => (
              <button key={lang} aria-pressed={language === lang} onClick={() => setLanguage(lang)}>
                {lang.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            className="menu-toggle"
            aria-label={open ? t("Cerrar menú") : t("Abrir menú")}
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
