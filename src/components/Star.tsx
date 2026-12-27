import type { CSSProperties } from "react";
import { gradient } from "@/lib/accent";

const PATH = "M50 2C52 36 64 48 98 50 64 52 52 64 50 98 48 64 36 52 2 50 36 48 48 36 50 2z";

type Props = { accent?: string; strokeWidth?: number; filled?: boolean };

export function Star({ accent = "star", strokeWidth = 8, filled = false }: Props) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path
        d={PATH}
        fill={filled ? gradient(accent) : "none"}
        stroke={gradient(accent)}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Flat star that stands in when the device can't draw the 3D ones. */
export function FlatStar({ left, top, width }: Pick<CSSProperties, "left" | "top" | "width">) {
  return (
    <div className="sp" style={{ left, top, width }}>
      <Star strokeWidth={2.6} />
    </div>
  );
}
