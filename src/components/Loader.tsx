"use client";

import { useEffect, useState } from "react";
import { trackProgress, wait } from "@/lib/progress";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { FillingRobot } from "./FillingRobot";

const FONTS = [
  '700 1em "Space Mono"',
  '400 1em "Space Grotesk"',
  '500 1em "Space Grotesk"',
  '700 1em "Space Grotesk"',
];

const EYES = (
  <g className="lids" fill="#0c0716">
    <ellipse cx="80" cy="93" rx="6.5" ry="8" />
    <ellipse cx="120" cy="93" rx="6.5" ry="8" />
  </g>
);

/** Covers the page until the fonts and the 3D stars have arrived. */
export function Loader() {
  const calm = useReducedMotion();
  const [percent, setPercent] = useState(10);
  const [stage, setStage] = useState<"loading" | "done" | "gone">("loading");

  useEffect(() => {
    let stopped = false;
    const site = document.getElementById("site");
    const run = async () => {
      if (site) site.inert = true;
      const fonts = Promise.all(FONTS.map((font) => document.fonts.load(font)));
      await trackProgress([fonts, import("@/lib/star-scene")], {
        from: 40,
        limit: 4000,
        onProgress: (value) => !stopped && setPercent(value),
      });
      await wait(calm ? 150 : 950); // let the robot finish filling up
      if (stopped) return;
      if (site) site.inert = false;
      setStage("done");
      await wait(500);
      if (!stopped) setStage("gone");
    };
    run();
    return () => {
      stopped = true;
      if (site) site.inert = false;
    };
  }, [calm]);

  if (stage === "gone") return null;
  return (
    <div
      id="load"
      className={stage === "done" ? "done" : undefined}
      role="progressbar"
      aria-label="Loading the page"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
    >
      <FillingRobot percent={percent} face={EYES} />
    </div>
  );
}
