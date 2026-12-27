import type { ReactNode } from "react";
import type { Project } from "@/content/portfolio";
import { gradient } from "@/lib/accent";

const NIGHT = "#080410";

function LineArt({ accent, viewBox, children }: { accent: string; viewBox: string; children: ReactNode }) {
  return (
    <svg
      viewBox={viewBox}
      fill="none"
      stroke={gradient(accent)}
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const ART: Record<Project["art"], ReactNode> = {
  pantry: (
    <LineArt accent="lav" viewBox="0 0 420 250">
      <rect x="22" y="14" width="132" height="222" rx="18" />
      <path d="M72 30h32" />
      <path d="M42 74V56h18M134 74V56h-18M42 168v18h18M134 168v18h-18" />
      <circle cx="88" cy="212" r="9" />
      <g stroke={gradient("pink")}>
        <path d="M88 102c-26-12-38 12-28 34 8 18 20 20 28 14 8 6 20 4 28-14 10-22-2-46-28-34z" />
        <path d="M88 100c0-12 6-18 16-20" />
      </g>
      <path d="M176 125h48M210 109l16 16-16 16" stroke={gradient("star")} />
      <path d="M254 56l9 10 16-20M254 118l9 10 16-20M254 180l9 10 16-20" stroke={gradient("lime")} />
      {/* the extra 0.1 keeps the box from being flat, which would hide the gradient */}
      <path d="M304 58h92.1M304 120h62.1M304 182h80.1M304 182.1h80" stroke={gradient("sky")} />
    </LineArt>
  ),
  recipes: (
    <LineArt accent="sun" viewBox="0 0 190 104">
      <path d="M14 46h112c0 34-22 52-56 52S14 80 14 46z" />
      <path d="M42 30c-8-10 8-14 0-24M70 30c-8-10 8-14 0-24M98 30c-8-10 8-14 0-24" />
      <g stroke={gradient("pink")}>
        <circle cx="148" cy="52" r="20" fill={NIGHT} />
        <path d="M163 67l18 20" />
      </g>
    </LineArt>
  ),
  calendar: (
    <LineArt accent="sky" viewBox="0 0 190 104">
      <rect x="8" y="16" width="118" height="82" rx="8" />
      <path d="M8 42h118.1M38 6v20M96 6v20" />
      <path d="M46 70l14 14 28-28" stroke={gradient("lime")} />
      <g stroke={gradient("pink")}>
        <circle cx="156" cy="66" r="24" fill={NIGHT} />
        <path d="M156 52v15l10 7" />
      </g>
    </LineArt>
  ),
};

export const ProjectArt = ({ name }: { name: Project["art"] }) => ART[name];
