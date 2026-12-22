import {
  getMemberProfile,
  saveMemberProfile,
} from "@/lib/membership-data";

import {
  fetchMemberProfile,
  updateMemberProfile,
} from "@/lib/membership-api";

import type {
  MemberProfile,
  MemberProfileUpdate,
} from "@/types/membership";

export const IS_MEMBERSHIP_PREVIEW =
  process.env.NODE_ENV === "development" &&
  process.env.NEXT_PUBLIC_MEMBERSHIP_PREVIEW === "true";

export async function loadMemberProfile(
  token: string | null
): Promise<MemberProfile> {
  if (IS_MEMBERSHIP_PREVIEW) {
    return getMemberProfile();
  }

  if (!token) {
    throw new Error("Please sign in to view your profile.");
  }

  return fetchMemberProfile(token);
}

export async function persistMemberProfile(
  currentProfile: MemberProfile,
  updates: MemberProfileUpdate,
  token: string | null
): Promise<MemberProfile> {
  if (IS_MEMBERSHIP_PREVIEW) {
    const updatedProfile: MemberProfile = {
      ...currentProfile,
      ...updates,
    };

    saveMemberProfile(updatedProfile);

    return updatedProfile;
  }

  if (!token) {
    throw new Error("Please sign in to update your profile.");
  }

  return updateMemberProfile(updates, token);
}