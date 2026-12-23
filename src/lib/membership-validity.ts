import type { Membership } from "@/types/membership";

import {
  formatMembershipDate,
  getMembershipToday,
  isValidMembershipDate,
} from "@/lib/membership-dates";

export type MembershipValidity =
  | "valid"
  | "no-membership"
  | "inactive"
  | "invalid-dates"
  | "not-started"
  | "past-expiry";

export function getMembershipValidity(
  membership: Membership | null,
  today = getMembershipToday(),
): MembershipValidity {
  if (!membership) {
    return "no-membership";
  }

  if (membership.membership_status !== "ACTIVE") {
    return "inactive";
  }

  const {
    start_date,
    end_date,
    category,
  } = membership;

  if (!isValidMembershipDate(start_date)) {
    return "invalid-dates";
  }

  const isLifetime = category.duration_months === null;

  if (isLifetime) {
    if (end_date !== null) {
      return "invalid-dates";
    }
  } else {
    if (
      !Number.isInteger(category.duration_months) ||
      category.duration_months! <= 0 ||
      !isValidMembershipDate(end_date) ||
      end_date <= start_date
    ) {
      return "invalid-dates";
    }
  }

  if (start_date > today) {
    return "not-started";
  }

  if (end_date && end_date < today) {
    return "past-expiry";
  }

  return "valid";
}

export function getMembershipDateLabels(
  membership: Membership | null,
): {
  startDate: string;
  expiryDate: string;
} {
  if (!membership) {
    return {
      startDate: "Not assigned",
      expiryDate: "Not assigned",
    };
  }

  if (membership.membership_status === "PENDING") {
    return {
      startDate: "Awaiting approval",
      expiryDate: "Awaiting approval",
    };
  }

  const startDate = isValidMembershipDate(
    membership.start_date,
  )
    ? formatMembershipDate(membership.start_date)
    : "Not assigned";

  if (membership.end_date !== null) {
    return {
      startDate,
      expiryDate: isValidMembershipDate(
        membership.end_date,
      )
        ? formatMembershipDate(membership.end_date)
        : "Invalid date",
    };
  }

  if (
    membership.category.duration_months === null &&
    membership.membership_status === "ACTIVE" &&
    isValidMembershipDate(membership.start_date)
  ) {
    return {
      startDate,
      expiryDate: "No expiry",
    };
  }

  return {
    startDate,
    expiryDate: "Not assigned",
  };
}