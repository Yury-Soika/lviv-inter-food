"use client";

import Image from "next/image";
import { Check, Clock, MapPin, Phone, Plus } from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";
import { ADDRESS_LINES, BUSINESS, publicPath } from "../lib/business";
import { OpenStatus } from "./OpenStatus";
import { CategoryIcon } from "./CategoryIcon";
import { scrollToSection } from "../lib/smooth-nav";

export const HomePage = () => {
  const { t } = useLanguage();

  return (
    <main id="content" className="pb-action-bar">
      {/* ---------------------------------------------------------- Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-14 md:px-8 md:pb-24 md:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5 inline-flex items-center gap-2 rounded-full bg-blue/10 px-3 py-1.5 text-blue">
              {t.hero.eyebrow}
            </p>

            <h1 className="text-[2.35rem] font-black leading-[1.15] tracking-tight text-ink min-[400px]:text-[2.65rem] sm:text-6xl sm:leading-[1.1] md:text-[3.5rem]">
              {t.hero.title}{" "}
              <span className="box-decoration-clone bg-yellow/70 px-1.5 text-blue">
                {t.hero.titleAccent}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-soft md:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-blue px-7 py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-blue-dark"
              >
                <Phone size={17} aria-hidden />
                {t.hero.ctaCall}
              </a>
              <a
                href="#carry"
                onClick={(e) => scrollToSection(e, "carry")}
                className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full border-2 border-ink px-7 py-3.5 text-[15px] font-bold text-ink transition-colors hover:border-blue hover:text-blue"
              >
                {t.hero.ctaBrowse}
              </a>
            </div>

            <div className="mt-9 flex items-center gap-2 text-sm">
              <OpenStatus variant="card" />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative">
              <span
                aria-hidden
                className="absolute -right-3 -top-3 z-10 rounded-xl bg-yellow px-3.5 py-2 text-xs font-black uppercase tracking-wide text-blue-dark shadow-[var(--shadow-card)] sm:-right-5 sm:-top-5"
              >
                {BUSINESS.city}, {BUSINESS.region}
              </span>
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border shadow-[var(--shadow-card-hover)] sm:aspect-[5/6]">
                <Image
                  src={publicPath("/images/hero-placeholder.jpg")}
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 1024px) 480px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------- Quick info band */}
      <section className="bg-blue-dark py-10 md:py-12">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:grid-cols-3 md:px-8">
          <div className="flex items-start gap-3">
            <Clock size={20} className="mt-0.5 shrink-0 text-yellow" aria-hidden />
            <div className="min-w-0">
              <p className="eyebrow text-white/60">{t.quick.hoursLabel}</p>
              <OpenStatus variant="bar" className="mt-1 flex-wrap text-sm" />
            </div>
          </div>
          <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3">
            <MapPin size={20} className="mt-0.5 shrink-0 text-yellow" aria-hidden />
            <div className="min-w-0">
              <p className="eyebrow text-white/60">{t.quick.addressLabel}</p>
              <p className="mt-1 text-sm text-white group-hover:text-yellow">{ADDRESS_LINES[0]}</p>
              <p className="text-sm text-white/70">{ADDRESS_LINES[1]}</p>
            </div>
          </a>
          <a href={BUSINESS.phoneHref} className="group flex items-start gap-3">
            <Phone size={20} className="mt-0.5 shrink-0 text-yellow" aria-hidden />
            <div className="min-w-0">
              <p className="eyebrow text-white/60">{t.quick.phoneLabel}</p>
              <p className="mt-1 text-sm font-bold text-white group-hover:text-yellow">
                {BUSINESS.phoneDisplay}
              </p>
            </div>
          </a>
        </div>
      </section>

      {/* --------------------------------------------------------- About */}
      <section id="about" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-4 text-blue">{t.about.eyebrow}</p>
          <h2 className="text-3xl font-extrabold tracking-tight md:text-[2.6rem]">{t.about.title}</h2>
          <div className="mt-6 space-y-4">
            {t.about.body.map((paragraph, i) => (
              <p key={i} className="text-[16px] leading-relaxed text-ink-soft">
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="mx-auto mt-10 grid max-w-md grid-cols-3 gap-3">
            {t.about.stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-bg-soft px-3 py-5">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block text-3xl font-black text-blue md:text-4xl">{stat.value}</span>
                  <span className="mt-1.5 block text-[12px] font-medium leading-snug text-ink-faint">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------------------------------------------------- What We Carry */}
      <section id="carry" className="bg-bg-soft py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="reveal max-w-2xl">
            <p className="eyebrow mb-4 text-blue">{t.categories.eyebrow}</p>
            <h2 className="text-3xl font-extrabold tracking-tight md:text-[2.6rem]">{t.categories.title}</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-ink-soft">{t.categories.subtitle}</p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {t.categories.items.map((cat) => (
              <div
                key={cat.id}
                className="lift reveal flex flex-col rounded-2xl border border-border bg-white p-6 md:p-7"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue text-white">
                  <CategoryIcon name={cat.icon} size={22} />
                </span>

                <h3 className="mt-5 text-xl font-extrabold leading-snug">{cat.name}</h3>
                <p className="mt-2 inline-flex w-fit items-center rounded-full bg-yellow/25 px-2.5 py-1 text-[12px] font-bold uppercase tracking-wide text-yellow-dark">
                  {cat.tagline}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{cat.body}</p>

                <ul className="mt-5 grid grid-cols-1 gap-x-4 gap-y-2 border-t border-border pt-5 sm:grid-cols-2">
                  {cat.items.map((item) => (
                    <li key={item.name} className="flex items-start gap-2 text-[14px] leading-snug text-ink-soft">
                      <Check size={14} className="mt-1 shrink-0 text-blue" aria-hidden />
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- Feature photo */}
      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="reveal grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-4 text-blue">{t.feature.eyebrow}</p>
            <h2 className="text-3xl font-extrabold tracking-tight md:text-[2.6rem]">{t.feature.title}</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-ink-soft">{t.feature.subtitle}</p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-bg-soft px-4 py-2 text-[13px] font-semibold text-ink-soft">
              {t.feature.caption}
            </p>
          </div>
          <div className="lg:col-span-8">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-border shadow-[var(--shadow-card)] sm:aspect-[16/9]">
              <Image
                src={publicPath("/images/store.jpg")}
                alt={t.feature.imageAlt}
                fill
                sizes="(min-width: 1024px) 800px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ Why */}
      <section id="why" className="bg-blue-dark py-20 text-white md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="reveal lg:col-span-5">
              <p className="eyebrow mb-4 text-yellow">{t.why.eyebrow}</p>
              <h2 className="text-3xl font-extrabold tracking-tight md:text-[2.6rem]">{t.why.title}</h2>
              <p className="mt-5 text-[16px] leading-relaxed text-white/75">{t.why.subtitle}</p>

              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-yellow px-6 py-3.5 text-sm font-bold text-blue-dark transition-colors hover:bg-white"
              >
                <MapPin size={16} aria-hidden />
                {t.quick.directions}
              </a>
            </div>

            <ul className="reveal grid gap-4 self-center lg:col-span-7">
              {t.why.reasons.map((reason, i) => (
                <li key={reason.title} className="flex gap-5 rounded-2xl bg-white/8 p-6">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-yellow text-sm font-black text-blue-dark">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold">{reason.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-white/75">{reason.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- Visit */}
      <section id="visit" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="reveal max-w-2xl">
          <p className="eyebrow mb-4 text-blue">{t.visit.eyebrow}</p>
          <h2 className="text-3xl font-extrabold tracking-tight md:text-[2.6rem]">{t.visit.title}</h2>
          <p className="mt-5 text-[16px] leading-relaxed text-ink-soft">{t.visit.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="reveal overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-card)]">
            <div className="relative aspect-[4/3] sm:aspect-[16/10]">
              <iframe
                src={BUSINESS.mapsEmbedUrl}
                title={t.visit.mapAlt}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 bg-blue p-5 text-white">
              <div>
                <p className="eyebrow text-yellow">{t.visit.addressLabel}</p>
                <p className="mt-1 font-extrabold">{ADDRESS_LINES[0]}</p>
                <p className="text-sm text-white/75">{ADDRESS_LINES[1]}</p>
              </div>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-blue transition-transform hover:scale-[1.03]"
              >
                <MapPin size={15} aria-hidden />
                {t.visit.directions}
              </a>
            </div>
          </div>

          <div className="reveal rounded-2xl border border-border bg-white p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="flex items-center gap-2.5 text-xl font-extrabold">
                <Clock size={19} className="text-blue" aria-hidden />
                {t.visit.hoursLabel}
              </h3>
              <OpenStatus variant="card" className="text-sm" />
            </div>

            <dl className="mt-5 divide-y divide-border border-y border-border">
              {t.hoursDisplay.map((row) => (
                <div key={row.days} className="flex justify-between gap-4 py-3 text-[15px]">
                  <dt className="text-ink-soft">{row.days}</dt>
                  <dd className="font-bold text-ink">{row.hours}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex items-start gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-blue" aria-hidden />
              <div>
                <p className="eyebrow text-ink-faint">{t.visit.phoneLabel}</p>
                <a
                  href={BUSINESS.phoneHref}
                  className="link-underline mt-1 inline-block text-[15px] font-bold text-ink hover:text-blue"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ FAQ */}
      <section id="faq" className="bg-bg-soft py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-10 md:grid-cols-12 md:gap-16">
            <div className="reveal md:col-span-4">
              <p className="eyebrow mb-4 text-blue">{t.faq.eyebrow}</p>
              <h2 className="text-3xl font-extrabold tracking-tight md:text-[2.6rem]">{t.faq.title}</h2>
            </div>

            <div className="reveal md:col-span-8">
              {t.faq.items.map((item) => (
                <details
                  key={item.q}
                  className="group border-b border-border first:border-t [&_summary::-webkit-details-marker]:hidden"
                >
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-4 text-lg font-extrabold transition-colors hover:text-blue">
                    {item.q}
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-blue/10 text-blue transition-transform duration-300 group-open:rotate-45">
                      <Plus size={16} aria-hidden />
                    </span>
                  </summary>
                  <p className="pb-5 pr-12 text-[15px] leading-relaxed text-ink-soft">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- Final CTA */}
      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="reveal rounded-3xl bg-yellow px-6 py-14 text-center md:px-16 md:py-20">
          <h2 className="mx-auto max-w-2xl text-3xl font-black tracking-tight text-blue-dark md:text-[2.75rem]">
            {t.cta.title}
          </h2>
          <p className="mx-auto mt-5 max-w-md text-[16px] leading-relaxed text-blue-dark/80">{t.cta.body}</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-blue-dark px-7 py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-ink"
            >
              <Phone size={17} aria-hidden />
              {t.cta.call}
            </a>
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full border-2 border-blue-dark px-7 py-3.5 text-[15px] font-bold text-blue-dark transition-colors hover:bg-blue-dark hover:text-white"
            >
              <MapPin size={17} aria-hidden />
              {t.cta.directions}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};
