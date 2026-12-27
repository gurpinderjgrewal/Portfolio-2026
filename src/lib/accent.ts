import type { CSSProperties } from "react";
import type { Accent } from "@/content/portfolio";

/** Inline style that sets the gradient used by `.g`, bars, tags and cards. */
export const accentStyle = (accent: Accent, extra: Record<string, string> = {}) =>
  ({ "--g": `var(--${accent})`, ...extra }) as CSSProperties;

export const gradient = (id: string) => `url(#${id})`;
