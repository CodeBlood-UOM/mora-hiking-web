/* ============================================================================
 * MORA HIKING CLUB — MEMBERSHIP STATUS LABELS & LIGHT/DARK THEME STYLES
 * ----------------------------------------------------------------------------
 * Target path in mora-hiking-web: src/lib/membership-status.ts
 * Folder: 04-membership-sihari
 *
 * Tuned for legible contrast in both Light and Dark glass themes.
 * ============================================================================ */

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
    description: "Your membership application is awaiting committee approval.",
    badgeClass:
      "border border-amber-500/30 bg-amber-500/15 text-amber-900 dark:text-amber-300",
    bannerClass:
      "border-amber-500/30 bg-amber-500/12 text-amber-900 dark:text-amber-200",
  },

  ACTIVE: {
    label: "Active",
    description: "Your Mora Hiking Club membership is currently active.",
    badgeClass:
      "border border-emerald-500/30 bg-emerald-500/15 text-emerald-900 dark:text-emerald-300",
    bannerClass:
      "border-emerald-500/30 bg-emerald-500/12 text-emerald-900 dark:text-emerald-200",
  },

  EXPIRED: {
    label: "Expired",
    description:
      "Your membership period has ended. Contact the club for renewal information.",
    badgeClass:
      "border border-orange-500/30 bg-orange-500/15 text-orange-900 dark:text-orange-300",
    bannerClass:
      "border-orange-500/30 bg-orange-500/12 text-orange-900 dark:text-orange-200",
  },

  REJECTED: {
    label: "Rejected",
    description:
      "Your membership application was not approved. Contact the club for assistance.",
    badgeClass:
      "border border-red-500/30 bg-red-500/15 text-red-800 dark:text-red-300",
    bannerClass:
      "border-red-500/30 bg-red-500/12 text-red-800 dark:text-red-200",
  },

  CANCELLED: {
    label: "Cancelled",
    description: "Your membership has been cancelled.",
    badgeClass:
      "border border-[var(--glass-border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]",
    bannerClass:
      "border-[var(--glass-border)] bg-[var(--glass-bg)] text-[var(--text-secondary)]",
  },
};
