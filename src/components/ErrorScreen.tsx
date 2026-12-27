"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/content/portfolio";
import { accentStyle, gradient } from "@/lib/accent";
import { wait } from "@/lib/progress";
import { FillingRobot } from "./FillingRobot";
import { Neon } from "./Neon";

type Props = {
  title: string;
  text: string;
  button: string;
  /** What the button does after the robot is plugged in. Without it, the page reloads. */
  onFix?: () => void;
};

const DIZZY_FACE = (
  <g fill="none" stroke="#0c0716" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M73 86l14 14M87 86L73 100M113 86l14 14M127 86l-14 14" />
    <path d="M103 121c0 16 14 16 14 0z" fill="#f08be4" strokeWidth="3" />
    <path d="M84 121q5-6 10 0t10 0 10 0 6-1" stroke="#b9b0cc" strokeWidth="4" />
  </g>
);

/** The robot pulled out its own plug. The button plugs it back in, then tries again. */
export function ErrorScreen({ title, text, button, onFix }: Props) {
  const [fixing, setFixing] = useState(false);

  /* A real form, so the button still reloads the page when the site's JavaScript never arrived. */
  const fix = async (event: FormEvent) => {
    event.preventDefault();
    setFixing(true);
    await wait(1100);
    if (onFix) onFix();
    else window.location.reload();
  };

  return (
    <div className="oops">
      <div className="frame">
        <Neon accent="pink" />
        <div className={fixing ? "mess fix" : "mess"} aria-hidden="true">
          <FillingRobot percent={fixing ? 100 : 0} mouth={null} face={DIZZY_FACE} />
          <svg viewBox="0 0 340 190" fill="none" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
            <g className="plug">
              <path d="M-70 150C-10 200 40 178 62 150S60 88 92 92s10 58 60 50" stroke="#a585f8" />
              <path
                d="M152 122h22c14 0 22 8 22 20s-8 20-22 20h-22z"
                fill="#080410"
                stroke={gradient("pink")}
              />
              <path d="M196 133h18M196 151h18" stroke="#f3effb" />
            </g>
            <g className="zap" stroke={gradient("star")} strokeWidth="5">
              <path d="M228 108l-8 14 12-2-6 14" />
              <path d="M236 156l10 8M232 170l4 12" />
            </g>
            <rect x="270" y="92" width="62" height="100" rx="12" stroke={gradient("lime")} />
            <path d="M290 133h.01M290 151h.01" stroke="#b9ff8f" strokeWidth="11" />
            <path d="M313 128v28" stroke="#b9ff8f" strokeWidth="5" />
          </svg>
        </div>
        <h1 className="g" style={accentStyle("pink")}>
          {title}
        </h1>
        <p>{text}</p>
        <form className="btns" onSubmit={fix}>
          <button className="btn" disabled={fixing}>
            {button}
          </button>
          <a className="btn o" href={profile.linkedin} target="_blank" rel="noopener">
            Find me on LinkedIn
          </a>
        </form>
      </div>
    </div>
  );
}
