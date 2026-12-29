/* ============================================================================
 * MORA HIKING CLUB â€” STANDARDIZED BUTTON COMPONENT
 * ----------------------------------------------------------------------------
 *
 * Usage:
 *   <Button variant="primary" size="md" loading={submitting}>Save</Button>
 *   <Link href="/events" className={buttonClasses({ variant: "outline" })}>
 *     Browse Events
 *   </Link>
 *
 * Exporting `buttonClasses` lets <Link> elements match <Button> identically
 * across every page without nesting interactive elements.
 * ============================================================================ */

import type { ComponentProps } from "react";
import { Loader2 } from "lucide-react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger";

export type ButtonSize = "sm" | "md" | "lg";

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  // Primary CTA: Brand forest-to-trail gradient with smooth hover glow
  primary: "mhc-btn-primary border border-transparent text-white",

  // Secondary CTA: Frosted glass surface with subtle brand tint
  secondary:
    "border border-[var(--glass-border)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--glass-border-hover)] hover:bg-[var(--glass-bg-hover)]",

  // Outline CTA: Crisp bordered button for secondary actions
  outline:
    "border border-[var(--input-border)] bg-[var(--glass-bg)] text-[var(--text-primary)] backdrop-blur-md hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent-text)] hover:bg-[var(--glass-bg-hover)]",

  // Ghost CTA: Minimal low-emphasis button for navbar links and toolbars
  ghost:
    "border border-transparent bg-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]",

  // Danger CTA: Destructive actions (reject, delete, sign out confirmation)
  danger:
    "border border-red-500/30 bg-red-600/12 text-red-700 hover:bg-red-600 hover:text-white dark:border-red-400/30 dark:bg-red-500/15 dark:text-red-300 dark:hover:bg-red-600 dark:hover:text-white",
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: "min-h-9 rounded-lg px-3.5 py-2 text-xs",
  md: "min-h-11 rounded-xl px-5 py-2.5 text-sm",
  lg: "min-h-12 rounded-xl px-6 py-3 text-base",
};

/** Build standardized button classes for both <Button> and <Link>. */
export function buttonClasses({
  variant = "primary",
  size = "md",
  className = "",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return [
    "inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap cursor-pointer",
    "transition-all duration-200 active:scale-[0.98]",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)]",
    "disabled:cursor-not-allowed disabled:opacity-55 disabled:active:scale-100",
    VARIANT_STYLES[variant],
    SIZE_STYLES[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  loadingText?: string;
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  loadingText,
  disabled,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading}
      className={buttonClasses({ variant, size, className })}
    >
      {loading && (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      )}
      {loading ? (loadingText ?? "Please wait...") : children}
    </button>
  );
}
