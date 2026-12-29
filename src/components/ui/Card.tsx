/* ============================================================================
 * MORA HIKING CLUB â€” STANDARDIZED GLASS CARD COMPONENT
 * ----------------------------------------------------------------------------
 *
 * Variants:
 * - "glass"  (default): Frosted translucent panel that adapts to Light & Dark.
 * - "strong" : Higher-opacity frosted glass for forms and dialogs.
 * - "solid"  : Crisp solid surface when maximum contrast is preferred.
 * - "forest" : Deep MHC Forest highlight banner card.
 * ============================================================================ */

import type { ComponentProps } from "react";

export type CardVariant = "glass" | "strong" | "solid" | "forest";

const CARD_VARIANTS: Record<CardVariant, string> = {
  glass: "mhc-glass",
  strong: "mhc-glass-strong",
  solid:
    "border border-[var(--glass-border)] bg-[var(--bg-surface)] shadow-sm",
  forest:
    "mhc-forest-hero border border-white/15 text-white shadow-lg",
};

type CardProps = ComponentProps<"div"> & {
  variant?: CardVariant;
  /** Enable smooth hover lift & emerald border glow for clickable cards. */
  interactive?: boolean;
};

export default function Card({
  children,
  variant = "glass",
  interactive = false,
  className = "",
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      className={`rounded-2xl p-5 sm:p-6 ${CARD_VARIANTS[variant]} ${
        interactive ? "mhc-glass-interactive" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
