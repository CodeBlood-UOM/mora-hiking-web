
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

import Button, { buttonClasses } from "@/components/ui/Button";

import ApplicationInformationNotice from "./ApplicationInformationNotice";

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
    const isChecking = state.status === "checking";

    return (
      <div
        role="status"
        aria-live="polite"
        className="flex items-start gap-3 rounded-xl border border-[#45AC32]/30 bg-[#45AC32]/10 p-4 sm:p-5"
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#45AC32]/15 text-[var(--brand-accent-text)]">
          <LoaderCircle
            size={23}
            className="animate-spin motion-reduce:animate-none"
            aria-hidden="true"
          />
        </span>

        <div className="min-w-0 space-y-1">
          <p className="text-sm font-extrabold text-[var(--text-primary)]">
            {isChecking
              ? "Checking application status"
              : "Submitting your application"}
          </p>

          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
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
      <div role="status">
        <ApplicationInformationNotice
          icon={CircleCheck}
          title="Membership profile found"
        >
          <p>
            A membership profile already exists
            for your account. You do not need to
            submit another initial application.
          </p>

          <Link
            href="/membership/profile"
            className={buttonClasses({
              variant: "outline",
              size: "md",
              className: "mt-4 w-full sm:w-auto",
            })}
          >
            View My Membership

            <ArrowRight
              size={17}
              aria-hidden="true"
            />
          </Link>
        </ApplicationInformationNotice>
      </div>
    );
  }

  // ==========================================================
  // MANUAL RETRY AVAILABLE
  // ==========================================================

  if (state.status === "retry-ready") {
    return (
      <div role="status">
        <ApplicationInformationNotice
          icon={CircleCheck}
          title="No membership profile found"
        >
          <p>
            No saved membership profile was found
            during the status check. You may review
            your information and attempt to submit
            your application again.
          </p>
        </ApplicationInformationNotice>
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
      className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 sm:p-5"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-red-500/15 text-red-700 dark:text-red-300">
        <CircleAlert
          size={23}
          aria-hidden="true"
        />
      </span>

      <div className="min-w-0 flex-1 space-y-2">
        <p className="break-words text-sm font-extrabold text-red-800 dark:text-red-200">
          {error.title}
        </p>

        <p className="break-words text-sm leading-relaxed text-red-800 dark:text-red-200">
          {error.message}
        </p>

        {error.action === "sign-in" && loginHref && (
          <Link
            href={loginHref}
            onClick={onSignIn}
            className={buttonClasses({
              variant: "outline",
              size: "md",
              className: "mt-2 w-full sm:w-auto",
            })}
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
            className={buttonClasses({
              variant: "outline",
              size: "md",
              className: "mt-2 w-full sm:w-auto",
            })}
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
            className={buttonClasses({
              variant: "outline",
              size: "md",
              className: "mt-2 w-full sm:w-auto",
            })}
          >
            View My Membership

            <ArrowRight
              size={17}
              aria-hidden="true"
            />
          </Link>
        )}

        {error.action === "check-status" && (
          <Button
            type="button"
            variant="outline"
            onClick={onCheckStatus}
            className="mt-2 w-full sm:w-auto"
          >
            <RefreshCw
              size={17}
              aria-hidden="true"
            />

            Check Application Status
          </Button>
        )}
      </div>
    </div>
  );
}
