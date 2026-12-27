import { useId, type ReactNode } from "react";

type Props = { look: "colour" | "grey"; mouth?: ReactNode; children?: ReactNode };

export const SMILE = <path d="M89 119q11 9 22 0" fill="none" />;

/** The robot. Its colours come from the --c1 to --c7 variables in styles/robot.css. */
export function RobotDrawing({ look, mouth = SMILE, children }: Props) {
  const clip = useId();
  return (
    <svg className={`robot-${look}`} viewBox="0 0 200 200" aria-hidden="true">
      <clipPath id={clip}>
        <circle cx="100" cy="100" r="84" />
      </clipPath>
      <circle cx="100" cy="100" r="98" style={{ fill: "var(--c1)" }} />
      <circle cx="100" cy="100" r="86" strokeWidth="4" style={{ fill: "var(--c2)", stroke: "var(--s)" }} />
      <g
        clipPath={`url(#${clip})`}
        strokeWidth="4"
        strokeLinejoin="round"
        strokeLinecap="round"
        style={{ stroke: "var(--s)" }}
      >
        <path d="M30 200c0-38 26-52 70-52s70 14 70 52z" style={{ fill: "var(--c3)" }} />
        <path d="M84 160v16M116 160v16" fill="none" />
        <g className="hd">
          <path d="M86 130h28v20q-14 10-28 0z" style={{ fill: "var(--c4)" }} />
          <path d="M100 52V36" fill="none" />
          <circle cx="100" cy="30" r="8" style={{ fill: "var(--c6)" }} />
          <rect x="50" y="52" width="100" height="84" rx="30" style={{ fill: "var(--c5)" }} />
          <path d="M46 88C46 30 154 30 154 88" fill="none" strokeWidth="13" />
          <path d="M46 88C46 30 154 30 154 88" fill="none" strokeWidth="6" style={{ stroke: "var(--c6)" }} />
          <rect x="36" y="80" width="20" height="34" rx="9" style={{ fill: "var(--c6)" }} />
          <rect x="144" y="80" width="20" height="34" rx="9" style={{ fill: "var(--c6)" }} />
          <circle cx="80" cy="93" r="18" style={{ fill: "var(--c7)" }} />
          <circle cx="120" cy="93" r="18" style={{ fill: "var(--c7)" }} />
          <path d="M98 91h4" fill="none" />
          {mouth}
        </g>
      </g>
      {children}
    </svg>
  );
}
