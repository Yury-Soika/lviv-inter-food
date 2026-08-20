"use client";

import { useLanguage } from "../i18n/LanguageProvider";
import { useOpenStatus } from "../lib/use-open-status";

const DOT_COLOR = {
  open: "bg-emerald-400",
  soon: "bg-yellow",
  closed: "bg-blue-light",
} as const;

const TEXT_COLOR = {
  open: "text-emerald-700",
  soon: "text-yellow-dark",
  closed: "text-ink-soft",
} as const;

type Props = {
  /** `bar` sits on the dark utility strip, `card` on white/light backgrounds. */
  variant?: "bar" | "card";
  className?: string;
};

export const OpenStatus = ({ variant = "bar", className = "" }: Props) => {
  const { t, lang } = useLanguage();
  const status = useOpenStatus(t, lang);

  if (!status) {
    // Pre-hydration placeholder — same height, no layout shift.
    return (
      <span className={`inline-flex items-center gap-2 ${className}`}>
        <span
          className={`h-1.5 w-1.5 rounded-full ${variant === "bar" ? "bg-white/40" : "bg-border"}`}
        />
        <span className={variant === "bar" ? "text-white/70" : "text-ink-faint"}>
          {t.status.loading}
        </span>
      </span>
    );
  }

  const label = variant === "bar" ? "text-white" : TEXT_COLOR[status.state];
  const detail = variant === "bar" ? "text-white/70" : "text-ink-soft";

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span
        className={`status-dot h-1.5 w-1.5 shrink-0 rounded-full ${DOT_COLOR[status.state]}`}
        aria-hidden
      />
      <span className={`font-semibold ${label}`}>{status.label}</span>
      {status.detail && <span className={detail}>{status.detail}</span>}
    </span>
  );
};
