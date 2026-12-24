import type { ComponentProps } from "react";

export default function Card({
  children,
  className = "",
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={`rounded-2xl border border-forest/10
        bg-white p-5 shadow-sm sm:p-6 ${className}`}
    >
      {children}
    </div>
  );
}