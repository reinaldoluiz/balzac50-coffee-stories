import { createContext, useContext } from "react";
import { translateFrench } from "./french";
import { translatePortuguese, translateEnglish } from "./translations";
export type Language = "es" | "pt" | "en" | "fr";
export const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
}>({ language: "es", setLanguage: () => {} });
export function useLanguage() {
  const { language, setLanguage } = useContext(LanguageContext);
  return {
    language,
    setLanguage,
    t: (es: string, pt = translatePortuguese(es), en = translateEnglish(es), fr = translateFrench(es)) =>
      language === "fr" ? fr : language === "pt" ? pt : language === "en" ? en : es,
  };
}
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — Balzac50` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Balzac50` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
