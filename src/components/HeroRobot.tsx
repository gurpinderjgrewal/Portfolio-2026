"use client";

import { useEffect, useState } from "react";
import { RobotDrawing, SMILE } from "./RobotDrawing";

const INK = "#0c0716";
const GRIN = <path d="M86 117q14 16 28 0z" fill={INK} />;

/** Watches the cursor, blinks, and smiles when clicked. */
export function HeroRobot() {
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [happy, setHappy] = useState(false);
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    const follow = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      setLook({
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: (event.clientY / window.innerHeight) * 2 - 1,
      });
    };
    window.addEventListener("pointermove", follow);
    return () => window.removeEventListener("pointermove", follow);
  }, []);

  useEffect(() => {
    let open: ReturnType<typeof setTimeout>;
    const blink = setInterval(() => {
      setBlinking(true);
      open = setTimeout(() => setBlinking(false), 140);
    }, 3800);
    return () => {
      clearInterval(blink);
      clearTimeout(open);
    };
  }, []);

  useEffect(() => {
    if (!happy) return;
    const calmDown = setTimeout(() => setHappy(false), 1600);
    return () => clearTimeout(calmDown);
  }, [happy]);

  const eye = (x: number) =>
    happy ? (
      <path d={`M${x - 10} 97q10-15 20 0`} fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
    ) : (
      <ellipse cx={x + look.x * 6} cy={93 + look.y * 5} rx="6.5" ry={blinking ? 1 : 8} fill={INK} />
    );

  return (
    <button type="button" className="bot" onClick={() => setHappy(true)} aria-label="Say hello to the robot">
      <RobotDrawing look="colour" mouth={happy ? GRIN : SMILE}>
        {eye(80)}
        {eye(120)}
      </RobotDrawing>
    </button>
  );
}
