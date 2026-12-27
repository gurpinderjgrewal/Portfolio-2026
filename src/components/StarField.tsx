"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/** The canvas behind the page. If 3D isn't available, the flat stars stay visible instead. */
export function StarField() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [on, setOn] = useState(false);
  const calm = useReducedMotion();

  useEffect(() => {
    let stopped = false;
    let remove: (() => void) | undefined;
    import("@/lib/star-scene")
      .then(({ createStarScene }) => {
        if (stopped || !canvas.current) return;
        remove = createStarScene(canvas.current, { calm, onLost: () => setOn(false) });
        setOn(true);
      })
      .catch((error) => console.warn("3D stars are off:", error));
    return () => {
      stopped = true;
      remove?.();
    };
  }, [calm]);

  return <canvas ref={canvas} className={on ? "star-field on" : "star-field"} aria-hidden="true" />;
}
