"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import type { ReactNode } from "react";
import { content, type ResolvedContent } from "./content";
import { HTML_LANG, LANGS, type Lang } from "./types";

const STORAGE_KEY = "lif_lang";
const DEFAULT_LANG: Lang = "en";

const isLang = (value: unknown): value is Lang =>
  typeof value === "string" && (LANGS as string[]).includes(value);

/* ------------------------------------------------------------------ *
 * Language store
 * Kept outside React so the provider can hydrate against the server's
 * default and then swap to the visitor's saved (or browser) language
 * without a mismatch, and so a change in one tab reaches the others.
 * ------------------------------------------------------------------ */

const listeners = new Set<() => void>();
let snapshot: Lang | null = null;

const readPreferred = (): Lang => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLang(stored)) return stored;
  } catch {
    // ignore storage errors (private mode, disabled cookies)
  }
  // No saved choice yet — fall back to the browser's language so Ukrainian
  // and Russian speakers land on their own language.
  const match = navigator.languages
    ?.map((tag) => LANGS.find((code) => tag.toLowerCase().startsWith(code)))
    .find(Boolean);
  return match ?? DEFAULT_LANG;
};

const emit = () => listeners.forEach((listener) => listener());

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY) return;
    snapshot = isLang(e.newValue) ? e.newValue : DEFAULT_LANG;
    emit();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
};

const getSnapshot = (): Lang => {
  if (snapshot === null) snapshot = readPreferred();
  return snapshot;
};

const getServerSnapshot = (): Lang => DEFAULT_LANG;

const writeLang = (next: Lang) => {
  snapshot = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // ignore storage errors
  }
  // Keep <html lang> truthful for screen readers and search engines.
  document.documentElement.lang = HTML_LANG[next];
  emit();
};

/* ------------------------------------------------------------------ *
 * Provider
 * ------------------------------------------------------------------ */

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: ResolvedContent;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const setLang = useCallback((next: Lang) => writeLang(next), []);

  const value = useMemo(() => ({ lang, setLang, t: content[lang] }), [lang, setLang]);

  return (
    <LanguageContext.Provider value={value}>
      {/* Syncs <html lang> for the language restored on first paint. */}
      <HtmlLangSync lang={lang} />
      {children}
    </LanguageContext.Provider>
  );
};

/** Mirrors the active language onto <html lang> — an external-DOM sync. */
const HtmlLangSync = ({ lang }: { lang: Lang }) => {
  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
  }, [lang]);
  return null;
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
};
