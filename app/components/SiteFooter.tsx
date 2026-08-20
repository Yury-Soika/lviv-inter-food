"use client";

import { MapPin, Phone } from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";
import { ADDRESS_LINES, BUSINESS } from "../lib/business";
import { scrollToSection } from "../lib/smooth-nav";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { OpenStatus } from "./OpenStatus";
import { Wordmark } from "./Wordmark";

export const SiteFooter = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-blue-dark text-white">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Wordmark tone="dark" />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/70">
              {t.footer.tagline}
            </p>
            <OpenStatus variant="bar" className="mt-5 text-sm" />
          </div>

          <div className="md:col-span-3">
            <h2 className="eyebrow mb-4 text-yellow">{t.footer.exploreTitle}</h2>
            <ul className="space-y-3 text-[15px]">
              {t.categories.items.map((c) => (
                <li key={c.id}>
                  <a
                    href="#carry"
                    onClick={(e) => scrollToSection(e, "carry")}
                    className="link-underline text-white/75 transition-colors hover:text-white"
                  >
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="eyebrow mb-4 text-yellow">{t.footer.visitTitle}</h2>
            <address className="space-y-3 not-italic text-[15px] text-white/75">
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 transition-colors hover:text-white"
              >
                <MapPin size={16} className="mt-0.5 shrink-0 text-yellow" aria-hidden />
                <span>
                  {ADDRESS_LINES[0]}
                  <br />
                  {ADDRESS_LINES[1]}
                </span>
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <Phone size={16} className="shrink-0 text-yellow" aria-hidden />
                {BUSINESS.phoneDisplay}
              </a>
            </address>

            <h2 className="eyebrow mb-3 mt-7 text-yellow">{t.footer.hoursTitle}</h2>
            <ul className="space-y-1.5 text-[15px] text-white/75">
              {t.hoursDisplay.map((row) => (
                <li key={row.days} className="flex flex-wrap justify-between gap-x-4">
                  <span>{row.days}</span>
                  <span className="text-white">{row.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-white/15 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-white/50">
            © {new Date().getFullYear()} {BUSINESS.name}. {t.footer.rights}
          </p>
          <div className="flex items-center gap-3">
            <span className="text-[13px] text-white/50">{t.footer.langTitle}</span>
            <LanguageSwitcher variant="bar" />
          </div>
        </div>
      </div>
    </footer>
  );
};
