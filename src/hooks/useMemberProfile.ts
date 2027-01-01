"use client";

import { useEffect, useState } from "react";

import { ApiError } from "@/lib/api";

import {
  IS_MEMBERSHIP_PREVIEW,
  loadMemberProfile,
} from "@/lib/member-profile-service";

import type { MemberProfile } from "@/types/membership";

type ProfileState =
  | {
      status: "loading";
      profile: null;
      error: null;
    }
  | {
      status: "success";
      profile: MemberProfile;
      error: null;
    }
  | {
      status: "error";
      profile: null;
      error: string;
    }
  | {
      status: "unauthenticated";
      profile: null;
      error: null;
    };

type ProfileResult = {
  token: string | null;
  attempt: number;
  state: ProfileState;
};

const LOADING_STATE: ProfileState = {
  status: "loading",
  profile: null,
  error: null,
};

const UNAUTHENTICATED_STATE: ProfileState = {
  status: "unauthenticated",
  profile: null,
  error: null,
};

function getProfileErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.status === 403) {
      return "Your account does not have permission to access this profile.";
    }

    if (error.status === 404) {
      return "Your member profile has not been created yet. Please contact the club committee if you need assistance.";
    }

    if (error.status >= 500) {
      return "The server is temporarily unable to load your profile. Please try again.";
    }
  }

  if (error instanceof TypeError) {
    return "Unable to connect to the server. Please check your connection and try again.";
  }

  return "Unable to load your profile. Please try again.";
}

export function useMemberProfile(
  token: string | null,
  authLoading = false,
) {
  const [result, setResult] =
    useState<ProfileResult | null>(null);

  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!IS_MEMBERSHIP_PREVIEW && authLoading) {
      return;
    }

    if (!IS_MEMBERSHIP_PREVIEW && !token) {
      return;
    }

    let cancelled = false;

    async function loadProfile() {
      try {
        const profile = await loadMemberProfile(token);

        if (cancelled) return;

        setResult({
          token,
          attempt,
          state: {
            status: "success",
            profile,
            error: null,
          },
        });
      } catch (error) {
        if (cancelled) return;

        const state: ProfileState =
          error instanceof ApiError &&
          error.status === 401
            ? UNAUTHENTICATED_STATE
            : {
                status: "error",
                profile: null,
                error: getProfileErrorMessage(error),
              };

        setResult({
          token,
          attempt,
          state,
        });
      }
    }

    void loadProfile();

    return () => {
      cancelled = true;
    };
  }, [token, authLoading, attempt]);

  let state: ProfileState;

  if (!IS_MEMBERSHIP_PREVIEW && authLoading) {
    state = LOADING_STATE;
  } else if (!IS_MEMBERSHIP_PREVIEW && !token) {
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
    isPreview: IS_MEMBERSHIP_PREVIEW,
  };
}