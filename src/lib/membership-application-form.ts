import type { AuthUser } from "@/types";

import type {
  MembershipApplicationCreate,
  MembershipApplicationFormValues,
  MembershipApplicationField,
  MembershipApplicationStep,
} from "@/types/membership";

import {
  isValidMembershipCategoryId,
} from "@/lib/membership-application";

// ============================================================
// FORM STEPS
// ============================================================

export const MEMBERSHIP_APPLICATION_STEPS: {
  id: MembershipApplicationStep;
  title: string;
  shortTitle: string;
  description: string;
}[] = [
  {
    id: 1,
    title: "Personal information",
    shortTitle: "Personal",
    description:
      "Tell us a little about yourself before we begin.",
  },
  {
    id: 2,
    title: "University information",
    shortTitle: "University",
    description:
      "Provide your academic information, where applicable.",
  },
  {
    id: 3,
    title: "Emergency contact",
    shortTitle: "Emergency",
    description:
      "Let us know who to contact in an emergency.",
  },
  {
    id: 4,
    title: "Review your application",
    shortTitle: "Review",
    description:
      "Make sure your information is correct before submitting.",
  },
];

export const MEMBERSHIP_APPLICATION_STEP_FIELDS: Record<
  MembershipApplicationStep,
  readonly MembershipApplicationField[]
> = {
  1: [
    "full_name",
    "phone",
    "date_of_birth",
  ],
  2: [
    "university_id",
    "faculty",
    "department",
    "batch",
  ],
  3: [
    "emergency_contact_name",
    "emergency_contact_phone",
  ],
  4: [],
};

// ============================================================
// INITIAL FORM VALUES
// ============================================================

export function createMembershipApplicationValues(
  user: AuthUser
): MembershipApplicationFormValues {
  return {
    full_name: user.full_name ?? "",
    phone: user.phone ?? "",
    date_of_birth: "",
    university_id: "",
    faculty: "",
    department: "",
    batch: "",
    emergency_contact_name: "",
    emergency_contact_phone: "",
  };
}

// ============================================================
// NORMALIZE OPTIONAL INPUTS
// ============================================================

function normalizeOptionalValue(
  value: string
): string | null {
  const normalized = value.trim();

  return normalized === ""
    ? null
    : normalized;
}

// ============================================================
// BUILD APPLICATION REQUEST
// ============================================================

export function buildMembershipApplicationPayload(
  categoryId: number,
  values: MembershipApplicationFormValues
): MembershipApplicationCreate {
  if (!isValidMembershipCategoryId(categoryId)) {
    throw new Error(
      "A valid membership category is required"
    );
  }

  return {
    category_id: categoryId,
    full_name: values.full_name.trim(),
    phone: normalizeOptionalValue(values.phone),
    date_of_birth: normalizeOptionalValue(
      values.date_of_birth
    ),
    university_id: normalizeOptionalValue(
      values.university_id
    ),
    faculty: normalizeOptionalValue(values.faculty),
    department: normalizeOptionalValue(
      values.department
    ),
    batch: normalizeOptionalValue(values.batch),
    emergency_contact_name: normalizeOptionalValue(
      values.emergency_contact_name
    ),
    emergency_contact_phone: normalizeOptionalValue(
      values.emergency_contact_phone
    ),
  };
}