import type {
  MembershipApplicationField,
  MembershipApplicationFormValues,
  MembershipApplicationFormErrors,
  MembershipApplicationStep,
} from "@/types/membership";

import {
  MEMBERSHIP_APPLICATION_STEP_FIELDS,
} from "@/lib/membership-application-form";

import {
  getMembershipToday,
  isValidMembershipDate,
} from "@/lib/membership-dates";

// ============================================================
// FIELD LENGTH LIMITS
// ============================================================

export const MEMBERSHIP_APPLICATION_FIELD_LIMITS = {
  full_name: 120,
  phone: 30,
  university_id: 40,
  faculty: 120,
  department: 120,
  batch: 20,
  emergency_contact_name: 120,
  emergency_contact_phone: 30,
} as const;

// Count Unicode characters rather than UTF-16 code units.
function characterCount(value: string): number {
  return Array.from(value).length;
}

// ============================================================
// OPTIONAL TEXT VALIDATION
// ============================================================

function validateOptionalText(
  value: string,
  label: string,
  maxLength: number
): string | undefined {
  const normalized = value.trim();

  if (characterCount(normalized) > maxLength) {
    return `${label} must not exceed ${maxLength} characters.`;
  }

  return undefined;
}

// ============================================================
// PHONE VALIDATION
// ============================================================

export function validateApplicationPhone(
  value: string
): string | undefined {
  const normalized = value.trim();

  if (normalized === "") {
    return undefined;
  }

  if (characterCount(normalized) > 30) {
    return "Phone number must not exceed 30 characters.";
  }

  const digits = normalized
    .replace(/^\+/, "")
    .replace(/[ -]/g, "");

  if (!/^[0-9]+$/.test(digits)) {
    return "Enter a valid phone number.";
  }

  if (digits.length < 7 || digits.length > 15) {
    return "Phone number must contain 7 to 15 digits.";
  }

  return undefined;
}

// ============================================================
// DATE VALIDATION
// ============================================================

export function getApplicationToday(
  now: Date = new Date()
): string {
  return getMembershipToday(now);
}

function isValidCalendarDate(
  value: string
): boolean {
  return (
    !value.startsWith("0000-") &&
    isValidMembershipDate(value)
  );
}

export function validateApplicationDateOfBirth(
  value: string,
  today: string = getApplicationToday()
): string | undefined {
  const normalized = value.trim();

  if (normalized === "") {
    return undefined;
  }

  if (!isValidCalendarDate(normalized)) {
    return "Enter a valid date of birth.";
  }

  if (normalized >= today) {
    return "Date of birth must be in the past.";
  }

  return undefined;
}

// ============================================================
// INDIVIDUAL FIELD VALIDATION
// ============================================================

export function validateMembershipApplicationField(
  field: MembershipApplicationField,
  value: string,
  today: string = getApplicationToday()
): string | undefined {
  const normalized = value.trim();

  switch (field) {
    case "full_name":
      if (normalized === "") {
        return "Full name is required.";
      }

      if (characterCount(normalized) < 2) {
        return "Full name must contain at least 2 characters.";
      }

      return validateOptionalText(
        normalized,
        "Full name",
        MEMBERSHIP_APPLICATION_FIELD_LIMITS.full_name
      );

    case "phone":
    case "emergency_contact_phone":
      return validateApplicationPhone(normalized);

    case "date_of_birth":
      return validateApplicationDateOfBirth(
        normalized,
        today
      );

    case "university_id":
      return validateOptionalText(
        normalized,
        "University ID",
        MEMBERSHIP_APPLICATION_FIELD_LIMITS.university_id
      );

    case "faculty":
      return validateOptionalText(
        normalized,
        "Faculty",
        MEMBERSHIP_APPLICATION_FIELD_LIMITS.faculty
      );

    case "department":
      return validateOptionalText(
        normalized,
        "Department",
        MEMBERSHIP_APPLICATION_FIELD_LIMITS.department
      );

    case "batch":
      return validateOptionalText(
        normalized,
        "Batch",
        MEMBERSHIP_APPLICATION_FIELD_LIMITS.batch
      );

    case "emergency_contact_name":
      return validateOptionalText(
        normalized,
        "Emergency contact name",
        MEMBERSHIP_APPLICATION_FIELD_LIMITS.emergency_contact_name
      );
  }
}

// ============================================================
// VALIDATE A COLLECTION OF FIELDS
// ============================================================

function validateFields(
  values: MembershipApplicationFormValues,
  fields: readonly MembershipApplicationField[],
  today: string
): MembershipApplicationFormErrors {
  const errors: MembershipApplicationFormErrors = {};

  for (const field of fields) {
    const error =
      validateMembershipApplicationField(
        field,
        values[field],
        today
      );

    if (error !== undefined) {
      errors[field] = error;
    }
  }

  return errors;
}

// ============================================================
// STEP VALIDATION
// ============================================================

export function validateMembershipApplicationStep(
  step: MembershipApplicationStep,
  values: MembershipApplicationFormValues,
  today: string = getApplicationToday()
): MembershipApplicationFormErrors {
  if (step === 4) {
    return validateMembershipApplication(
      values,
      today
    );
  }

  return validateFields(
    values,
    MEMBERSHIP_APPLICATION_STEP_FIELDS[step],
    today
  );
}

// ============================================================
// COMPLETE APPLICATION VALIDATION
// ============================================================

export function validateMembershipApplication(
  values: MembershipApplicationFormValues,
  today: string = getApplicationToday()
): MembershipApplicationFormErrors {
  const fields = [
    ...MEMBERSHIP_APPLICATION_STEP_FIELDS[1],
    ...MEMBERSHIP_APPLICATION_STEP_FIELDS[2],
    ...MEMBERSHIP_APPLICATION_STEP_FIELDS[3],
  ];

  return validateFields(
    values,
    fields,
    today
  );
}

// ============================================================
// ERROR HELPERS
// ============================================================

export function hasMembershipApplicationErrors(
  errors: MembershipApplicationFormErrors
): boolean {
  return Object.keys(errors).length > 0;
}

export function getFirstInvalidApplicationStep(
  errors: MembershipApplicationFormErrors
): MembershipApplicationStep | null {
  const steps = [1, 2, 3] as const;

  for (const step of steps) {
    const fields =
      MEMBERSHIP_APPLICATION_STEP_FIELDS[step];

    if (fields.some((field) => Boolean(errors[field]))) {
      return step;
    }
  }

  return null;
}
