import { api } from "@/lib/api";

import type {
  MembershipCategory,
  MemberProfile,
  MemberProfileUpdate,
  MembershipApplicationCreate,
  MembershipApplicationResponse,
  MembershipActivityResponse,
} from "@/types/membership";

// ============================================================
// MEMBERSHIP CATEGORIES
// ============================================================

export async function fetchMembershipCategories(): Promise<
  MembershipCategory[]
> {
  return api<MembershipCategory[]>(
    "/membership/categories",
    {
      method: "GET",
      cache: "no-store",
    }
  );
}

// ============================================================
// MEMBER PROFILE
// ============================================================

export async function fetchMemberProfile(
  token: string
): Promise<MemberProfile> {
  return api<MemberProfile>(
    "/members/me",
    {
      method: "GET",
      cache: "no-store",
    },
    token
  );
}

export async function updateMemberProfile(
  data: MemberProfileUpdate,
  token: string
): Promise<MemberProfile> {
  return api<MemberProfile>(
    "/members/me",
    {
      method: "PUT",
      cache: "no-store",
      body: JSON.stringify(data),
    },
    token
  );
}

// ============================================================
// MEMBERSHIP APPLICATION
// ============================================================

export async function submitMembershipApplication(
  data: MembershipApplicationCreate,
  token: string
): Promise<MembershipApplicationResponse> {
  return api<MembershipApplicationResponse>(
    "/membership/applications",
    {
      method: "POST",
      cache: "no-store",
      body: JSON.stringify(data),
    },
    token
  );
}

// ============================================================
// MEMBERSHIP ACTIVITY
// ============================================================

export async function fetchMembershipActivity(
  token: string
): Promise<MembershipActivityResponse> {
  return api<MembershipActivityResponse>(
    "/members/me/activity",
    {
      method: "GET",
      cache: "no-store",
    },
    token
  );
}