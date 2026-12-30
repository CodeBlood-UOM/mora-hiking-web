"use client";

import Link from "next/link";

import {
  ArrowRight,
  CircleAlert,
  CircleCheck,
  LoaderCircle,
  RefreshCw,
  LogIn,
} from "lucide-react";

import type {
  MembershipApplicationSubmissionState,
} from "@/types/membership";

interface ApplicationSubmissionFeedbackProps {
  state: MembershipApplicationSubmissionState;
  loginHref: string | null;
  onSignIn: () => void;
  onCheckStatus: () => void;
}

export default function ApplicationSubmissionFeedback({
  state,
  loginHref,
  onSignIn,
  onCheckStatus,
}: ApplicationSubmissionFeedbackProps) {
  // ==========================================================
  // NO FEEDBACK REQUIRED
  // ==========================================================

  if (
    state.status === "idle" ||
    state.status === "success"
  ) {
    return null;
  }

  // ==========================================================
  // SUBMITTING / CHECKING
  // ==========================================================

  if (
    state.status === "submitting" ||
    state.status === "checking"
  ) {
    const isChecking =
      state.status === "checking";

    return (
      <div
        role="status"
        aria-live="polite"
        className="membership-application-submission-feedback membership-application-submission-loading"
      >
        <LoaderCircle
          size={23}
          className="membership-application-submission-spinner"
          aria-hidden="true"
        />

        <div>
          <strong>
            {isChecking
              ? "Checking application status"
              : "Submitting your application"}
          </strong>

          <p>
            {isChecking
              ? "Please wait while we retrieve your membership information."
              : "Please wait while we securely save your membership application."}
          </p>
        </div>
      </div>
    );
  }

  // ==========================================================
  // EXISTING PROFILE FOUND
  // ==========================================================

  if (state.status === "existing-profile") {
    return (
      <div
        role="status"
        className="membership-application-submission-feedback membership-application-submission-recovered"
      >
        <CircleCheck
          size={24}
          aria-hidden="true"
        />

        <div className="membership-application-submission-feedback-content">
          <strong>
            Membership profile found
          </strong>

          <p>
            A membership profile already exists
            for your account. You do not need to
            submit another initial application.
          </p>

          <Link
            href="/membership/profile"
            className="membership-button membership-button-secondary"
          >
            View My Membership

            <ArrowRight
              size={17}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    );
  }

  // ==========================================================
  // MANUAL RETRY AVAILABLE
  // ==========================================================

  if (state.status === "retry-ready") {
    return (
      <div
        role="status"
        className="membership-application-submission-feedback membership-application-submission-recovered"
      >
        <CircleCheck
          size={23}
          aria-hidden="true"
        />

        <div>
          <strong>
            No membership profile found
          </strong>

          <p>
            No saved membership profile was found
            during the status check. You may review
            your information and attempt to submit
            your application again.
          </p>
        </div>
      </div>
    );
  }

  // ==========================================================
  // SUBMISSION ERROR
  // ==========================================================

  const { error } = state;

  return (
    <div
      role="alert"
      className="membership-application-submission-feedback membership-application-submission-error"
    >
      <CircleAlert
        size={23}
        aria-hidden="true"
      />

      <div className="membership-application-submission-feedback-content">
        <strong>
          {error.title}
        </strong>

        <p>
          {error.message}
        </p>

        {error.action === "sign-in" && loginHref && (
          <Link
            href={loginHref}
            onClick={onSignIn}
            className="membership-button membership-button-secondary"
          >
            <LogIn
              size={17}
              aria-hidden="true"
            />

            Sign In Again
          </Link>
        )}

        {error.action === "change-category" && (
          <Link
            href="/membership"
            className="membership-button membership-button-secondary"
          >
            Choose Another Membership

            <ArrowRight
              size={17}
              aria-hidden="true"
            />
          </Link>
        )}

        {error.action === "view-membership" && (
          <Link
            href="/membership/profile"
            className="membership-button membership-button-secondary"
          >
            View My Membership

            <ArrowRight
              size={17}
              aria-hidden="true"
            />
          </Link>
        )}

        {error.action === "check-status" && (
          <button
            type="button"
            onClick={onCheckStatus}
            className="membership-button membership-button-secondary"
          >
            <RefreshCw
              size={17}
              aria-hidden="true"
            />

            Check Application Status
          </button>
        )}
      </div>
    </div>
  );
}