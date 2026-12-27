import type { CSSProperties } from "react";
import type { Accent } from "@/content/portfolio";

const FILL: CSSProperties = { position: "absolute", inset: 0 };

/** The glowing tube around a `.frame`. */
export function Neon({ accent }: { accent: Accent }) {
  return (
    <div className="neon" style={{ "--n": `var(--${accent})` } as CSSProperties} aria-hidden="true">
      <div className="far" style={FILL}>
        <b />
      </div>
      <div className="near" style={FILL}>
        <b />
      </div>
      <b />
      <i className="hot" />
    </div>
  );
}
