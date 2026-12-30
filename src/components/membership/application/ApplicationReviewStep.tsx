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
    <section className="membership-application-review-section">
      <div className="membership-application-review-header">
        <h3>
          <Icon size={21} aria-hidden="true" />
          {title}
        </h3>

        <button
          type="button"
          onClick={onEdit}
          disabled={disabled}
          className="membership-application-review-edit"
          aria-label={`Edit ${title.toLowerCase()}`}
        >
          <Pencil size={15} aria-hidden="true" />
          Edit
        </button>
      </div>

      <dl className="membership-application-review-details">
        {items.map((item) => (
          <div
            key={item.label}
            className="membership-application-review-item"
          >
            <dt>{item.label}</dt>
            <dd>{displayValue(item.value)}</dd>
          </div>
        ))}
      </dl>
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
    <div className="membership-application-step-content">
      <div className="membership-application-review-sections">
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

      <section className="membership-application-review-plan">
        <div className="membership-application-review-plan-heading">
          <IdCard size={24} aria-hidden="true" />

          <div>
            <p>Selected membership</p>
            <h3>{plan.name}</h3>
          </div>
        </div>

        <dl className="membership-application-review-details">
          <div className="membership-application-review-item">
            <dt>Membership fee</dt>

            <dd>
              {formatMembershipFee(plan.fee)}
            </dd>
          </div>

          <div className="membership-application-review-item">
            <dt>Membership period</dt>

            <dd>
              {formatMembershipDuration(
                plan.durationMonths
              )}
            </dd>
          </div>
        </dl>
      </section>

      <div className="membership-application-account-notice">
        <Info size={23} aria-hidden="true" />

        <div>
          <strong>What happens after submission?</strong>

          <p>
            You will need to complete your membership
            payment before committee review. Your
            membership will only become active after
            approval.
          </p>
        </div>
      </div>
    </div>
  );
}