
import type { User } from "@/types";

const STORAGE_KEY = "mora_hiking_sample_member";

const SAMPLE_MEMBER: User = {
  id: 1,
  full_name: "Alex Morgan",
  email: "alex.morgan@example.com",
  phone: "+94 77 123 4567",
  role: "member",
  status: "pending",
  membership_type: "annual",
  created_at: "2026-12-01T10:00:00.000Z",
};

/**
 * Returns the sample member or the latest saved profile.
 * This is temporary browser storage for frontend development.
 */
export function getMemberProfile(): User {
  if (typeof window === "undefined") {
    return SAMPLE_MEMBER;
  }

  try {
    const savedMember = localStorage.getItem(STORAGE_KEY);

    if (savedMember) {
      return JSON.parse(savedMember) as User;
    }
  } catch {
    console.error("Could not read the saved sample member profile.");
  }

  return SAMPLE_MEMBER;
}

/**
 * Saves the updated sample profile in browser storage.
 */
export function saveMemberProfile(member: User): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(member));
}
