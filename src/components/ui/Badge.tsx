/* ============================================================================
 * MORA HIKING CLUB â€” STANDARDIZED STATUS & CATEGORY BADGE
 * ----------------------------------------------------------------------------
 *
 * Tuned for legible contrast in both Light and Dark themes.
 * ============================================================================ */

import type { ReactNode } from "react";

export type BadgeTone =
  | "brand"
  | "success"
  | "warning"
  | "danger"
  | "earth"
  | "neutral";

const TONE_STYLES: Record<BadgeTone, string> = {
  brand:
    "border-[#45AC32]/30 bg-[#45AC32]/12 text-[#1F5E16] dark:border-[#45AC32]/35 dark:bg-[#45AC32]/15 dark:text-[#7CE869]",
  success:
    "border-emerald-600/25 bg-emerald-500/12 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-400/15 dark:text-emerald-300",
  warning:
    "border-amber-600/25 bg-amber-500/15 text-amber-900 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300",
  danger:
    "border-red-600/25 bg-red-500/12 text-red-800 dark:border-red-400/30 dark:bg-red-400/15 dark:text-red-300",
  earth:
    "border-[#A9744F]/30 bg-[#A9744F]/14 text-[#7D4F2E] dark:border-[#DCA97E]/30 dark:bg-[#A9744F]/20 dark:text-[#E7BC96]",
  neutral:
    "border-[var(--glass-border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]",
};

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

export default function Badge({
  children,
  tone = "brand",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold tracking-wide ${TONE_STYLES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
