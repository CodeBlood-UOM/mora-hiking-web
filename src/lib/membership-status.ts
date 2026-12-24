import type { MembershipStatus } from "@/types/membership";

export const MEMBERSHIP_STATUS_INFO: Record<
  MembershipStatus,
  {
    label: string;
    description: string;
    badgeClass: string;
    bannerClass: string;
  }
> = {
  PENDING: {
    label: "Pending",
    description:
      "Your membership application is awaiting approval.",
    badgeClass: "bg-[#FFF3D5] text-[#936A16]",
    bannerClass: "border-amber-200 bg-amber-50 text-amber-800",
  },

  ACTIVE: {
    label: "Active",
    description:
      "Your membership is currently active.",
    badgeClass: "bg-[#E5F3E9] text-[#267148]",
    bannerClass: "border-green-200 bg-green-50 text-green-800",
  },

  EXPIRED: {
    label: "Expired",
    description:
      "Your membership period has ended. Contact the club for renewal information.",
    badgeClass: "bg-orange-100 text-orange-700",
    bannerClass: "border-orange-200 bg-orange-50 text-orange-800",
  },

  REJECTED: {
    label: "Rejected",
    description:
      "Your membership application was not approved. Contact the club for assistance.",
    badgeClass: "bg-red-100 text-red-700",
    bannerClass: "border-red-200 bg-red-50 text-red-800",
  },

  CANCELLED: {
    label: "Cancelled",
    description:
      "Your membership has been cancelled.",
    badgeClass: "bg-gray-100 text-gray-600",
    bannerClass: "border-gray-200 bg-gray-50 text-gray-700",
  },
};