import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Infinity as InfinityIcon,
  Clock,
} from "lucide-react";

import type { MembershipPlan } from "@/types/membership";

import {
  formatMembershipFee,
  formatMembershipDuration,
} from "@/lib/membership-plans";

import {
  getMembershipApplicationHref,
} from "@/lib/membership-application";

interface MembershipPlanCardProps {
  plan: MembershipPlan;
}

export default function MembershipPlanCard({
  plan,
}: MembershipPlanCardProps) {
  const isLifetime = plan.durationMonths === null;

  const applicationHref =
    getMembershipApplicationHref(plan.categoryId);

  const durationLabel = isLifetime
    ? "LIFETIME"
    : plan.durationMonths === 12
      ? "ANNUAL"
      : "FIXED TERM";

  const PlanIcon = isLifetime
    ? InfinityIcon
    : CalendarDays;

  return (
    <article className="membership-plan-card membership-surface">
      <div className="membership-plan-card-header">
        <div
          className="membership-plan-icon"
          aria-hidden="true"
        >
          <PlanIcon size={28} />
        </div>

        <span className="membership-duration-label">
          {durationLabel}
        </span>
      </div>

      <div className="membership-plan-copy">
        <p className="membership-kicker">
          Membership option {plan.number}
        </p>

        <h4>{plan.name}</h4>

        <p className="membership-plan-description">
          {plan.description}
        </p>
      </div>

      <div className="membership-plan-fee">
        <p className="membership-plan-detail-label">
          Membership fee
        </p>

        <p className="membership-plan-fee-value">
          {formatMembershipFee(plan.fee)}
        </p>
      </div>

      <div className="membership-plan-footer">
        <div className="membership-plan-period">
          <Clock size={20} aria-hidden="true" />

          <div>
            <p className="membership-plan-detail-label">
              Membership period
            </p>

            <p className="membership-plan-period-value">
              {formatMembershipDuration(
                plan.durationMonths
              )}
            </p>
          </div>
        </div>

        {applicationHref !== null ? (
          <Link
            href={applicationHref}
            className="membership-button membership-button-primary"
            aria-label={`Apply now for ${plan.name}`}
          >
            Apply Now
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        ) : (
          <button
            type="button"
            disabled
            className="membership-button membership-button-primary membership-apply-disabled"
            aria-label={`Application unavailable for ${plan.name}`}
          >
            Unavailable
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        )}
      </div>
    </article>
  );
}