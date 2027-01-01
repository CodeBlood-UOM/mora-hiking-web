"use client";

import { useState } from "react";
import {
  Activity,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  History,
  UserPlus,
  Wallet,
  Receipt,
  ListFilter,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

import type {
  MembershipActivityEventType,
  MembershipActivityResponse,
} from "@/types/membership";

// ============================================================
// FILTER CONFIGURATION
// ============================================================

type ActivityFilter =
  | "all"
  | "registration"
  | "payments"
  | "status";

const FILTERS: {
  value: ActivityFilter;
  label: string;
}[] = [
  {
    value: "all",
    label: "All Activities",
  },
  {
    value: "registration",
    label: "Registration",
  },
  {
    value: "payments",
    label: "Payments",
  },
  {
    value: "status",
    label: "Status Changes",
  },
];

const FILTER_EVENT_TYPES: Record<
  Exclude<ActivityFilter, "all">,
  MembershipActivityEventType[]
> = {
  registration: [
    "ACCOUNT_CREATED",
    "APPLICATION_SUBMITTED",
  ],
  payments: [
    "FEE_CREATED",
    "PAYMENT_RECORDED",
    "PAYMENT_VERIFIED",
  ],
  status: [
    "STATUS_CHANGED",
  ],
};

// ============================================================
// EVENT APPEARANCE
// ============================================================

const EVENT_ICONS: Record<
  MembershipActivityEventType,
  LucideIcon
> = {
  ACCOUNT_CREATED: UserPlus,
  APPLICATION_SUBMITTED: ClipboardCheck,
  FEE_CREATED: Wallet,
  PAYMENT_RECORDED: Receipt,
  PAYMENT_VERIFIED: CheckCircle2,
  STATUS_CHANGED: History,
};

const EVENT_LABELS: Record<
  MembershipActivityEventType,
  string
> = {
  ACCOUNT_CREATED: "Account",
  APPLICATION_SUBMITTED: "Registration",
  FEE_CREATED: "Membership Fee",
  PAYMENT_RECORDED: "Payment",
  PAYMENT_VERIFIED: "Verification",
  STATUS_CHANGED: "Status Update",
};

// ============================================================
// DATE FORMATTING
// ============================================================

export function formatActivityDate(
  value: string,
  includeTime = true
): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  const options: Intl.DateTimeFormatOptions = {
    timeZone: "Asia/Colombo",
    day: "2-digit",
    month: "short",
    year: "numeric",
  };

  if (includeTime) {
    options.hour = "2-digit";
    options.minute = "2-digit";
    options.hour12 = true;
  }

  return new Intl.DateTimeFormat(
    "en-GB",
    options
  ).format(date);
}

// ============================================================
// COMPONENT
// ============================================================

interface MembershipActivityTimelineProps {
  activity: MembershipActivityResponse;
}

export default function MembershipActivityTimeline({
  activity,
}: MembershipActivityTimelineProps) {
  const [filter, setFilter] =
    useState<ActivityFilter>("all");

  const events = activity.events;

  const filteredEvents =
    filter === "all"
      ? events
      : events.filter((event) =>
          FILTER_EVENT_TYPES[filter].includes(
            event.event_type
          )
        );

  const latestActivity = events[0];

  return (
    <div className="space-y-6">
      {/* Activity statistics */}
      <section
        aria-label="Activity statistics"
        className="grid gap-4 sm:grid-cols-2"
      >
        <Card variant="glass">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#45AC32]/15 text-[var(--brand-accent-text)]">
              <Activity
                className="h-6 w-6"
                aria-hidden="true"
              />
            </div>

            <div>
              <p className="text-xs font-semibold text-[var(--text-muted)]">
                Recorded Activities
              </p>

              <p className="mt-1 text-2xl font-black text-[var(--text-primary)]">
                {events.length}
              </p>
            </div>
          </div>
        </Card>

        <Card variant="glass">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#45AC32]/15 text-[var(--brand-accent-text)]">
              <CalendarDays
                className="h-6 w-6"
                aria-hidden="true"
              />
            </div>

            <div>
              <p className="text-xs font-semibold text-[var(--text-muted)]">
                Latest Activity
              </p>

              <p className="mt-1 text-xl font-black text-[var(--text-primary)]">
                {latestActivity
                  ? formatActivityDate(
                      latestActivity.occurred_at,
                      false
                    )
                  : "No activity yet"}
              </p>
            </div>
          </div>
        </Card>
      </section>

      {/* Timeline */}
      <Card variant="strong" className="p-5 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-black text-[var(--text-primary)]">
              Activity Timeline
            </h2>

            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Explore your recorded membership milestones.
            </p>
          </div>

          <Badge tone="neutral">
            Newest first
          </Badge>
        </div>

        {/* Activity filters */}
        <div className="mt-6 border-b border-[var(--glass-border)] pb-6">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold text-[var(--text-muted)]">
            <ListFilter
              className="h-4 w-4"
              aria-hidden="true"
            />
            Filter Activities
          </div>

          <div
            role="group"
            aria-label="Filter membership activities"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((item) => (
              <Button
                key={item.value}
                variant={
                  filter === item.value
                    ? "primary"
                    : "outline"
                }
                size="sm"
                aria-pressed={filter === item.value}
                onClick={() => setFilter(item.value)}
              >
                {item.label}
              </Button>
            ))}
          </div>
        </div>

        <p
          aria-live="polite"
          className="mt-4 text-xs font-medium text-[var(--text-muted)]"
        >
          Showing {filteredEvents.length} of{" "}
          {events.length} activities
        </p>

        {/* Empty state */}
        {filteredEvents.length === 0 ? (
          <div className="py-14 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--bg-subtle)] text-[var(--text-muted)]">
              <History
                className="h-8 w-8"
                aria-hidden="true"
              />
            </div>

            <h3 className="mt-4 text-base font-black text-[var(--text-primary)]">
              No activities to display
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              {events.length === 0
                ? "Your recorded membership activities will appear here."
                : "There are no recorded activities matching this filter."}
            </p>

            {filter !== "all" && (
              <Button
                variant="outline"
                size="sm"
                className="mt-5"
                onClick={() => setFilter("all")}
              >
                View All Activities
              </Button>
            )}
          </div>
        ) : (
          <ol className="mt-6">
            {filteredEvents.map((event, index) => {
              const EventIcon =
                EVENT_ICONS[event.event_type] ?? History;

              const isLast =
                index === filteredEvents.length - 1;

              return (
                <li
                  key={event.event_id}
                  className="relative flex items-start gap-3 sm:gap-5"
                >
                  {/* Connecting timeline line */}
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="absolute bottom-0 left-[19px] top-10 w-px bg-[var(--glass-border)] sm:left-[23px] sm:top-12"
                    />
                  )}

                  {/* Event icon */}
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#45AC32]/30 bg-[var(--bg-surface)] text-[var(--brand-accent-text)] sm:h-12 sm:w-12">
                    <EventIcon
                      className="h-5 w-5"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Event information */}
                  <div
                    className={`min-w-0 flex-1 ${
                      isLast ? "" : "pb-6"
                    }`}
                  >
                    <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge
                          tone={
                            event.event_type ===
                            "PAYMENT_VERIFIED"
                              ? "success"
                              : "neutral"
                          }
                        >
                          {EVENT_LABELS[event.event_type] ??
                            "Activity"}
                        </Badge>

                        {event.membership_id !== null && (
                          <span className="text-xs text-[var(--text-muted)]">
                            Record #{event.membership_id}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 break-words text-sm font-black text-[var(--text-primary)] sm:text-base">
                        {event.title}
                      </h3>

                      <p className="mt-1 break-words text-sm leading-relaxed text-[var(--text-secondary)]">
                        {event.description}
                      </p>

                      <div className="mt-4 flex items-center gap-2 text-xs text-[var(--text-muted)]">
                        <CalendarDays
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />

                        <time dateTime={event.occurred_at}>
                          {formatActivityDate(
                            event.occurred_at
                          )}
                        </time>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </Card>
    </div>
  );
}