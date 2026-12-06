import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import pt from "./locales/pt.json";
import es from "./locales/es.json";
import I18nextBrowserLanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(I18nextBrowserLanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      pt: { translation: pt },
      es: { translation: es },
    },
    detection: {
      order: ["querystring", "cookie", "localStorage", "navigator", "htmlTag"],
      caches: ["localStorage", "cookie"],
    },
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  });

const htmlLang: Record<string, string> = { pt: "pt-BR", en: "en", es: "es" };

i18n.on("languageChanged", (lng) => {
  document.documentElement.lang = htmlLang[lng.split("-")[0]] ?? lng;
});

export default i18n;
