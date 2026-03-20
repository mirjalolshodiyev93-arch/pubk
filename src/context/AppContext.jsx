import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { translations, langLabels } from "../i18n/translations";
 
// ─────────────────────────────────────────────────────────────
//  THEME CONTEXT
// ─────────────────────────────────────────────────────────────
const ThemeContext = createContext(null);
 
export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(true); // default: dark
 
  useEffect(() => {
    // Persist preference
    const saved = localStorage.getItem("pubg-theme");
    if (saved) setDark(saved === "dark");
  }, []);
 
  const toggleTheme = useCallback(() => {
    setDark(d => {
      const next = !d;
      localStorage.setItem("pubg-theme", next ? "dark" : "light");
      return next;
    });
  }, []);
 
  return (
    <ThemeContext.Provider value={{ dark, toggleTheme }}>
      <div data-theme={dark ? "dark" : "light"}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
 
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}
 
// ─────────────────────────────────────────────────────────────
//  LANGUAGE CONTEXT
// ─────────────────────────────────────────────────────────────
const LangContext = createContext(null);
 
export function LangProvider({ children }) {
  const [lang, setLang] = useState("en");
 
  useEffect(() => {
    const saved = localStorage.getItem("pubg-lang");
    if (saved && translations[saved]) setLang(saved);
  }, []);
 
  const changeLang = useCallback((code) => {
    if (translations[code]) {
      setLang(code);
      localStorage.setItem("pubg-lang", code);
    }
  }, []);
 
  // Dot-notation accessor: t("nav.home") → "Home"
  const t = useCallback((key) => {
    const parts = key.split(".");
    let val = translations[lang];
    for (const p of parts) {
      val = val?.[p];
      if (val === undefined) return key; // fallback: return key itself
    }
    return val ?? key;
  }, [lang]);
 
  return (
    <LangContext.Provider value={{ lang, changeLang, t, langLabels }}>
      {children}
    </LangContext.Provider>
  );
}
 
export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside <LangProvider>");
  return ctx;
}
 