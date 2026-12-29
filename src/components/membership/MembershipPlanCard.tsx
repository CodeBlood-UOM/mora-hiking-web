/* ============================================================================
 * MORA HIKING CLUB — MEMBERSHIP PLAN CARD
 * ----------------------------------------------------------------------------
 * Target path in mora-hiking-web: src/components/membership/MembershipPlanCard.tsx
 * Folder: 04-membership-sihari
 * ============================================================================ */

import Link from "next/link";
import { ArrowRight, Clock3, Infinity as InfinityIcon } from "lucide-react";
import type { MembershipPlan } from "@/types/membership";
import {
  formatMembershipDuration,
  formatMembershipFee,
} from "@/lib/membership-plans";
import { getMembershipApplicationHref } from "@/lib/membership-application";
import Badge from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import Card from "@/components/ui/Card";

interface MembershipPlanCardProps {
  plan: MembershipPlan;
}

export default function MembershipPlanCard({ plan }: MembershipPlanCardProps) {
  const isLifetime = plan.durationMonths === null;
  const isAlumni = plan.group === "alumni";

  const applicationHref = getMembershipApplicationHref(
    plan.categoryId
  );

  const durationLabel = isLifetime
    ? "LIFETIME"
    : plan.durationMonths === 12
      ? "ANNUAL"
      : "FIXED TERM";

  return (
    <Card
      variant="glass"
      interactive
      className="flex h-full flex-col p-6 sm:p-7"
    >
      {/* Top Row: Icon Badge + Duration Pill */}
      <div className="flex items-start justify-between gap-3">
        <div
          aria-hidden="true"
          className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
            isAlumni
              ? "bg-[#A9744F]/15 text-[#8A5835] dark:bg-[#A9744F]/25 dark:text-[#E7BC96]"
              : "bg-[#06382D]/12 text-[#06382D] dark:bg-[#45AC32]/18 dark:text-[#7CE869]"
          }`}
        >
          {isLifetime ? (
            <InfinityIcon className="h-6 w-6" />
          ) : (
            <Clock3 className="h-5 w-5" />
          )}
        </div>

        <Badge tone={isAlumni ? "earth" : "brand"}>{durationLabel}</Badge>
      </div>

      {/* Plan Option Number & Name */}
      <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--text-muted)]">
        Membership Option {plan.number}
      </p>

      <h4 className="mt-1.5 text-xl font-black text-[var(--text-primary)]">
        {plan.name}
      </h4>

      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
        {plan.description}
      </p>

      {/* Membership Fee Callout */}
      <div className="mt-5 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)] p-4">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[var(--text-muted)]">
          Membership Fee
        </p>
        <p className="mt-1 text-lg font-black text-[var(--brand-earth-text)]">
          {formatMembershipFee(plan.fee)}
        </p>
      </div>

      {/* Bottom Row: Validity Period + Standardized Apply CTA */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--glass-border)] pt-5">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Membership Period
          </p>
          <p className="mt-1 text-sm font-bold text-[var(--text-primary)]">
            {formatMembershipDuration(plan.durationMonths)}
          </p>
        </div>

        {applicationHref ? (
          <Link
            href={applicationHref}
            className={buttonClasses({
              variant: "primary",
              size: "sm",
            })}
            aria-label={`Apply now for ${plan.name}`}
          >
            <span>Apply Now</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : (
          <button
            type="button"
            disabled
            className={buttonClasses({
              variant: "primary",
              size: "sm",
            })}
          >
            Unavailable
          </button>
        )}
      </div>
    </Card>
  );
}
