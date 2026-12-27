import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ErrorScreen } from "@/components/ErrorScreen";
import { CRASHED } from "@/components/error-messages";
import { SiteStarted } from "@/components/SiteStarted";
import { SvgGradients } from "@/components/SvgGradients";
import { profile } from "@/content/portfolio";
import { START_GUARD } from "@/lib/start-guard";
import "./globals.css";

export const metadata: Metadata = { title: `${profile.name} portfolio`, description: profile.intro };
export const viewport: Viewport = { themeColor: "#080410", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: START_GUARD }} />
        <noscript>
          <style>{"#load{display:none!important}body{overflow:auto!important}"}</style>
        </noscript>
        <SvgGradients />
        <SiteStarted />
        <div className="page">{children}</div>
        {/* Hidden unless the site can't start. It comes last, and is marked, so search results don't quote it. */}
        <div className="start-failed" data-nosnippet>
          <ErrorScreen {...CRASHED} />
        </div>
      </body>
    </html>
  );
}
