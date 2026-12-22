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