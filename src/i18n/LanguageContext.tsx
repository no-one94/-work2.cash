import React, { createContext, useContext, useEffect, useState } from "react";
import { translations, type Language, type TranslationsDict } from "../lib/i18n";

export type AppLang = Language;

const LANG_STORAGE_KEY = "saedni_lang_v1";

interface LanguageContextValue {
  lang: AppLang;
  setLang: (lang: AppLang) => void;
  toggleLang: () => void;
  t: (ar: string, en: string) => string;
  dict: TranslationsDict;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<AppLang>(() => {
    try {
      const saved =
        localStorage.getItem(LANG_STORAGE_KEY) ?? localStorage.getItem("saedni_lang");
      return saved === "en" ? "en" : "ar";
    } catch {
      return "ar";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
      localStorage.setItem("saedni_lang", lang);
    } catch {
      // ignore
    }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title =
      lang === "ar" ? "ساعدني — خطة العمل السريع" : "Help me — Quick Action Plan";
  }, [lang]);

  const setLang = (next: AppLang) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === "ar" ? "en" : "ar"));
  const t = (ar: string, en: string) => (lang === "ar" ? ar : en);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t,
        dict: translations[lang] as TranslationsDict,
        isRtl: lang === "ar",
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      lang: "ar",
      setLang: () => {},
      toggleLang: () => {},
      t: (ar: string) => ar,
      dict: translations.ar,
      isRtl: true,
    };
  }
  return ctx;
}
