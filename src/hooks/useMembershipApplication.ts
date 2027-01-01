"use client";

import { useEffect, useState } from "react";

import { ApiError } from "@/lib/api";

import {
  fetchMembershipCategories,
  fetchMemberProfile,
} from "@/lib/membership-api";

import type {
  MembershipCategory,
  MemberProfile,
} from "@/types/membership";

// ============================================================
// APPLICATION PAGE STATES
// ============================================================

export type MembershipApplicationState =
  | { status: "loading" }
  | { status: "invalid-category" }
  | { status: "unavailable-category" }
  | {
      status: "unauthenticated";
      category: MembershipCategory;
    }
  | { status: "session-expired" }
  | { status: "forbidden" }
  | {
      status: "existing-profile";
      profile: MemberProfile;
    }
  | {
      status: "ready";
      category: MembershipCategory;
    }
  | {
      status: "error";
      message: string;
    };

interface ApplicationRequest {
  categoryId: number;
  userId: number | null;
  token: string | null;
  attempt: number;
}

interface ApplicationResult {
  request: ApplicationRequest;
  state: MembershipApplicationState;
}

// ============================================================
// CATEGORY AVAILABILITY
// ============================================================

function isCategoryAvailable(
  category: MembershipCategory
): boolean {
  const fee = Number(category.membership_fee);

  const validDuration =
    category.duration_months === null ||
    (
      Number.isSafeInteger(category.duration_months) &&
      category.duration_months > 0
    );

  return (
    category.is_active &&
    category.membership_fee.trim() !== "" &&
    Number.isFinite(fee) &&
    fee > 0 &&
    validDuration
  );
}

// ============================================================
// APPLICATION DATA HOOK
// ============================================================

export function useMembershipApplication(
  categoryId: number | null,
  userId: number | null,
  token: string | null,
  authLoading: boolean
) {
  const [result, setResult] =
    useState<ApplicationResult | null>(null);

  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (categoryId === null || authLoading) {
      return;
    }

    let cancelled = false;

    const request: ApplicationRequest = {
      categoryId,
      userId,
      token,
      attempt,
    };

    function complete(
      state: MembershipApplicationState
    ) {
      if (!cancelled) {
        setResult({
          request,
          state,
        });
      }
    }

    async function loadApplication() {
      try {
        // 1. Retrieve current database categories.
        const categories =
          await fetchMembershipCategories();

        if (cancelled) return;

        // 2. Locate the selected category.
        const category = categories.find(
          (item) => item.category_id === categoryId
        );

        if (
          !category ||
          !isCategoryAvailable(category)
        ) {
          complete({
            status: "unavailable-category",
          });

          return;
        }

        // 3. Require an authenticated account.
        if (userId === null || !token) {
          complete({
            status: "unauthenticated",
            category,
          });

          return;
        }

        // 4. Check whether a member profile exists.
        try {
          const profile =
            await fetchMemberProfile(token);

          complete({
            status: "existing-profile",
            profile,
          });

          return;
        } catch (error) {
          if (cancelled) return;

          if (error instanceof ApiError) {
            if (error.status === 401) {
              complete({
                status: "session-expired",
              });

              return;
            }

            if (error.status === 403) {
              complete({
                status: "forbidden",
              });

              return;
            }

            // Only the expected missing-profile response
            // allows the applicant to continue.
            if (
              error.status === 404 &&
              error.message === "Member profile not found"
            ) {
              complete({
                status: "ready",
                category,
              });

              return;
            }
          }

          throw error;
        }
      } catch {
        complete({
          status: "error",
          message:
            "We couldn't prepare your membership application. Please try again.",
        });
      }
    }

    void loadApplication();

    return () => {
      cancelled = true;
    };
  }, [
    categoryId,
    userId,
    token,
    authLoading,
    attempt,
  ]);

  // ==========================================================
  // DERIVE THE CURRENT PAGE STATE
  // ==========================================================

  let state: MembershipApplicationState;

  if (categoryId === null) {
    state = {
      status: "invalid-category",
    };
  } else if (
    authLoading ||
    result === null ||
    result.request.categoryId !== categoryId ||
    result.request.userId !== userId ||
    result.request.token !== token ||
    result.request.attempt !== attempt
  ) {
    state = {
      status: "loading",
    };
  } else {
    state = result.state;
  }

  function retry() {
    setAttempt((previous) => previous + 1);
  }

  return {
    state,
    retry,
  };
}