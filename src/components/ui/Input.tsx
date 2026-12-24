import type { ComponentProps } from "react";

type InputProps = ComponentProps<"input"> & {
  label: string;
  id: string;
  error?: string;
};

export default function Input({
  label,
  id,
  error,
  className = "",
  ...props
}: InputProps) {
  return (
    <div className="flex w-full flex-col gap-2">
      <label
        htmlFor={id}
        className="text-sm font-medium text-deep"
      >
        {label}
      </label>

      <input
        {...props}
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : props["aria-describedby"]}
        className={`min-h-11 w-full rounded-xl border bg-white
          px-4 py-3 text-base text-deep outline-none
          transition-colors focus:ring-2
          disabled:cursor-not-allowed disabled:opacity-50
          ${error
            ? "border-red-600 focus:ring-red-200"
            : "border-forest/30 focus:border-forest focus:ring-forest/20"
          } ${className}`}
      />

      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}