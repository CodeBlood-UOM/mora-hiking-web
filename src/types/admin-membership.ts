
export type MembershipStatus =
  | "PENDING"
  | "ACTIVE"
  | "EXPIRED"
  | "REJECTED"
  | "CANCELLED";

export type MembershipFeeStatus =
  | "PENDING"
  | "PAID"
  | "OVERDUE"
  | "WAIVED";

export type MembershipPaymentStatus =
  | "SUBMITTED"
  | "VERIFIED"
  | "REJECTED";

export interface MembershipCategory {
  category_id: number;
  category_name: string;
  description: string | null;
  membership_fee: string | number;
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

export interface MembershipPayment {
  payment_id: number;
  amount_paid: string | number;
  payment_method: string;
  payment_reference: string | null;
  payment_status: MembershipPaymentStatus;
  paid_at: string | null;
  verified_at: string | null;
}

export interface MembershipFee {
  fee_id: number;
  amount_due: string | number;
  due_date: string | null;
  fee_status: MembershipFeeStatus;
  payments: MembershipPayment[];
}

export interface AdminMember {
  user_id: number;
  full_name: string;
  email: string;
  university_id: string | null;
  membership: Membership;
  fees: MembershipFee[];
}

export interface AdminMembershipStatusUpdate {
  membership_status: "ACTIVE" | "REJECTED";
  change_reason?: string | null;
}