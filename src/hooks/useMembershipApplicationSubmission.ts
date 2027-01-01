"use client";

import {
  useRef,
  useState,
} from "react";

import { ApiError } from "@/lib/api";

import {
  fetchMemberProfile,
  submitMembershipApplication,
} from "@/lib/membership-api";

import {
  getMembershipApplicationSubmissionError,
  requiresApplicationStatusCheck,
} from "@/lib/membership-application-errors";

import type {
  MembershipApplicationCreate,
  MembershipApplicationSubmissionState,
  MembershipApplicationSubmitResult,
} from "@/types/membership";

// ============================================================
// APPLICATION SUBMISSION HOOK
// ============================================================

export function useMembershipApplicationSubmission(
  token: string
) {
  const [state, setState] =
    useState<MembershipApplicationSubmissionState>({
      status: "idle",
    });

  // Synchronous request protection.
  const requestInProgressRef = useRef(false);

  // Prevent another POST after success or an uncertain result.
  const submissionBlockedRef = useRef(false);

  // ==========================================================
  // SUBMIT APPLICATION
  // ==========================================================

  async function submit(
    payload: MembershipApplicationCreate
  ): Promise<MembershipApplicationSubmitResult> {
    if (
      requestInProgressRef.current ||
      submissionBlockedRef.current
    ) {
      return {
        status: "ignored",
      };
    }

    requestInProgressRef.current = true;

    setState({
      status: "submitting",
    });

    try {
      const response =
        await submitMembershipApplication(
          payload,
          token
        );

      // Do not allow another application submission
      // after a successful response.
      submissionBlockedRef.current = true;

      setState({
        status: "success",
        response,
      });

      return {
        status: "success",
        response,
      };

    } catch (error: unknown) {
      const submissionError =
        getMembershipApplicationSubmissionError(
          error
        );

      // Uncertain outcomes must be checked before retrying.
      // Other non-correctable errors require user action.
      submissionBlockedRef.current =
        requiresApplicationStatusCheck(
          submissionError
        ) ||
        submissionError.kind === "session-expired" ||
        submissionError.kind === "forbidden" ||
        submissionError.kind === "category-unavailable" ||
        submissionError.kind === "registration-conflict";

      setState({
        status: "error",
        error: submissionError,
      });

      return {
        status: "error",
        error: submissionError,
      };

    } finally {
      requestInProgressRef.current = false;
    }
  }

  // ==========================================================
  // CHECK UNCERTAIN SUBMISSION STATUS
  // ==========================================================

  async function checkApplicationStatus(): Promise<void> {
    if (requestInProgressRef.current) {
      return;
    }

    if (
      state.status !== "error" ||
      !requiresApplicationStatusCheck(state.error)
    ) {
      return;
    }

    requestInProgressRef.current = true;
    submissionBlockedRef.current = true;

    setState({
      status: "checking",
    });

    try {
      const profile =
        await fetchMemberProfile(token);

      // A profile already exists. Do not submit
      // another initial membership application.
      setState({
        status: "existing-profile",
        profile,
      });

    } catch (error: unknown) {
      if (
        error instanceof ApiError &&
        error.status === 404 &&
        error.message.trim() ===
          "Member profile not found"
      ) {
        // No committed profile was found at the time
        // of this check. Allow a deliberate retry.
        submissionBlockedRef.current = false;

        setState({
          status: "retry-ready",
        });

        return;
      }

      // The status check itself failed.
      // Keep further submissions blocked.
      const statusError =
        getMembershipApplicationSubmissionError(
          error
        );

      if (
        statusError.kind === "session-expired" ||
        statusError.kind === "forbidden"
      ) {
        setState({
          status: "error",
          error: statusError,
        });

        return;
      }

      setState({
        status: "error",
        error: {
          kind: "uncertain",
          title: "Unable to check application status",
          message:
            "We could not retrieve your current membership information. Please check your connection and try checking your application status again.",
          action: "check-status",
          status: statusError.status,
        },
      });

    } finally {
      requestInProgressRef.current = false;
    }
  }

  // ==========================================================
  // CLEAR CORRECTABLE ERRORS
  // ==========================================================

  function clearCorrectableError(): void {
    if (
      requestInProgressRef.current ||
      submissionBlockedRef.current
    ) {
      return;
    }

    setState((previous) => {
      if (
        previous.status === "error" &&
        (
          previous.error.kind ===
            "duplicate-university-id" ||
          previous.error.kind === "validation"
        )
      ) {
        return {
          status: "idle",
        };
      }

      return previous;
    });
  }

  // ==========================================================
  // DERIVED UI STATE
  // ==========================================================

  const isBusy =
    state.status === "submitting" ||
    state.status === "checking";

  const canSubmit =
    state.status === "idle" ||
    state.status === "retry-ready" ||
    (
      state.status === "error" &&
      (
        state.error.kind ===
          "duplicate-university-id" ||
        state.error.kind === "validation"
      )
    );

  return {
    state,
    isBusy,
    canSubmit,
    submit,
    checkApplicationStatus,
    clearCorrectableError,
  };
}