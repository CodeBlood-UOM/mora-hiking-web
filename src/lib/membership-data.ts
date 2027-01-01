import type { MemberProfile } from "@/types/membership";

const STORAGE_KEY = "mora_hiking_sample_member_v2";

const SAMPLE_MEMBER: MemberProfile = {
  user_id: 1,
  full_name: "Alex Morgan",
  email: "alex.morgan@example.com",
  phone: "+94 77 123 4567",

  university_id: "240001",
  faculty: "Engineering",
  department: null,
  batch: null,
  date_of_birth: null,
  emergency_contact_name: null,
  emergency_contact_phone: null,

  created_at: "2026-12-01T10:00:00.000Z",

  membership: {
    membership_id: 1,
    membership_status: "PENDING",
    start_date: null,
    end_date: null,
    created_at: "2026-12-01T10:00:00.000Z",

    category: {
      category_id: 1,
      category_name: "Student Annual Membership",
      description: "Annual membership for students.",
      membership_fee: "0.00",
      duration_months: 12,
      is_active: true,
    },
  },
};

/**
 * Temporary browser-stored profile for frontend development.
 * Replace with GET /members/me during API integration.
 */
export function getMemberProfile(): MemberProfile {
  if (typeof window === "undefined") {
    return SAMPLE_MEMBER;
  }

  try {
    const savedMember = localStorage.getItem(STORAGE_KEY);

    if (savedMember) {
      return JSON.parse(savedMember) as MemberProfile;
    }
  } catch {
    console.error("Could not read the saved sample member profile.");
  }

  return SAMPLE_MEMBER;
}

/**
 * Temporary profile persistence.
 * Replace with PUT /members/me during API integration.
 */
export function saveMemberProfile(member: MemberProfile): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(member));
}
