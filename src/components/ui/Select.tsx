/* ============================================================================
 * MORA HIKING CLUB â€” STANDARDIZED FORM SELECT COMPONENT
 * ----------------------------------------------------------------------------
 *
 * Matches <Input /> height, borders, Light/Dark glass background, and focus
 * ring so dropdowns look identical across Events, Achievements, and Admin.
 * ============================================================================ */

import type { ComponentProps, ReactNode } from "react";
import { AlertCircle, ChevronDown } from "lucide-react";

type SelectProps = ComponentProps<"select"> & {
  label: string;
  id: string;
  error?: string;
  helperText?: string;
  icon?: ReactNode;
};

export default function Select({
  label,
  id,
  error,
  helperText,
  icon,
  required,
  children,
  className = "",
  ...props
}: SelectProps) {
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

      <div className="relative flex items-center">
        {icon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 text-[var(--text-muted)]"
          >
            {icon}
          </span>
        )}

        <select
          {...props}
          id={id}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`min-h-11 w-full appearance-none rounded-xl border px-4 py-2.5 pr-10 text-sm text-[var(--text-primary)] outline-none transition-all duration-200 cursor-pointer disabled:cursor-not-allowed disabled:opacity-55 ${
            icon ? "pl-10" : ""
          } ${
            error
              ? "border-red-500 bg-[var(--input-bg)] focus:border-red-500 focus:ring-4 focus:ring-red-500/20"
              : "border-[var(--input-border)] bg-[var(--input-bg)] focus:border-[var(--input-border-focus)] focus:ring-4 focus:ring-[var(--focus-ring)]"
          } ${className}`}
        >
          {children}
        </select>

        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 h-4 w-4 text-[var(--text-muted)]"
        />
      </div>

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
