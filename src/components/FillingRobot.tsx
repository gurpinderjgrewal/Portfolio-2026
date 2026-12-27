import type { CSSProperties, ReactNode } from "react";
import { RobotDrawing, SMILE } from "./RobotDrawing";

type Props = { percent: number; mouth?: ReactNode; face: ReactNode };

/** A grey robot with a colour copy on top, uncovered from the bottom up. */
export function FillingRobot({ percent, mouth = SMILE, face }: Props) {
  return (
    <div className="rb" style={{ "--p": percent } as CSSProperties}>
      <RobotDrawing look="grey" mouth={mouth} />
      <RobotDrawing look="colour" mouth={mouth} />
      <svg viewBox="0 0 200 200" aria-hidden="true">
        {face}
      </svg>
    </div>
  );
}
