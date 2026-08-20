"use client";

import { MapPin, Phone } from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";
import { BUSINESS } from "../lib/business";

/**
 * Fixed call/directions bar on small screens — the two actions a local
 * shopper actually wants, always one tap away.
 */
export const MobileActionBar = () => {
  const { t } = useLanguage();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 shadow-[var(--shadow-float)] backdrop-blur-md md:hidden">
      <div className="grid grid-cols-2 gap-2 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
        <a
          href={BUSINESS.phoneHref}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-blue text-[15px] font-bold text-white transition-colors active:bg-blue-dark"
        >
          <Phone size={16} aria-hidden />
          {t.quick.callNow}
        </a>
        <a
          href={BUSINESS.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-white text-[15px] font-bold text-ink transition-colors active:bg-bg-soft"
        >
          <MapPin size={16} aria-hidden />
          {t.quick.directions}
        </a>
      </div>
    </div>
  );
};
