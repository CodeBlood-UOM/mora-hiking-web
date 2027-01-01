"use client";

import { useEffect, useState } from "react";

import { fetchMembershipCategories } from "@/lib/membership-api";

import {
  SAMPLE_MEMBERSHIP_PLANS,
  toMembershipPlans,
} from "@/lib/membership-plans";

import type { MembershipPlan } from "@/types/membership";

type MembershipPlansState =
  | {
      status: "loading";
      plans: [];
    }
  | {
      status: "success";
      plans: MembershipPlan[];
    }
  | {
      status: "error";
      plans: [];
    };

const USE_SAMPLE_DATA =
  process.env.NODE_ENV === "development" &&
  process.env.NEXT_PUBLIC_MEMBERSHIP_PREVIEW === "true";

export function useMembershipPlans() {
  const [state, setState] = useState<MembershipPlansState>(
    () =>
      USE_SAMPLE_DATA
        ? {
            status: "success",
            plans: SAMPLE_MEMBERSHIP_PLANS,
          }
        : {
            status: "loading",
            plans: [],
          }
  );

  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (USE_SAMPLE_DATA) {
      return;
    }

    let cancelled = false;

    async function loadPlans() {
      try {
        const categories =
          await fetchMembershipCategories();

        if (cancelled) return;

        setState({
          status: "success",
          plans: toMembershipPlans(categories),
        });
      } catch {
        if (cancelled) return;

        setState({
          status: "error",
          plans: [],
        });
      }
    }

    void loadPlans();

    return () => {
      cancelled = true;
    };
  }, [attempt]);

  function retry() {
    setState({
      status: "loading",
      plans: [],
    });

    setAttempt((previous) => previous + 1);
  }

  return {
    plans: state.plans,
    status: state.status,
    isPreview: USE_SAMPLE_DATA,
    retry,
  };
}