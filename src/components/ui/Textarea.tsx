/* ============================================================================
 * MORA HIKING CLUB â€” STANDARDIZED FORM TEXTAREA COMPONENT
 * ----------------------------------------------------------------------------
 *
 * Matches <Input /> and <Select /> across all forms in Light & Dark themes.
 * ============================================================================ */

import type { ComponentProps } from "react";
import { AlertCircle } from "lucide-react";

type TextareaProps = ComponentProps<"textarea"> & {
  label: string;
  id: string;
  error?: string;
  helperText?: string;
};

export default function Textarea({
  label,
  id,
  error,
  helperText,
  required,
  rows = 4,
  className = "",
  ...props
}: TextareaProps) {
  const describedBy =
    error
      ? `${id}-error`
      : helperText
        ? `${id}-help`
        : props["aria-describedby"];

  return (
    <div className="flex w-full flex-col gap-1.5">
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

      <textarea
        {...props}
        id={id}
        rows={rows}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={`w-full resize-y rounded-xl border px-4 py-3 text-sm leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-55 ${
          error
            ? "border-red-500 bg-[var(--input-bg)] focus:border-red-500 focus:ring-4 focus:ring-red-500/20"
            : "border-[var(--input-border)] bg-[var(--input-bg)] focus:border-[var(--input-border-focus)] focus:ring-4 focus:ring-[var(--focus-ring)]"
        } ${className}`}
      />

      {helperText && !error && (
        <p id={`${id}-help`} className="text-xs text-[var(--text-muted)]">
          {helperText}
        </p>
      )}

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
