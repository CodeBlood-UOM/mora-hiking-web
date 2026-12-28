"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  IdCard,
  LoaderCircle,
  LogIn,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

import type { ReactNode } from "react";

import MembershipHero from "./MembershipHero";

import MembershipApplicationForm from "./application/MembershipApplicationForm";

import { useAuth } from "@/hooks/useAuth";

import {
  useMembershipApplication,
} from "@/hooks/useMembershipApplication";

import {
  parseMembershipCategoryId,
  getMembershipApplicationLoginHref,
} from "@/lib/membership-application";

import {
  formatMembershipFee,
  formatMembershipDuration,
  toMembershipPlans,
} from "@/lib/membership-plans";

import type {
  MembershipCategory,
} from "@/types/membership";

// ============================================================
// SHARED PAGE SHELL
// ============================================================

function ApplicationShell({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <MembershipHero
        compact
        title="Begin your journey."
        description="Take the next step towards becoming a member of the Mora Hiking Club."
        breadcrumbs={[
          { label: "Home", href: "/" },
          {
            label: "Membership",
            href: "/membership",
          },
          { label: "Apply" },
        ]}
      />

      <section className="membership-application-section">
        <div className="membership-container">
          {children}
        </div>
      </section>
    </>
  );
}

// ============================================================
// FEEDBACK PANEL
// ============================================================

interface ApplicationFeedbackProps {
  title: string;
  description: string;
  icon: ReactNode;
  children?: ReactNode;
  isError?: boolean;
}

function ApplicationFeedback({
  title,
  description,
  icon,
  children,
  isError = false,
}: ApplicationFeedbackProps) {
  return (
    <div
      className="membership-application-feedback membership-surface"
      role={isError ? "alert" : undefined}
    >
      <div
        className="membership-application-feedback-icon"
        aria-hidden="true"
      >
        {icon}
      </div>

      <h2>{title}</h2>

      <p>{description}</p>

      <div className="membership-application-feedback-actions">
        {children}

        <Link
          href="/membership"
          className="membership-button membership-button-secondary"
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Back to Membership
        </Link>
      </div>
    </div>
  );
}

// ============================================================
// LOADING STATE
// ============================================================

export function MembershipApplicationLoading() {
  return (
    <ApplicationShell>
      <div
        className="membership-application-feedback membership-surface"
        role="status"
        aria-busy="true"
      >
        <LoaderCircle
          size={36}
          className="membership-application-spinner"
          aria-hidden="true"
        />

        <h2>Preparing your application</h2>

        <p>
          Please wait while we retrieve your membership
          information.
        </p>
      </div>
    </ApplicationShell>
  );
}

// ============================================================
// SELECTED MEMBERSHIP SUMMARY
// ============================================================

function SelectedMembershipSummary({
  category,
}: {
  category: MembershipCategory;
}) {
  return (
    <aside
      className="membership-application-summary membership-surface"
      aria-label="Selected membership"
    >
      <div
        className="membership-application-summary-icon"
        aria-hidden="true"
      >
        <IdCard size={28} />
      </div>

      <p className="membership-kicker">
        Selected membership
      </p>

      <h2>{category.category_name}</h2>

      {category.description && (
        <p className="membership-application-summary-description">
          {category.description}
        </p>
      )}

      <div className="membership-application-summary-fee">
        <span>Membership fee</span>

        <strong>
          {formatMembershipFee(
            category.membership_fee
          )}
        </strong>
      </div>

      <div className="membership-application-summary-detail">
        <CalendarDays size={20} aria-hidden="true" />

        <div>
          <span>Membership period</span>

          <strong>
            {formatMembershipDuration(
              category.duration_months
            )}
          </strong>
        </div>
      </div>

      <div className="membership-application-summary-notes">
        <div>
          <ShieldCheck
            size={19}
            aria-hidden="true"
          />

          <span>
            Committee approval required
          </span>
        </div>

        <div>
          <CreditCard
            size={19}
            aria-hidden="true"
          />

          <span>
            Payment required before approval
          </span>
        </div>
      </div>

      <Link
        href="/membership"
        className="membership-application-change-plan"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Change membership option
      </Link>
    </aside>
  );
}

// ============================================================
// APPLICATION PAGE
// ============================================================

export default function MembershipApplicationPage() {
  const searchParams = useSearchParams();

  const categoryValues =
    searchParams.getAll("category");

  // Reject ambiguous URLs containing multiple category IDs.
  const categoryId =
    categoryValues.length === 1
      ? parseMembershipCategoryId(categoryValues[0])
      : null;

  const {
    user,
    token,
    loading: authLoading,
    logout,
  } = useAuth();

  const { state, retry } =
    useMembershipApplication(
      categoryId,
      user?.user_id ?? null,
      token,
      authLoading
    );

  const loginHref =
    categoryId !== null
      ? getMembershipApplicationLoginHref(categoryId)
      : null;

  if (state.status === "loading") {
    return <MembershipApplicationLoading />;
  }

  let content: ReactNode;

  switch (state.status) {
    case "invalid-category":
      content = (
        <ApplicationFeedback
          title="Choose a membership option"
          description="Please select a valid membership option before starting your application."
          icon={<ClipboardList size={30} />}
        />
      );

      break;

    case "unavailable-category":
      content = (
        <ApplicationFeedback
          title="Membership option unavailable"
          description="This membership option is no longer available or has not been configured for applications. Please choose another option."
          icon={<AlertCircle size={30} />}
          isError
        />
      );

      break;

    case "unauthenticated":
      content = (
        <div className="membership-application-grid">
          <ApplicationFeedback
            title="Your adventure starts here"
            description="Sign in or create an account to continue with your selected membership application."
            icon={<LogIn size={30} />}
          >
            {loginHref && (
              <Link
                href={loginHref}
                className="membership-button membership-button-primary"
              >
                Sign In to Continue
                <ArrowRight
                  size={17}
                  aria-hidden="true"
                />
              </Link>
            )}
          </ApplicationFeedback>

          <SelectedMembershipSummary
            category={state.category}
          />
        </div>
      );

      break;

    case "session-expired":
      content = (
        <ApplicationFeedback
          title="Your session has expired"
          description="Please sign in again to continue your membership application."
          icon={<LogIn size={30} />}
          isError
        >
          {loginHref && (
            <Link
              href={loginHref}
              onClick={logout}
              className="membership-button membership-button-primary"
            >
              Sign In Again
              <ArrowRight
                size={17}
                aria-hidden="true"
              />
            </Link>
          )}
        </ApplicationFeedback>
      );

      break;

    case "forbidden":
      content = (
        <ApplicationFeedback
          title="Application access restricted"
          description="Your account is currently unable to submit a membership application. Please contact the club for assistance."
          icon={<ShieldCheck size={30} />}
          isError
        />
      );

      break;

    case "existing-profile":
      content = (
        <ApplicationFeedback
          title="You already have a member profile"
          description="Visit your membership profile to view your current membership information and application status."
          icon={<CheckCircle2 size={30} />}
        >
          <Link
            href="/membership/profile"
            className="membership-button membership-button-primary"
          >
            View My Membership
            <ArrowRight
              size={17}
              aria-hidden="true"
            />
          </Link>
        </ApplicationFeedback>
      );

      break;

    case "error":
      content = (
        <ApplicationFeedback
          title="Unable to load application"
          description={state.message}
          icon={<AlertCircle size={30} />}
          isError
        >
          <button
            type="button"
            onClick={retry}
            className="membership-button membership-button-primary"
          >
            <RefreshCw
              size={17}
              aria-hidden="true"
            />
            Try Again
          </button>
        </ApplicationFeedback>
      );

      break;

    case "ready": {
    const plan = toMembershipPlans([
        state.category,
    ])[0];

    if (!user || !token || !plan) {
        content = (
        <ApplicationFeedback
            title="Unable to prepare your application"
            description="We couldn't retrieve the information required to start your application. Please try again."
            icon={<AlertCircle size={30} />}
            isError
        >
            <button
            type="button"
            onClick={retry}
            className="membership-button membership-button-primary"
            >
            <RefreshCw
                size={17}
                aria-hidden="true"
            />

            Try Again
            </button>
        </ApplicationFeedback>
        );

        break;
    }

    content = (
        <div className="membership-application-grid">
        <MembershipApplicationForm
            key={`${user.user_id}:${state.category.category_id}`}
            user={user}
            plan={plan}
            token={token}
            loginHref={loginHref}
            onSignIn={logout}
        />

        <SelectedMembershipSummary
            category={state.category}
        />
        </div>
    );

    break;
    }
  }

  return (
    <ApplicationShell>
      {content}
    </ApplicationShell>
  );
}