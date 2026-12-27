"use client";

import { useEffect, useRef, useState } from "react";
import { profile, type Accent } from "@/content/portfolio";
import { Star } from "./Star";

const LINKS: { label: string; id: string; accent: Accent }[] = [
  { label: "Work", id: "work", accent: "lime" },
  { label: "Projects", id: "projects", accent: "sky" },
  { label: "Skills", id: "skills", accent: "sun" },
  { label: "Contact", id: "contact", accent: "pink" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    window.addEventListener("pointerdown", closeOutside);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("pointerdown", closeOutside);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <nav ref={nav} className={open ? "open" : undefined} aria-label="Sections">
      <b>{profile.name}</b>
      <button
        ref={button}
        type="button"
        className="menu"
        aria-expanded={open}
        aria-controls="links"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
      >
        <svg
          viewBox="0 0 30 30"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path className="dots" d="M4 7h.01M4 15h.01M4 23h.01" stroke="#b9ff8f" strokeWidth="4.5" />
          <path className="m1" d="M11 7h16" />
          <path className="m2" d="M11 15h16" />
          <path className="m3" d="M11 23h16" />
        </svg>
      </button>
      <div className="links" id="links">
        {LINKS.map(({ label, id, accent }) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
            <Star accent={accent} filled />
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
