/* ============================================================================
 * MORA HIKING CLUB â€” ROOT LAYOUT
 * ----------------------------------------------------------------------------
 *
 * What this file does:
 * - Loads global Light/Dark glass styling and Lato typography (globals.css).
 * - Runs a tiny inline script before first paint to restore saved Light/Dark
 *   theme with zero flash.
 * - Wraps the entire app in ThemeProvider + AuthProvider with shared Navbar
 *   and Footer.
 * ============================================================================ */

import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/lato/latin-300.css";
import "@fontsource/lato/latin-400.css";
import "@fontsource/lato/latin-400-italic.css";
import "@fontsource/lato/latin-700.css";
import "@fontsource/lato/latin-900.css";
import { AuthProvider } from "@/hooks/useAuth";
import { ThemeProvider } from "@/hooks/useTheme";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "Mora Hiking Club | University of Moratuwa",
  description:
    "Official website of the Mora Hiking Club at the University of Moratuwa. The Trail Never Ends.",
  icons: {
    icon: "/brand/icon-color.png",
  },
};

/**
 * Tiny no-flash script that runs before React hydrates.
 * Checks saved user choice in localStorage first, then falls back to OS theme.
 */
const THEME_INIT_SCRIPT = `
(function () {
  try {
    var saved = localStorage.getItem("mhc-theme");
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    var theme = saved === "dark" || saved === "light" ? saved : (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <AuthProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
