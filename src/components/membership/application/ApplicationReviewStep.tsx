
"use client";

import {
  UserRound,
  GraduationCap,
  ShieldCheck,
  Pencil,
  Info,
  IdCard,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

import ApplicationInformationNotice from "./ApplicationInformationNotice";

import type {
  MembershipApplicationFormValues,
  MembershipApplicationStep,
  MembershipPlan,
} from "@/types/membership";

import {
  formatMembershipFee,
  formatMembershipDuration,
} from "@/lib/membership-plans";

interface ApplicationReviewStepProps {
  values: MembershipApplicationFormValues;
  email: string;
  plan: MembershipPlan;
  onEdit: (step: MembershipApplicationStep) => void;
  disabled?: boolean;
}

interface ReviewItem {
  label: string;
  value: string;
}

interface ReviewSectionProps {
  title: string;
  icon: LucideIcon;
  items: ReviewItem[];
  onEdit: () => void;
  disabled: boolean;
}

// ============================================================
// DISPLAY HELPERS
// ============================================================

function displayValue(value: string): string {
  return value.trim() || "Not provided";
}

function displayDate(value: string): string {
  if (!value.trim()) {
    return "Not provided";
  }

  const date = new Date(`${value}T00:00:00Z`);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

// ============================================================
// REUSABLE REVIEW SECTION
// ============================================================

function ReviewSection({
  title,
  icon: Icon,
  items,
  onEdit,
  disabled,
}: ReviewSectionProps) {
  return (
    <section className="min-w-0">
      <Card variant="glass" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--glass-border)] pb-4">
          <h3 className="flex min-w-0 items-center gap-2.5 text-sm font-extrabold text-[var(--text-primary)] sm:text-base">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#45AC32]/15 text-[var(--brand-accent-text)]">
              <Icon size={19} aria-hidden="true" />
            </span>

            {title}
          </h3>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onEdit}
            disabled={disabled}
            aria-label={`Edit ${title.toLowerCase()}`}
          >
            <Pencil size={14} aria-hidden="true" />
            Edit
          </Button>
        </div>

        <dl className="divide-y divide-[var(--glass-border)]">
          {items.map((item) => (
            <div
              key={item.label}
              className="grid min-w-0 grid-cols-1 gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] sm:gap-4"
            >
              <dt className="text-sm text-[var(--text-muted)]">
                {item.label}
              </dt>

              <dd
                className={`min-w-0 break-words text-sm font-semibold sm:text-right ${
                  item.value.trim()
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)]"
                }`}
              >
                {displayValue(item.value)}
              </dd>
            </div>
          ))}
        </dl>
      </Card>
    </section>
  );
}

// ============================================================
// REVIEW STEP
// ============================================================

export default function ApplicationReviewStep({
  values,
  email,
  plan,
  onEdit,
  disabled = false,
}: ApplicationReviewStepProps) {
  return (
    <div className="space-y-6">
      {/* Personal, university and emergency details */}

      <div className="space-y-4">
        <ReviewSection
          title="Personal information"
          icon={UserRound}
          disabled={disabled}
          onEdit={() => onEdit(1)}
          items={[
            {
              label: "Full name",
              value: values.full_name,
            },
            {
              label: "Email address",
              value: email,
            },
            {
              label: "Phone number",
              value: values.phone,
            },
            {
              label: "Date of birth",
              value: displayDate(values.date_of_birth),
            },
          ]}
        />

        <ReviewSection
          title="University information"
          icon={GraduationCap}
          disabled={disabled}
          onEdit={() => onEdit(2)}
          items={[
            {
              label: "University ID",
              value: values.university_id,
            },
            {
              label: "Faculty",
              value: values.faculty,
            },
            {
              label: "Department",
              value: values.department,
            },
            {
              label: "Batch",
              value: values.batch,
            },
          ]}
        />

        <ReviewSection
          title="Emergency contact"
          icon={ShieldCheck}
          disabled={disabled}
          onEdit={() => onEdit(3)}
          items={[
            {
              label: "Contact name",
              value: values.emergency_contact_name,
            },
            {
              label: "Contact phone",
              value: values.emergency_contact_phone,
            },
          ]}
        />
      </div>

      {/* Selected membership summary */}

      <section className="min-w-0">
        <Card
          variant="glass"
          className="space-y-5 border-[#45AC32]/30"
        >
          <div className="flex items-center gap-3">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#45AC32]/15 text-[var(--brand-accent-text)]">
              <IdCard size={24} aria-hidden="true" />
            </span>

            <div className="min-w-0 space-y-1">
              <p className="text-xs font-semibold text-[var(--text-muted)]">
                Selected membership
              </p>

              <h3 className="break-words text-lg font-black text-[var(--text-primary)]">
                {plan.name}
              </h3>
            </div>
          </div>

          <dl className="space-y-4">
            <div className="space-y-2 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)] p-4">
              <dt className="text-sm font-medium text-[var(--text-secondary)]">
                Membership fee
              </dt>

              <dd className="break-words text-2xl font-black tracking-tight text-[var(--brand-accent-text)]">
                {formatMembershipFee(plan.fee)}
              </dd>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <dt className="text-sm text-[var(--text-muted)]">
                Membership period
              </dt>

              <dd className="text-sm font-bold text-[var(--text-primary)]">
                {formatMembershipDuration(
                  plan.durationMonths
                )}
              </dd>
            </div>
          </dl>
        </Card>
      </section>

      {/* Payment and approval information */}

      <ApplicationInformationNotice
        icon={Info}
        title="What happens after submission?"
      >
        <p>
          You will need to complete your membership
          payment before committee review. Your
          membership will only become active after
          approval.
        </p>
      </ApplicationInformationNotice>
    </div>
  );
}
