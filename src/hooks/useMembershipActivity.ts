"use client";

import { useEffect, useState } from "react";

import { ApiError } from "@/lib/api";
import { fetchMembershipActivity } from "@/lib/membership-api";

import type {
  MembershipActivityResponse,
} from "@/types/membership";

// ============================================================
// ACTIVITY STATE
// ============================================================

type ActivityState =
  | {
      status: "loading";
      activity: null;
      error: null;
    }
  | {
      status: "success";
      activity: MembershipActivityResponse;
      error: null;
    }
  | {
      status: "unauthenticated";
      activity: null;
      error: null;
    }
  | {
      status: "error";
      activity: null;
      error: string;
    };

type ActivityResult = {
  token: string;
  attempt: number;
  state: ActivityState;
};

const LOADING_STATE: ActivityState = {
  status: "loading",
  activity: null,
  error: null,
};

const UNAUTHENTICATED_STATE: ActivityState = {
  status: "unauthenticated",
  activity: null,
  error: null,
};

// ============================================================
// ERROR HANDLING
// ============================================================

function getActivityErrorMessage(
  error: unknown
): string {
  if (error instanceof ApiError) {
    if (error.status === 403) {
      return (
        "Your account does not have permission " +
        "to access membership activity."
      );
    }

    if (error.status >= 500) {
      return (
        "The server is temporarily unable to load " +
        "your membership activity. Please try again."
      );
    }
  }

  if (error instanceof TypeError) {
    return (
      "Unable to connect to the server. " +
      "Please check your connection and try again."
    );
  }

  return (
    "Unable to load your membership activity. " +
    "Please try again."
  );
}

// ============================================================
// MEMBERSHIP ACTIVITY HOOK
// ============================================================

export function useMembershipActivity(
  token: string | null,
  authLoading = false
) {
  const [result, setResult] =
    useState<ActivityResult | null>(null);

  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (authLoading || !token) {
      return;
    }

    const requestToken = token;

    let cancelled = false;

    async function loadActivity() {
      try {
        const activity =
          await fetchMembershipActivity(requestToken);

        if (cancelled) return;

        setResult({
          token: requestToken,
          attempt,
          state: {
            status: "success",
            activity,
            error: null,
          },
        });
      } catch (error) {
        if (cancelled) return;

        const state: ActivityState =
          error instanceof ApiError &&
          error.status === 401
            ? UNAUTHENTICATED_STATE
            : {
                status: "error",
                activity: null,
                error: getActivityErrorMessage(error),
              };

        setResult({
          token: requestToken,
          attempt,
          state,
        });
      }
    }

    void loadActivity();

    return () => {
      cancelled = true;
    };
  }, [token, authLoading, attempt]);

  // Derive the visible state from the current session
  // and request attempt.

  let state: ActivityState;

  if (authLoading) {
    state = LOADING_STATE;
  } else if (!token) {
    state = UNAUTHENTICATED_STATE;
  } else if (
    result &&
    result.token === token &&
    result.attempt === attempt
  ) {
    state = result.state;
  } else {
    state = LOADING_STATE;
  }

  function retry() {
    setAttempt((previous) => previous + 1);
  }

  return {
    ...state,
    retry,
  };
}