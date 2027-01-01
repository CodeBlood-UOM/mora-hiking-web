"use client";

import Link from "next/link";

import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  History,
  Lock,
  RefreshCw,
  ShieldCheck,
  CreditCard,
} from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import {
  useMembershipActivity,
} from "@/hooks/useMembershipActivity";

import Button, {
  buttonClasses,
} from "@/components/ui/Button";

import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import MembershipActivityTimeline from
  "@/components/membership/MembershipActivityTimeline";

import {
  MEMBERSHIP_STATUS_INFO,
} from "@/lib/membership-status";

import type {
  BadgeTone,
} from "@/components/ui/Badge";

import type {
  MembershipStatus,
} from "@/types/membership";

// ============================================================
// MEMBERSHIP STATUS APPEARANCE
// ============================================================

const STATUS_TONES: Record<
  MembershipStatus,
  BadgeTone
> = {
  PENDING: "warning",
  ACTIVE: "success",
  EXPIRED: "earth",
  REJECTED: "danger",
  CANCELLED: "neutral",
};

// ============================================================
// LOADING SKELETON
// ============================================================

function ActivitySkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading membership activity"
      className="space-y-6"
    >
      <Card variant="strong">
        <div
          aria-hidden="true"
          className="space-y-4 motion-safe:animate-pulse"
        >
          <div className="h-4 w-32 rounded bg-[var(--bg-subtle)]" />

          <div className="h-8 w-2/3 rounded bg-[var(--bg-subtle)]" />

          <div className="h-4 w-1/3 rounded bg-[var(--bg-subtle)]" />
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        {[1, 2].map((item) => (
          <Card key={item} variant="glass">
            <div
              aria-hidden="true"
              className="space-y-3 motion-safe:animate-pulse"
            >
              <div className="h-4 w-28 rounded bg-[var(--bg-subtle)]" />

              <div className="h-7 w-24 rounded bg-[var(--bg-subtle)]" />
            </div>
          </Card>
        ))}
      </div>

      <Card variant="strong">
        <div
          aria-hidden="true"
          className="space-y-5 motion-safe:animate-pulse"
        >
          <div className="h-6 w-40 rounded bg-[var(--bg-subtle)]" />

          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="flex items-start gap-4"
            >
              <div className="h-12 w-12 shrink-0 rounded-full bg-[var(--bg-subtle)]" />

              <div className="h-28 flex-1 rounded-xl bg-[var(--bg-subtle)]" />
            </div>
          ))}
        </div>
      </Card>

      <span className="sr-only">
        Loading your membership records.
      </span>
    </div>
  );
}

// ============================================================
// FEEDBACK STATES
// ============================================================

type ActivityFeedbackProps =
  | {
      variant: "unauthenticated";
    }
  | {
      variant: "error";
      message: string;
      onRetry: () => void;
    };

function ActivityFeedback(
  props: ActivityFeedbackProps
) {
  const isError = props.variant === "error";

  return (
    <Card
      variant="strong"
      role={isError ? "alert" : "status"}
      className="mx-auto max-w-xl p-8 text-center"
    >
      <div
        className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${
          isError
            ? "bg-red-500/15 text-red-600 dark:text-red-400"
            : "bg-[#45AC32]/15 text-[var(--brand-accent-text)]"
        }`}
      >
        {isError ? (
          <AlertTriangle
            className="h-7 w-7"
            aria-hidden="true"
          />
        ) : (
          <Lock
            className="h-7 w-7"
            aria-hidden="true"
          />
        )}
      </div>

      <h2 className="mt-5 text-xl font-black text-[var(--text-primary)]">
        {isError
          ? "Unable to load membership activity"
          : "Sign In Required"}
      </h2>

      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
        {props.variant === "error"
          ? props.message
          : "Please sign in to view your personal membership activity."}
      </p>

      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          href="/membership"
          className={buttonClasses({
            variant: "outline",
            size: "md",
          })}
        >
          Back to Membership
        </Link>

        {props.variant === "error" ? (
          <Button onClick={props.onRetry}>
            <RefreshCw
              className="h-4 w-4"
              aria-hidden="true"
            />
            Try Again
          </Button>
        ) : (
          <Link
            href="/login?next=%2Fmembership%2Factivity"
            className={buttonClasses({
              variant: "primary",
              size: "md",
            })}
          >
            Sign In
          </Link>
        )}
      </div>
    </Card>
  );
}

// ============================================================
// PAGE
// ============================================================

export default function MembershipActivityPage() {
  const {
    token,
    loading: authLoading,
  } = useAuth();

  const {
    status,
    activity,
    error,
    retry,
  } = useMembershipActivity(
    token,
    authLoading
  );

  const membership = activity?.membership;

  const statusInfo = membership
    ? MEMBERSHIP_STATUS_INFO[
        membership.membership_status
      ]
    : null;

  return (
    <div className="min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]"
        >
          <Link
            href="/membership"
            className="transition hover:text-[var(--brand-accent-text)]"
          >
            Membership
          </Link>

          <span aria-hidden="true">/</span>

          <span
            aria-current="page"
            className="font-bold text-[var(--brand-accent-text)]"
          >
            My Activity
          </span>
        </nav>

        {/* Hero */}
        <section className="mhc-forest-hero relative isolate overflow-hidden rounded-3xl border border-white/10 px-6 py-8 sm:px-10 sm:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#45AC32]/15 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 right-20 h-48 w-48 rounded-full bg-[#48FD05]/10 blur-3xl"
          />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#A5E89B]">
                <History
                  className="h-6 w-6"
                  aria-hidden="true"
                />
              </div>

              <p className="mt-5 text-xs font-extrabold uppercase tracking-[0.22em] text-[#A5E89B]">
                Member Portal
              </p>

              <h1 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
                My Membership Journey
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#C4DFD3] sm:text-base">
                Every milestone, one step closer to the summit.
                Explore the recorded history of your Mora Hiking
                Club membership.
              </p>
            </div>

            {status === "success" && (
              <Button
                variant="outline"
                onClick={retry}
                className="self-start border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white sm:self-center"
              >
                <RefreshCw
                  className="h-4 w-4"
                  aria-hidden="true"
                />
                Refresh Activity
              </Button>
            )}
          </div>
        </section>

        {/* Loading state */}
        {status === "loading" && (
          <ActivitySkeleton />
        )}

        {/* Authentication state */}
        {status === "unauthenticated" && (
          <ActivityFeedback
            variant="unauthenticated"
          />
        )}

        {/* Error state */}
        {status === "error" && (
          <ActivityFeedback
            variant="error"
            message={error}
            onRetry={retry}
          />
        )}

        {/* Successful response */}
        {status === "success" && activity && (
          <>
            {/* Membership summary */}
            <Card variant="strong" className="p-5 sm:p-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#45AC32]/15 text-[var(--brand-accent-text)]">
                    <CreditCard
                      className="h-6 w-6"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      Membership Record
                    </p>

                    <h2 className="mt-2 break-words text-lg font-black text-[var(--text-primary)] sm:text-xl">
                      {membership
                        ? membership.category_name
                        : "No membership yet"}
                    </h2>

                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {membership
                        ? `Record #${membership.membership_id}`
                        : "You have not submitted a membership application."}
                    </p>
                  </div>
                </div>

                <div className="shrink-0">
                  <p className="mb-2 text-xs font-medium text-[var(--text-muted)]">
                    Recorded Status
                  </p>

                  <Badge
                    tone={
                      membership
                        ? STATUS_TONES[
                            membership.membership_status
                          ]
                        : "neutral"
                    }
                  >
                    {statusInfo?.label ??
                      "Not registered"}
                  </Badge>
                </div>
              </div>

              {!membership && (
                <div className="mt-5 border-t border-[var(--glass-border)] pt-5">
                  <Link
                    href="/membership"
                    className={buttonClasses({
                      variant: "primary",
                      size: "sm",
                    })}
                  >
                    Explore Membership Plans

                    <ArrowRight
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              )}
            </Card>

            {/* Activity statistics and timeline */}
            <MembershipActivityTimeline
              activity={activity}
            />

            {/* Information notice */}
            <div className="flex items-start gap-3 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-4 sm:p-5">
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-accent-text)]"
                aria-hidden="true"
              />

              <div>
                <p className="text-sm font-bold text-[var(--text-primary)]">
                  Your official membership records
                </p>

                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Activities are based on available club records.
                  All timestamps are displayed in Sri Lanka time.
                  A recorded status does not independently confirm
                  membership validity or payment eligibility.
                </p>
              </div>
            </div>
          </>
        )}

        {/* Back navigation */}
        <Link
          href={
            status === "success" && membership
              ? "/membership/profile"
              : "/membership"
          }
          className={buttonClasses({
            variant: "ghost",
            size: "sm",
          })}
        >
          <ArrowLeft
            className="h-4 w-4"
            aria-hidden="true"
          />

          {status === "success" && membership
            ? "Back to My Membership"
            : "Back to Membership Plans"}
        </Link>
      </div>
    </div>
  );
}