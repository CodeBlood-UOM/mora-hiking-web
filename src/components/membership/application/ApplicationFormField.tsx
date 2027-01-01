
"use client";

import { LockKeyhole } from "lucide-react";

import Input from "@/components/ui/Input";

import type {
  MembershipApplicationField,
} from "@/types/membership";

import {
  MEMBERSHIP_APPLICATION_FIELD_LIMITS,
} from "@/lib/membership-application-validation";

interface ApplicationFormFieldProps {
  name: MembershipApplicationField | "email";
  label: string;
  value: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  type?: "text" | "email" | "tel" | "date";
  required?: boolean;
  readOnly?: boolean;
  disabled?: boolean;
  autoComplete?: string;
  placeholder?: string;
  help?: string;
  error?: string;
}

export default function ApplicationFormField({
  name,
  label,
  value,
  onChange,
  onBlur,
  type = "text",
  required = false,
  readOnly = false,
  disabled = false,
  autoComplete,
  placeholder,
  help,
  error,
}: ApplicationFormFieldProps) {
  const inputId = `application-${name}`;

  const maxLength =
    name !== "email" && name !== "date_of_birth"
      ? MEMBERSHIP_APPLICATION_FIELD_LIMITS[name]
      : undefined;

  const fieldLabel =
    required || readOnly
      ? label
      : `${label} (optional)`;

  return (
    <div className="min-w-0 space-y-1.5">
      <Input
        id={inputId}
        name={name}
        label={fieldLabel}
        type={type}
        value={value}
        onChange={
          readOnly
            ? undefined
            : (event) =>
                onChange?.(event.target.value)
        }
        onBlur={onBlur}
        required={required}
        readOnly={readOnly}
        disabled={disabled}
        maxLength={maxLength}
        autoComplete={autoComplete}
        placeholder={placeholder}
        error={error}
        helperText={help}
        className="min-w-0"
        rightSlot={
          readOnly ? (
            <LockKeyhole
              size={17}
              className="pointer-events-none text-[var(--text-muted)]"
              aria-hidden="true"
            />
          ) : undefined
        }
      />

      {help && error && (
        <p className="text-xs leading-relaxed text-[var(--text-muted)]">
          {help}
        </p>
      )}
    </div>
  );
}
