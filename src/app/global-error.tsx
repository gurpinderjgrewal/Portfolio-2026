"use client";

import { ErrorScreen } from "@/components/ErrorScreen";
import { CRASHED } from "@/components/error-messages";
import { SvgGradients } from "@/components/SvgGradients";
import "./globals.css";

/** Last resort: shown when the layout itself crashes, so it brings its own html and body. */
export default function GlobalError() {
  return (
    <html lang="en">
      <body>
        <SvgGradients />
        <ErrorScreen {...CRASHED} />
      </body>
    </html>
  );
}
