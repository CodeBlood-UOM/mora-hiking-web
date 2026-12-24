import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "secondary" | "outline";
  loading?: boolean;
};

const variants = {
  primary: "bg-forest text-white hover:bg-deep",
  secondary: "bg-deep text-white hover:bg-forest",
  outline: "border border-forest text-forest hover:bg-forest hover:text-white",
};

export default function Button({
  children,
  variant = "primary",
  loading = false,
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
      className={`inline-flex min-h-11 items-center justify-center
        gap-2 rounded-xl px-5 py-3 text-sm font-semibold
        transition-colors duration-200
        focus-visible:outline-2 focus-visible:outline-offset-4
        focus-visible:outline-forest
        disabled:cursor-not-allowed disabled:opacity-50
        ${variants[variant]} ${className}`}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}