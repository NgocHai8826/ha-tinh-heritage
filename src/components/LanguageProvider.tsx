"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";

export type AppLanguage = "vi" | "en";

const STORAGE_KEY = "ht-heritage-lang";
const LANG_EVENT = "ht-heritage-lang-change";

interface LanguageContextValue {
  lang: AppLanguage;
  setLang: (next: AppLanguage) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "vi",
  setLang: () => undefined,
  toggleLang: () => undefined,
});

function readStoredLang(): AppLanguage {
  if (typeof window === "undefined") return "vi";
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "vi";
  } catch {
    return "vi";
  }
}

function getServerSnapshot(): AppLanguage {
  return "vi";
}

function subscribeLang(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => undefined;
  const handler = () => onStoreChange();
  window.addEventListener(LANG_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(LANG_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lang = useSyncExternalStore(
    subscribeLang,
    readStoredLang,
    getServerSnapshot
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === "en"
        ? "Ha Tinh Heritage Journey | Hong Mountain, La River & Vi-Giam"
        : "Hành Trình Di Sản Hà Tĩnh | Non Hồng Sông La & Điệu Ví Giặm";
  }, [lang]);

  const setLang = useCallback((next: AppLanguage) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.lang = next;
      document.title =
        next === "en"
          ? "Ha Tinh Heritage Journey | Hong Mountain, La River & Vi-Giam"
          : "Hành Trình Di Sản Hà Tĩnh | Non Hồng Sông La & Điệu Ví Giặm";
      window.dispatchEvent(new Event(LANG_EVENT));
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleLang = useCallback(() => {
    const current = readStoredLang();
    const next: AppLanguage = current === "vi" ? "en" : "vi";
    setLang(next);
  }, [setLang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
