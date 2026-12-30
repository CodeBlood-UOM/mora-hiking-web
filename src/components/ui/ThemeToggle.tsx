/* ============================================================================
 * MORA HIKING CLUB â€” LIGHT / DARK THEME TOGGLE BUTTON
 * ----------------------------------------------------------------------------
 *
 * Uses CSS `dark:hidden` / `hidden dark:block` on the icons so there is zero
 * flicker or React hydration mismatch on initial page load.
 * ============================================================================ */

"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

interface ThemeToggleProps {
  /** Show a text label beside the icon (useful inside mobile drawer menus). */
  showLabel?: boolean;
  className?: string;
}

export default function ThemeToggle({
  showLabel = false,
  className = "",
}: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        theme === "dark"
          ? "Switch to light theme"
          : "Switch to dark theme"
      }
      title={
        theme === "dark"
          ? "Switch to Light Mode"
          : "Switch to Dark Mode"
      }
      className={`inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-3 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-md transition-all duration-200 hover:border-[var(--glass-border-hover)] hover:bg-[var(--glass-bg-hover)] active:scale-95 cursor-pointer ${
        showLabel ? "w-full justify-between px-4" : "w-10 px-0"
      } ${className}`}
    >
      {showLabel && (
        <span>
          <span className="dark:hidden">Dark Mode</span>
          <span className="hidden dark:inline">Light Mode</span>
        </span>
      )}

      {/* Moon icon visible in Light mode -> click to switch to Dark mode */}
      <Moon
        className="h-[18px] w-[18px] text-[#06382D] transition-transform duration-300 dark:hidden"
        aria-hidden="true"
      />

      {/* Sun icon visible in Dark mode -> click to switch to Light mode */}
      <Sun
        className="hidden h-[18px] w-[18px] text-[#72E45F] transition-transform duration-300 dark:block"
        aria-hidden="true"
      />
    </button>
  );
}
