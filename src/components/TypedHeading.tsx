"use client";

import { useEffect, useState } from "react";
import { accentStyle } from "@/lib/accent";
import { HEADING_WORDS, TYPING_START, nextTyping } from "@/lib/typing";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export function TypedHeading() {
  const calm = useReducedMotion();
  const [state, setState] = useState(TYPING_START);

  useEffect(() => {
    if (calm) return;
    const next = nextTyping(state, HEADING_WORDS);
    const timer = setTimeout(() => setState(next.state), next.delay);
    return () => clearTimeout(timer);
  }, [calm, state]);

  const text = calm
    ? HEADING_WORDS[HEADING_WORDS.length - 1].text
    : HEADING_WORDS[state.word].text.slice(0, state.length);
  return (
    <span className="t" aria-hidden="true">
      <span className="g type" style={accentStyle("lime")}>
        {text}
      </span>
      {!calm && <span className="caret" />}
    </span>
  );
}
