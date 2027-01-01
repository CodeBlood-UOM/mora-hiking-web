
"use client";

import Link from "next/link";

import {
  ArrowRight,
  CircleCheck,
  CreditCard,
  ShieldCheck,
} from "lucide-react";

import Card from "@/components/ui/Card";
import Button, { buttonClasses } from "@/components/ui/Button";

import ApplicationInformationNotice from "./ApplicationInformationNotice";

import type {
  MembershipApplicationResponse,
} from "@/types/membership";

import {
  formatMembershipFee,
} from "@/lib/membership-plans";

interface ApplicationSuccessProps {
  response: MembershipApplicationResponse;
}

export default function ApplicationSuccess({
  response,
}: ApplicationSuccessProps) {
  const { membership, fee } = response;

  const nextSteps = [
    "Complete your membership payment.",
    "Wait for the committee to review your application.",
    "Receive your membership decision.",
  ];

  return (
    <section
      className="min-w-0"
      aria-labelledby="application-success-title"
    >
      <Card variant="strong" className="space-y-8">

        {/* SUCCESS HEADER */}

        <div className="flex flex-col items-center space-y-4 border-b border-[var(--glass-border)] pb-7 text-center">
          <div className="flex size-20 items-center justify-center rounded-full border border-[#45AC32]/30 bg-[#45AC32]/15 text-[var(--brand-accent-text)] ring-8 ring-[#45AC32]/5">
            <CircleCheck
              size={40}
              aria-hidden="true"
            />
          </div>

          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--brand-accent-text)]">
            One step closer to the trail
          </p>

          <h2
            id="application-success-title"
            className="text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Application received!
          </h2>

          <p className="max-w-lg text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Your membership application has been
            submitted successfully. Complete your
            payment before committee review.
          </p>
        </div>

        {/* APPLICATION DETAILS */}

        <dl className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="min-w-0 space-y-2 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)] p-4">
            <dt className="text-xs font-medium text-[var(--text-muted)]">
              Membership reference
            </dt>

            <dd className="break-words text-lg font-black text-[var(--text-primary)]">
              #{membership.membership_id}
            </dd>
          </div>

          <div className="min-w-0 space-y-2 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)] p-4">
            <dt className="text-xs font-medium text-[var(--text-muted)]">
              Fee reference
            </dt>

            <dd className="break-words text-lg font-black text-[var(--text-primary)]">
              #{fee.fee_id}
            </dd>
          </div>

          <div className="min-w-0 space-y-2 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)] p-4 sm:col-span-2">
            <dt className="text-xs font-medium text-[var(--text-muted)]">
              Membership category
            </dt>

            <dd className="break-words text-base font-extrabold text-[var(--text-primary)]">
              {membership.category.category_name}
            </dd>
          </div>

          <div className="min-w-0 space-y-2 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)] p-4">
            <dt className="text-xs font-medium text-[var(--text-muted)]">
              Membership status
            </dt>

            <dd>
              <span
                className={`inline-flex max-w-full rounded-lg px-3 py-1.5 text-xs font-bold ${
                  membership.membership_status === "PENDING"
                    ? "bg-amber-500/15 text-amber-800 dark:text-amber-200"
                    : "bg-[var(--bg-surface)] text-[var(--text-primary)]"
                }`}
              >
                {membership.membership_status === "PENDING"
                  ? "Pending"
                  : membership.membership_status}
              </span>
            </dd>
          </div>

          <div className="min-w-0 space-y-2 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)] p-4">
            <dt className="text-xs font-medium text-[var(--text-muted)]">
              Payment status
            </dt>

            <dd>
              <span
                className={`inline-flex max-w-full rounded-lg px-3 py-1.5 text-xs font-bold ${
                  fee.fee_status === "PENDING"
                    ? "bg-amber-500/15 text-amber-800 dark:text-amber-200"
                    : "bg-[var(--bg-surface)] text-[var(--text-primary)]"
                }`}
              >
                {fee.fee_status === "PENDING"
                  ? "Awaiting payment"
                  : fee.fee_status}
              </span>
            </dd>
          </div>

          <div className="min-w-0 space-y-2 rounded-xl border border-[#45AC32]/30 bg-[#45AC32]/10 p-5 sm:col-span-2">
            <dt className="text-sm font-semibold text-[var(--text-secondary)]">
              Amount payable
            </dt>

            <dd className="break-words text-3xl font-black tracking-tight text-[var(--brand-accent-text)]">
              {formatMembershipFee(fee.amount_due)}
            </dd>
          </div>
        </dl>

        {/* NEXT STEPS */}

        <div className="space-y-5">
          <h3 className="text-lg font-black text-[var(--text-primary)]">
            What happens next?
          </h3>

          <ol className="space-y-4">
            {nextSteps.map((step, index) => (
              <li
                key={step}
                className="flex items-center gap-3"
              >
                <span
                  className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#06382D] text-sm font-black text-white dark:bg-[#2E641B]"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>

                <span className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* PAYMENT HANDOVER */}

        <div className="space-y-4 border-t border-[var(--glass-border)] pt-6">
          {/*
            Payment gateway integration belongs to the
            payment module.

            The fee ID and membership ID are available
            from the successful application response.

            Do not invent a payment route or send the
            payable amount as a trusted client value.
          */}

          <div className="space-y-2">
            <Button
              type="button"
              variant="primary"
              disabled
              aria-describedby="application-payment-notice"
              className="w-full"
            >
              <CreditCard
                size={19}
                aria-hidden="true"
              />

              Proceed to Payment

              <ArrowRight
                size={17}
                aria-hidden="true"
              />
            </Button>

            <p
              id="application-payment-notice"
              className="text-center text-xs leading-relaxed text-[var(--text-muted)]"
            >
              Payment integration is not available yet.
            </p>
          </div>

          <Link
            href="/membership/profile"
            className={buttonClasses({
              variant: "outline",
              size: "md",
              className: "w-full",
            })}
          >
            View My Membership

            <ArrowRight
              size={17}
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* MEMBERSHIP ACTIVATION NOTICE */}

        <ApplicationInformationNotice
          icon={ShieldCheck}
          title="Your membership is not active yet."
        >
          <p>
            Membership privileges become available
            only after payment verification and
            committee approval.
          </p>
        </ApplicationInformationNotice>
      </Card>
    </section>
  );
}
