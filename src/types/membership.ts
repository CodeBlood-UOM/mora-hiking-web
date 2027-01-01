export type MembershipStatus =
  | "PENDING"
  | "ACTIVE"
  | "EXPIRED"
  | "REJECTED"
  | "CANCELLED";

export interface MembershipCategory {
  category_id: number;
  category_name: string;
  description: string | null;
  membership_fee: string;
  duration_months: number | null;
  is_active: boolean;
}

export interface Membership {
  membership_id: number;
  membership_status: MembershipStatus;
  start_date: string | null;
  end_date: string | null;
  created_at: string;
  category: MembershipCategory;
}

export interface MemberProfileUpdate {
  full_name: string;
  phone: string | null;
  faculty: string | null;
  department: string | null;
  batch: string | null;
  date_of_birth: string | null;
  emergency_contact_name: string | null;
  emergency_contact_phone: string | null;
}

export interface MemberProfile extends MemberProfileUpdate {
  user_id: number;
  email: string;
  university_id: string | null;
  created_at: string;
  membership: Membership | null;
}

// ============================================================
// MEMBERSHIP APPLICATION
// ============================================================

export interface MembershipApplicationCreate
  extends MemberProfileUpdate {
  category_id: number;
  university_id: string | null;
}

export type MembershipFeeStatus =
  | "PENDING"
  | "PAID"
  | "OVERDUE"
  | "WAIVED";

export type MembershipPaymentStatus =
  | "SUBMITTED"
  | "VERIFIED"
  | "REJECTED";

export interface MembershipPayment {
  payment_id: number;
  amount_paid: string;
  payment_method: string;
  payment_reference: string | null;
  payment_status: MembershipPaymentStatus;
  paid_at: string | null;
  verified_at: string | null;
}

export interface MembershipFee {
  fee_id: number;
  amount_due: string;
  due_date: string | null;
  fee_status: MembershipFeeStatus;
  payments: MembershipPayment[];
}

export interface MembershipApplicationResponse {
  membership: Membership;
  fee: MembershipFee;
}

// ============================================================
// APPLICATION SUBMISSION ERRORS
// ============================================================

export type MembershipApplicationErrorKind =
  | "session-expired"
  | "forbidden"
  | "category-unavailable"
  | "duplicate-university-id"
  | "registration-conflict"
  | "validation"
  | "uncertain"
  | "unexpected";

export type MembershipApplicationErrorAction =
  | "sign-in"
  | "change-category"
  | "edit-university"
  | "view-membership"
  | "check-status"
  | "none";

export interface MembershipApplicationSubmissionError {
  kind: MembershipApplicationErrorKind;
  title: string;
  message: string;
  action: MembershipApplicationErrorAction;
  status: number | null;
}

// ============================================================
// APPLICATION SUBMISSION STATE
// ============================================================

export type MembershipApplicationSubmissionState =
  | {
      status: "idle";
    }
  | {
      status: "submitting";
    }
  | {
      status: "success";
      response: MembershipApplicationResponse;
    }
  | {
      status: "error";
      error: MembershipApplicationSubmissionError;
    }
  | {
      status: "checking";
    }
  | {
      status: "existing-profile";
      profile: MemberProfile;
    }
  | {
      status: "retry-ready";
    };

export type MembershipApplicationSubmitResult =
  | {
      status: "success";
      response: MembershipApplicationResponse;
    }
  | {
      status: "error";
      error: MembershipApplicationSubmissionError;
    }
  | {
      status: "ignored";
    };

// ============================================================
// APPLICATION FORM STATE
// ============================================================

export interface MembershipApplicationFormValues {
  full_name: string;
  phone: string;
  date_of_birth: string;
  university_id: string;
  faculty: string;
  department: string;
  batch: string;
  emergency_contact_name: string;
  emergency_contact_phone: string;
}

export type MembershipApplicationField =
  keyof MembershipApplicationFormValues;

export type MembershipApplicationFormErrors =
  Partial<Record<MembershipApplicationField, string>>;

export type MembershipApplicationStep = 1 | 2 | 3 | 4;

export interface MembershipApplicationStepProps {
  values: MembershipApplicationFormValues;
  errors: MembershipApplicationFormErrors;

  onChange: (
    field: MembershipApplicationField,
    value: string
  ) => void;

  onBlur: (
    field: MembershipApplicationField
  ) => void;

  disabled?: boolean;
}

export type MembershipGroup = "student" | "alumni" | "other";

export interface MembershipPlan {
  categoryId: number | null;
  group: MembershipGroup;
  number: string;
  name: string;
  description: string;
  durationMonths: number | null;
  fee: string | null;
}

// ============================================================
// MEMBERSHIP ACTIVITY
// ============================================================

export type MembershipActivityEventType =
  | "ACCOUNT_CREATED"
  | "APPLICATION_SUBMITTED"
  | "FEE_CREATED"
  | "PAYMENT_RECORDED"
  | "PAYMENT_VERIFIED"
  | "STATUS_CHANGED";

export interface MembershipActivitySummary {
  membership_id: number;
  membership_status: MembershipStatus;
  category_name: string;
}

export interface MembershipActivityEvent {
  event_id: string;
  event_type: MembershipActivityEventType;
  title: string;
  description: string;
  occurred_at: string;
  membership_id: number | null;
}

export interface MembershipActivityResponse {
  membership: MembershipActivitySummary | null;
  events: MembershipActivityEvent[];
}