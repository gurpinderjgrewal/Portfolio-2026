"use client";

import { useEffect } from "react";
import { ErrorScreen } from "@/components/ErrorScreen";
import { CRASHED } from "@/components/error-messages";

/** Shown when something on the page crashes. */
export default function PageError({ error }: { error: Error }) {
  useEffect(() => console.error("The page crashed:", error), [error]);
  return <ErrorScreen {...CRASHED} />;
}
