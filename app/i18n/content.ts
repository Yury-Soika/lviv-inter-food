import type { Content, Lang } from "./types";
import { en } from "./en";
import { uk } from "./uk";
import { ru } from "./ru";

export type ResolvedContent = Content;

export const content: Record<Lang, ResolvedContent> = { en, uk, ru };

export { en, uk, ru };
