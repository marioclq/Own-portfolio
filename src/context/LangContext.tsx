import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { UI, type Lang, type UIKey } from "@/lib/data";

type LangContextValue = {
  lang: Lang;
  toggle: () => void;
  t: (key: UIKey) => string;
};

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem("lang") as Lang) || "es");

  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const value: LangContextValue = {
    lang,
    toggle: () => setLang((l) => (l === "es" ? "en" : "es")),
    t: (key) => UI[lang][key],
  };

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}
