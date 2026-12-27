"use client";

import { useEffect } from "react";
import "@/lib/start-guard";

/** Tells the start guard that React is running. */
export function SiteStarted() {
  useEffect(() => {
    window.__siteStarted = true;
    document.documentElement.classList.remove("did-not-start");
  }, []);
  return null;
}
