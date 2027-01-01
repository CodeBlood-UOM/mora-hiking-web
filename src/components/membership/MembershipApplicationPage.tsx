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
import Card from "@/components/ui/Card";
import Button, { buttonClasses } from "@/components/ui/Button";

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
          { label: "Membership", href: "/membership" },
          { label: "Apply" },
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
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
    <Card
      variant="strong"
      role={isError ? "alert" : undefined}
      className="flex min-w-0 flex-col items-center justify-center py-12 text-center sm:p-10"
    >
      <div
        className={`flex h-16 w-16 items-center justify-center rounded-2xl ${
          isError
            ? "bg-red-500/15 text-red-600 dark:text-red-400"
            : "bg-[#45AC32]/15 text-[var(--brand-accent-text)]"
        }`}
        aria-hidden="true"
      >
        {icon}
      </div>

      <h2 className="mt-6 text-2xl font-black text-[var(--text-primary)]">
        {title}
      </h2>

      <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)]">
        {description}
      </p>

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        {children}

        <Link
          href="/membership"
          className={buttonClasses({
            variant: "outline",
            size: "md",
          })}
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Back to Membership
        </Link>
      </div>
    </Card>
  );
}

// ============================================================
// LOADING STATE
// ============================================================

export function MembershipApplicationLoading() {
  return (
    <ApplicationShell>
      <Card
        variant="strong"
        className="mx-auto max-w-xl py-14 text-center"
        role="status"
        aria-busy="true"
      >
        <LoaderCircle
          size={36}
          className="mx-auto animate-spin text-[var(--brand-accent-text)] motion-reduce:animate-none"
          aria-hidden="true"
        />

        <h2 className="mt-5 text-xl font-black text-[var(--text-primary)]">
          Preparing your application
        </h2>

        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Please wait while we retrieve your membership
          information.
        </p>
      </Card>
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
      className="min-w-0 self-start"
      aria-label="Selected membership"
    >
      <Card variant="glass" className="space-y-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#45AC32]/15 text-[var(--brand-accent-text)]">
          <IdCard size={26} aria-hidden="true" />
        </div>

        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[var(--brand-accent-text)]">
            Selected membership
          </p>

          <h2 className="mt-2 break-words text-xl font-black text-[var(--text-primary)]">
            {category.category_name}
          </h2>

          {category.description && (
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {category.description}
            </p>
          )}
        </div>

        <div className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)] p-4">
          <p className="text-xs font-bold text-[var(--text-muted)]">
            Membership fee
          </p>

          <p className="mt-1.5 text-2xl font-black text-[var(--text-primary)]">
            {formatMembershipFee(
              category.membership_fee
            )}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <CalendarDays
            size={21}
            className="shrink-0 text-[var(--brand-accent-text)]"
            aria-hidden="true"
          />

          <div>
            <p className="text-xs text-[var(--text-muted)]">
              Membership period
            </p>

            <p className="mt-0.5 text-sm font-bold text-[var(--text-primary)]">
              {formatMembershipDuration(
                category.duration_months
              )}
            </p>
          </div>
        </div>

        <div className="space-y-3 border-t border-[var(--glass-border)] pt-5">
          <div className="flex items-center gap-3">
            <ShieldCheck
              size={19}
              className="shrink-0 text-[var(--brand-accent-text)]"
              aria-hidden="true"
            />

            <span className="text-sm text-[var(--text-secondary)]">
              Committee approval required
            </span>
          </div>

          <div className="flex items-center gap-3">
            <CreditCard
              size={19}
              className="shrink-0 text-[var(--brand-accent-text)]"
              aria-hidden="true"
            />

            <span className="text-sm text-[var(--text-secondary)]">
              Payment required before approval
            </span>
          </div>
        </div>

        <Link
          href="/membership"
          className={`${buttonClasses({
            variant: "outline",
            size: "md",
          })} w-full`}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Change membership option
        </Link>
      </Card>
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
        <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <ApplicationFeedback
            title="Your adventure starts here"
            description="Sign in or create an account to continue with your selected membership application."
            icon={<LogIn size={30} />}
          >
            {loginHref && (
              <Link
                href={loginHref}
                className={buttonClasses({
                  variant: "primary",
                  size: "md",
                })}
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
              className={buttonClasses({
                variant: "primary",
                size: "md",
              })}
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
            className={buttonClasses({
              variant: "primary",
              size: "md",
            })}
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
          <Button
            type="button"
            onClick={retry}
            className={buttonClasses({
              variant: "primary",
              size: "md",
            })}
          >
            <RefreshCw
              size={17}
              aria-hidden="true"
            />
            Try Again
          </Button>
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
            <Button
            type="button"
            onClick={retry}
            className={buttonClasses({
              variant: "primary",
              size: "md",
            })}
            >
            <RefreshCw
                size={17}
                aria-hidden="true"
            />

            Try Again
            </Button>
        </ApplicationFeedback>
        );

        break;
    }

    content = (
        <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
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