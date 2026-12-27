"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/** Moves its content down more slowly than the page scrolls. Higher speed means more lag. */
export function Parallax({ speed, children }: { speed: number; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion();

  useEffect(() => {
    if (calm) return;
    const slide = () => {
      if (box.current) box.current.style.transform = `translateY(${Math.min(window.scrollY, 900) * speed}px)`;
    };
    slide();
    window.addEventListener("scroll", slide, { passive: true });
    return () => window.removeEventListener("scroll", slide);
  }, [calm, speed]);

  return (
    <div ref={box} className="parallax">
      {children}
    </div>
  );
}
