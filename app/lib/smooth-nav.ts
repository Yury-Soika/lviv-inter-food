"use client";

import type { MouseEvent } from "react";

/**
 * Smooth-scrolls to an in-page section without writing a `#hash` into the
 * URL (unlike a plain anchor click, which appends it via the browser's
 * default navigation before JS ever runs).
 */
export const scrollToSection = (event: MouseEvent, id: string) => {
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
};

/** Scrolls back to the top of the page — used by the header logo. */
export const scrollToTop = (event: MouseEvent) => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
};
