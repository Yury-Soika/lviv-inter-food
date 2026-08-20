"use client";

import { useEffect, useState } from "react";
import { BUSINESS, CLOSING_SOON_MINUTES, OPENING_HOURS } from "./business";
import { INTL_LOCALE, type Lang } from "../i18n/types";
import type { ResolvedContent } from "../i18n/content";

export type OpenState = "open" | "soon" | "closed";

export type OpenStatus = {
  state: OpenState;
  /** Short headline, e.g. "Open now". */
  label: string;
  /** Supporting detail, e.g. "until 8:00 PM" or "Opens Monday at 9:00 AM". */
  detail: string;
};

const WEEKDAY_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

/** Current wall-clock time at the store, regardless of the visitor's time zone. */
const storeNow = () => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: BUSINESS.timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "";

  const day = WEEKDAY_INDEX[get("weekday")] ?? 0;
  const hour = Number(get("hour")) % 24;
  const minute = Number(get("minute"));

  return { day, minutes: hour * 60 + minute };
};

const formatTime = (minutes: number, locale: string) => {
  const d = new Date(Date.UTC(2000, 0, 1, Math.floor(minutes / 60), minutes % 60));
  return new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(d);
};

const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");

const computeStatus = (t: ResolvedContent, lang: Lang): OpenStatus => {
  const locale = INTL_LOCALE[lang];
  const { day, minutes } = storeNow();
  const today = OPENING_HOURS[day];

  if (today && minutes >= today.open && minutes < today.close) {
    const closesIn = today.close - minutes;
    const detail = fill(t.status.untilClose, { time: formatTime(today.close, locale) });
    return closesIn <= CLOSING_SOON_MINUTES
      ? { state: "soon", label: t.status.closingSoon, detail }
      : { state: "open", label: t.status.open, detail };
  }

  // Closed: find the next opening, starting with later today.
  if (today && minutes < today.open) {
    return {
      state: "closed",
      label: t.status.closed,
      detail: fill(t.status.opensAt, { time: formatTime(today.open, locale) }),
    };
  }

  for (let offset = 1; offset <= 7; offset += 1) {
    const nextDay = (day + offset) % 7;
    const hours = OPENING_HOURS[nextDay];
    if (!hours) continue;
    return {
      state: "closed",
      label: t.status.closed,
      detail: fill(t.status.opensTomorrow, {
        day: t.dayNames[nextDay],
        time: formatTime(hours.open, locale),
      }),
    };
  }

  return { state: "closed", label: t.status.closed, detail: "" };
};

/**
 * Live open/closed status for the store. Returns `null` until after hydration
 * so the server-rendered markup never disagrees with the client.
 */
export const useOpenStatus = (t: ResolvedContent, lang: Lang): OpenStatus | null => {
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(computeStatus(t, lang));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, [t, lang]);

  return status;
};
