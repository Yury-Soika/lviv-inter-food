"use client";

import { useLanguage } from "../i18n/LanguageProvider";
import { LANGS, LANG_LABELS, LANG_NAMES } from "../i18n/types";

type Props = {
  /** `bar` sits on the dark utility strip, `panel` on white surfaces. */
  variant?: "bar" | "panel";
  className?: string;
};

export const LanguageSwitcher = ({ variant = "bar", className = "" }: Props) => {
  const { lang, setLang, t } = useLanguage();

  const onBar = variant === "bar";

  return (
    <div
      role="group"
      aria-label={t.nav.langLabel}
      className={`inline-flex items-center gap-0.5 rounded-full p-0.5 ${
        onBar ? "bg-white/10" : "border border-border bg-bg-soft"
      } ${className}`}
    >
      {LANGS.map((code) => {
        const active = code === lang;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            aria-label={LANG_NAMES[code]}
            className={`min-w-11 rounded-full px-3 py-1.5 text-xs font-bold tracking-wider transition-colors ${
              active
                ? onBar
                  ? "bg-yellow text-blue-dark"
                  : "bg-blue text-white"
                : onBar
                  ? "text-white/80 hover:text-white"
                  : "text-ink-soft hover:text-blue"
            }`}
          >
            {LANG_LABELS[code]}
          </button>
        );
      })}
    </div>
  );
};
