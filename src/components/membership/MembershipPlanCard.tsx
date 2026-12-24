import Link from "next/link";

import type { MembershipPlan } from "@/types/membership";

import {
  formatMembershipFee,
  formatMembershipDuration,
} from "@/lib/membership-plans";

interface MembershipPlanCardProps {
  plan: MembershipPlan;
}

export default function MembershipPlanCard({
  plan,
}: MembershipPlanCardProps) {
  const isLifetime = plan.durationMonths === null;

  const durationLabel = isLifetime
    ? "LIFETIME"
    : plan.durationMonths === 12
      ? "ANNUAL"
      : "FIXED TERM";

  const iconClass =
    plan.group === "alumni"
      ? "bg-[#F5EDE5] text-[#A9744F]"
      : "bg-[#EAF3EB] text-[#1F4D36]";

  return (
    <article className="flex h-full flex-col rounded-xl border border-[#E1E8E1] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-7">
      <div className="flex items-start justify-between">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${iconClass}`}
          aria-hidden="true"
        >
          {isLifetime ? "∞" : "◷"}
        </div>

        <span className="rounded-md bg-[#F1F5F1] px-3 py-1.5 text-[10px] font-bold tracking-wider text-[#607568]">
          {durationLabel}
        </span>
      </div>

      <p className="mt-6 text-xs font-semibold tracking-widest text-[#8A978D]">
        MEMBERSHIP OPTION {plan.number}
      </p>

      <h4 className="mt-2 text-xl font-bold text-[#234634]">
        {plan.name}
      </h4>

      <p className="mt-3 flex-1 text-sm leading-6 text-[#78847B]">
        {plan.description}
      </p>

      <div className="mt-5 rounded-lg bg-[#FAF7F0] p-4">
        <p className="text-[10px] font-semibold tracking-wider text-[#887665]">
          MEMBERSHIP FEE
        </p>

        <p className="mt-1 text-sm font-semibold text-[#A9744F]">
          {formatMembershipFee(plan.fee)}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#EDF0EC] pt-5">
        <div>
          <p className="text-[10px] font-semibold tracking-wider text-[#929D94]">
            MEMBERSHIP PERIOD
          </p>

          <p className="mt-1 text-sm font-semibold text-[#365A43]">
            {formatMembershipDuration(plan.durationMonths)}
          </p>
        </div>

        <Link
          href="/register"
          className="rounded-lg bg-[#1F4D36] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#12301F]"
        >
          Apply Now
          <span className="ml-2" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </article>
  );
}