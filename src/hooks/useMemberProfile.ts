"use client";

import { useEffect, useState } from "react";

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

export function useMemberProfile(token: string | null) {
  const [state, setState] = useState<ProfileState>({
    status: "loading",
    profile: null,
    error: null,
  });

  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function loadProfile() {
      if (!IS_MEMBERSHIP_PREVIEW && !token) {
        if (!cancelled) {
          setState({
            status: "unauthenticated",
            profile: null,
            error: null,
          });
        }

        return;
      }

      try {
        const profile = await loadMemberProfile(token);

        if (cancelled) return;

        setState({
          status: "success",
          profile,
          error: null,
        });
      } catch {
        if (cancelled) return;

        setState({
          status: "error",
          profile: null,
          error: "Unable to load your profile. Please try again.",
        });
      }
    }

    void loadProfile();

    return () => {
      cancelled = true;
    };
  }, [token, attempt]);

  function retry() {
    setState({
      status: "loading",
      profile: null,
      error: null,
    });

    setAttempt((previous) => previous + 1);
  }

  return {
    ...state,
    retry,
    isPreview: IS_MEMBERSHIP_PREVIEW,
  };
}