"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { copy, languages, type CopyKey, type Language } from "@/lib/copy";

const storageKey = "good-wok-language";
const languageEvent = "good-wok-language-change";
let memoryLanguage: Language = "pt-PT";

function subscribe(onChange: () => void) {
  window.addEventListener(languageEvent, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(languageEvent, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function readLanguage(): Language {
  try {
    return window.localStorage.getItem(storageKey) === "en" ? "en" : "pt-PT";
  } catch {
    return memoryLanguage;
  }
}

function setLanguage(language: Language) {
  memoryLanguage = language;
  try {
    window.localStorage.setItem(storageKey, language);
  } catch {
    // The current visit can still use the selected language.
  }
  window.dispatchEvent(new Event(languageEvent));
}

const LanguageContext = createContext<Language>("pt-PT");

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(subscribe, readLanguage, () => "pt-PT" as const);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return <LanguageContext.Provider value={language}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const language = useContext(LanguageContext);
  return { language, t: copy[language] };
}

export function Text({ id }: { id: CopyKey }) {
  const { t } = useLanguage();
  return t[id];
}

export function LanguageToggle() {
  const { language, t } = useLanguage();

  return (
    <div className="language-toggle" role="group" aria-label={t.language}>
      {languages.map((option) => (
        <button
          key={option}
          type="button"
          lang={option}
          aria-label={option === "pt-PT" ? "Português" : "English"}
          aria-pressed={option === language}
          onClick={() => setLanguage(option)}
        >
          {option === "pt-PT" ? "PT" : "EN"}
        </button>
      ))}
    </div>
  );
}
