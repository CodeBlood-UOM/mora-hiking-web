import { api } from "@/lib/api";

import type {
  MembershipCategory,
  MemberProfile,
  MemberProfileUpdate,
} from "@/types/membership";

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