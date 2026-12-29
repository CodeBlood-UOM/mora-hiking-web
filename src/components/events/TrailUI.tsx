import Image from "next/image";
import type { ComponentProps, ReactNode } from "react";
import { ChevronDown, Loader2, MapPin, MountainSnow } from "lucide-react";

type CardProps = ComponentProps<"div"> & {
  variant: "glass" | "strong";
  interactive?: boolean;
};

export function Card({ variant, interactive, className = "", ...props }: CardProps) {
  const surface = variant === "strong" ? "mhc-glass-strong" : "mhc-glass";
  return (
    <div
      {...props}
      className={`rounded-2xl ${surface} ${interactive ? "mhc-glass-interactive" : ""} ${className}`}
    />
  );
}

type BadgeProps = ComponentProps<"span"> & { tone: "brand" | "earth" };

export function Badge({ tone, ...props }: BadgeProps) {
  const color = tone === "brand"
    ? "border-[#45AC32]/30 bg-[#45AC32]/12 text-[var(--brand-accent-text)]"
    : "border-[#A9744F]/30 bg-[#A9744F]/14 text-[var(--brand-earth-text)]";
  return (
    <span
      {...props}
      className={`inline-flex max-w-full rounded-full border px-3 py-1 text-xs font-bold tracking-wide ${color}`}
    />
  );
}

const buttonStyles = {
  primary: "mhc-btn-primary border-transparent text-white",
  outline: "border-[var(--input-border)] bg-[var(--glass-bg)] text-[var(--text-primary)] hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent-text)] hover:bg-[var(--glass-bg-hover)]",
  hero: "border-white/30 bg-white/10 text-white hover:border-[#7CE869] hover:bg-white/18",
};

type ButtonStyle = { variant?: keyof typeof buttonStyles; size?: "sm" | "md" };

export function buttonClasses({ variant = "primary", size = "md" }: ButtonStyle = {}) {
  const spacing = size === "sm"
    ? "min-h-9 rounded-lg px-3.5 py-2 text-xs"
    : "min-h-11 rounded-xl px-5 py-2.5 text-sm";
  return `inline-flex max-w-full cursor-pointer items-center justify-center gap-2 border text-center font-semibold backdrop-blur-md transition-colors disabled:cursor-not-allowed disabled:opacity-55 ${spacing} ${buttonStyles[variant]}`;
}

type ButtonProps = ComponentProps<"button"> & ButtonStyle & {
  loading?: boolean;
  loadingText?: string;
};

export function Button({
  variant, size, loading, loadingText, children, disabled, type = "button", ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={buttonClasses({ variant, size })}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading}
    >
      {loading && <Loader2 size={16} className="motion-safe:animate-spin" aria-hidden="true" />}
      {loading ? loadingText : children}
    </button>
  );
}

type FieldProps = {
  id: string;
  label: string;
  required?: boolean;
  icon?: ReactNode;
  helperText?: string;
};

function Field({ id, label, required, icon, helperText, children }: FieldProps & { children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-[var(--text-primary)]">
        {label}
        {required && <span className="ml-1 text-[#45AC32]" aria-hidden="true">*</span>}
      </label>
      <div className="relative flex items-center text-[var(--text-muted)]">
        {icon && <span aria-hidden="true" className="pointer-events-none absolute left-3.5">{icon}</span>}
        {children}
      </div>
      {helperText && <p id={id + "-help"} className="text-xs text-[var(--text-muted)]">{helperText}</p>}
    </div>
  );
}

export function Input({ label, icon, helperText, ...props }: FieldProps & ComponentProps<"input">) {
  return (
    <Field id={props.id} label={label} required={props.required} icon={icon} helperText={helperText}>
      <input
        {...props}
        aria-describedby={helperText ? props.id + "-help" : props["aria-describedby"]}
        className={icon ? "pl-10 pr-4" : "px-4"}
      />
    </Field>
  );
}

export function Select({ label, icon, ...props }: Omit<FieldProps, "helperText"> & ComponentProps<"select">) {
  return (
    <Field id={props.id} label={label} required={props.required} icon={icon}>
      <select {...props} className={`cursor-pointer appearance-none pr-10 ${icon ? "pl-10" : "pl-4"}`} />
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 size-4" />
    </Field>
  );
}

export function Textarea({ label, ...props }: Pick<FieldProps, "label" | "id"> & ComponentProps<"textarea">) {
  return (
    <Field id={props.id} label={label} required={props.required}>
      <textarea {...props} className="resize-y px-4 leading-relaxed" />
    </Field>
  );
}

/** Signature MHC dashed trail separator between Activities and Explore. */
export function TrailDivider() {
  return (
    <div className="mhc-trail-divider my-12" aria-hidden="true">
      <span className="mhc-trail-divider-line" />
      <MapPin className="h-5 w-5 shrink-0 text-[#45AC32]" />
    </div>
  );
}

/** Section heading bar with optional badge count or action link on the right. */
export function SectionHeading({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow?: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--brand-accent-text)]">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-1 text-2xl font-black tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {title}
        </h2>
      </div>
      {children && (
        <div className="flex flex-wrap items-center gap-3">{children}</div>
      )}
    </div>
  );
}

/** Frosted glass loading indicator featuring the official MHC icon. */
export function TrailLoader() {
  return (
    <Card
      variant="glass"
      role="status"
      className="flex flex-col items-center justify-center gap-4 py-14 text-center"
    >
      <div className="trail-loader-icon flex h-16 w-16 items-center justify-center rounded-2xl bg-[#06382D] p-3">
        <Image
          src="/brand/icon-white.png"
          width={64}
          height={64}
          unoptimized
          alt=""
          className="h-full w-full object-contain"
        />
      </div>
      <p className="text-sm font-semibold text-[var(--text-secondary)]">
        Loading trail data...
      </p>
    </Card>
  );
}

/** Frosted glass empty state card. */
export function EmptyState({ children }: { children: ReactNode }) {
  return (
    <Card
      variant="glass"
      className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center"
    >
      <MountainSnow
        className="h-10 w-10 text-[#45AC32]"
        aria-hidden="true"
      />
      <div className="flex flex-col items-center gap-3 text-sm text-[var(--text-secondary)]">
        {children}
      </div>
    </Card>
  );
}
