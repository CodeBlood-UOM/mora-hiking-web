"use client";

import { CircleAlert, LockKeyhole } from "lucide-react";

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
  const helpId = `${inputId}-help`;
  const errorId = `${inputId}-error`;

  const describedBy = [
    help ? helpId : null,
    error ? errorId : null,
  ]
    .filter(Boolean)
    .join(" ");

  const maxLength =
    name !== "email" && name !== "date_of_birth"
      ? MEMBERSHIP_APPLICATION_FIELD_LIMITS[name]
      : undefined;

  return (
    <div className="membership-application-field">
      <label
        htmlFor={inputId}
        className="membership-application-label"
      >
        {label}

        {required ? (
          <span
            className="membership-application-required"
            aria-hidden="true"
          >
            {" "}*
          </span>
        ) : !readOnly ? (
          <span className="membership-application-optional">
            {" "}(optional)
          </span>
        ) : null}
      </label>

      <div className="membership-application-input-wrapper">
        <input
          id={inputId}
          name={name}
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
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          className={[
            "membership-application-input",
            readOnly
              ? "membership-application-input-readonly"
              : "",
            error
              ? "membership-application-input-invalid"
              : "",
          ]
            .filter(Boolean)
            .join(" ")}
        />

        {readOnly && (
          <LockKeyhole
            size={17}
            className="membership-application-lock"
            aria-hidden="true"
          />
        )}
      </div>

      {help && (
        <p
          id={helpId}
          className="membership-application-field-help"
        >
          {help}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="membership-application-field-error"
        >
          <CircleAlert
            size={15}
            aria-hidden="true"
          />

          <span>{error}</span>
        </p>
      )}
    </div>
  );
}