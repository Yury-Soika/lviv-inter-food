"use client";

import { useLanguage } from "../i18n/LanguageProvider";

export const SkipLink = () => {
  const { t } = useLanguage();

  return (
    <a
      href="#content"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-blue focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
    >
      {t.nav.skip}
    </a>
  );
};
