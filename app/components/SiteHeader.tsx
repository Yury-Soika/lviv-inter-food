"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MapPin, Menu, Phone, X } from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";
import { BUSINESS } from "../lib/business";
import { scrollToSection, scrollToTop } from "../lib/smooth-nav";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { OpenStatus } from "./OpenStatus";
import { Wordmark } from "./Wordmark";

export const SiteHeader = () => {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the sheet on Escape and lock background scrolling while it is open.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50">
      {/* Flat utility strip: live status + language, always solid, no blur. */}
      <div className="bg-blue-dark text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2 md:px-8">
          <OpenStatus className="text-[12px] font-semibold md:text-[13px]" />
          <div className="flex items-center gap-4">
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 text-[13px] text-white/75 transition-colors hover:text-white sm:inline-flex"
            >
              <MapPin size={13} aria-hidden />
              {BUSINESS.street}
            </a>
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`border-b bg-white transition-shadow duration-200 ${
          scrolled ? "border-border shadow-[0_2px_16px_-8px_rgba(15,23,42,0.18)]" : "border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8 md:py-4">
          <Link
            href="/"
            onClick={scrollToTop}
            className="flex items-center gap-3"
            aria-label={`${BUSINESS.name} — ${t.nav.home}`}
          >
            <Wordmark />
          </Link>

          <nav className="hidden items-center gap-7 text-[15px] font-medium lg:flex">
            {t.nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href.slice(1))}
                className="link-underline text-ink-soft transition-colors hover:text-blue"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-blue px-4 text-sm font-bold text-white transition-colors hover:bg-blue-dark md:px-5"
            >
              <Phone size={15} aria-hidden />
              <span className="hidden sm:inline">{BUSINESS.phoneDisplay}</span>
              <span className="sr-only sm:hidden">{t.nav.callLabel}</span>
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-ink transition-colors hover:border-blue hover:text-blue lg:hidden"
            >
              {menuOpen ? <X size={19} aria-hidden /> : <Menu size={19} aria-hidden />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile sheet */}
      {menuOpen && (
        <>
          <button
            type="button"
            tabIndex={-1}
            aria-hidden
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 -z-10 cursor-default bg-ink/30 lg:hidden"
          />
          <div id="mobile-menu" className="animate-menu border-b border-border bg-white shadow-lg lg:hidden">
            <nav className="mx-auto max-w-6xl px-5 py-2">
              {t.nav.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    scrollToSection(e, link.href.slice(1));
                    setMenuOpen(false);
                  }}
                  className="flex min-h-14 items-center justify-between border-b border-border font-bold text-lg text-ink transition-colors last:border-0 hover:text-blue"
                >
                  {link.name}
                  <span aria-hidden className="text-ink-faint">
                    →
                  </span>
                </a>
              ))}
            </nav>
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 pb-5">
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold text-ink-soft transition-colors hover:border-blue hover:text-blue"
              >
                <MapPin size={15} aria-hidden />
                {t.quick.directions}
              </a>
              <LanguageSwitcher variant="panel" />
            </div>
          </div>
        </>
      )}
    </header>
  );
};
