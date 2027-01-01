/* ============================================================================
 * MORA HIKING CLUB â€” STANDARDIZED FORM INPUT COMPONENT
 * ----------------------------------------------------------------------------
 *
 * Features:
 * - Consistent Light & Dark frosted glass styling across all forms.
 * - Accessible label, optional required asterisk, helper text, and error alert.
 * - Optional leading icon and optional right-side action (e.g. password toggle).
 * - Clean read-only visual state so locked fields are immediately clear.
 * ============================================================================ */

import type { ComponentProps, ReactNode } from "react";
import { AlertCircle } from "lucide-react";

type InputProps = ComponentProps<"input"> & {
  label: string;
  id: string;
  error?: string;
  helperText?: string;
  icon?: ReactNode;
  rightSlot?: ReactNode;
};

export default function Input({
  label,
  id,
  error,
  helperText,
  icon,
  rightSlot,
  readOnly,
  required,
  className = "",
  ...props
}: InputProps) {
  const describedBy =
    error
      ? `${id}-error`
      : helperText
        ? `${id}-help`
        : props["aria-describedby"];

  return (
    <div className="flex w-full flex-col gap-1.5">
      {/* Field label */}
      <label
        htmlFor={id}
        className="text-sm font-semibold text-[var(--text-primary)]"
      >
        {label}
        {required && (
          <span className="ml-1 text-[#45AC32]" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {/* Input container with optional icon and right slot */}
      <div className="relative flex items-center">
        {icon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 text-[var(--text-muted)]"
          >
            {icon}
          </span>
        )}

        <input
          {...props}
          id={id}
          readOnly={readOnly}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`min-h-11 w-full rounded-xl border px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-55 ${
            icon ? "pl-10" : ""
          } ${rightSlot ? "pr-11" : ""} ${
            readOnly
              ? "cursor-not-allowed border-[var(--glass-border)] bg-[var(--input-bg-readonly)] text-[var(--text-muted)]"
              : error
                ? "border-red-500 bg-[var(--input-bg)] focus:border-red-500 focus:ring-4 focus:ring-red-500/20"
                : "border-[var(--input-border)] bg-[var(--input-bg)] focus:border-[var(--input-border-focus)] focus:ring-4 focus:ring-[var(--focus-ring)]"
          } ${className}`}
        />

        {rightSlot && (
          <div className="absolute right-2.5 flex items-center">
            {rightSlot}
          </div>
        )}
      </div>

      {/* Optional helper text */}
      {helperText && !error && (
        <p id={`${id}-help`} className="text-xs text-[var(--text-muted)]">
          {helperText}
        </p>
      )}

      {/* Accessible error message */}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
