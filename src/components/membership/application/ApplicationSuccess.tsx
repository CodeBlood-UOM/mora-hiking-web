"use client";

import Link from "next/link";

import {
  ArrowRight,
  CircleCheck,
  CreditCard,
  ShieldCheck,
} from "lucide-react";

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
      className="membership-application-success membership-surface"
      aria-labelledby="application-success-title"
    >
      {/* SUCCESS HEADER */}

      <div className="membership-application-success-header">
        <div className="membership-application-success-icon">
          <CircleCheck
            size={38}
            aria-hidden="true"
          />
        </div>

        <p className="membership-kicker">
          One step closer to the trail
        </p>

        <h2 id="application-success-title">
          Application received!
        </h2>

        <p>
          Your membership application has been
          submitted successfully. Complete your
          payment before committee review.
        </p>
      </div>

      {/* APPLICATION DETAILS */}

      <dl className="membership-application-success-details">
        <div className="membership-application-success-detail">
          <dt>Membership reference</dt>

          <dd>
            #{membership.membership_id}
          </dd>
        </div>

        <div className="membership-application-success-detail">
          <dt>Fee reference</dt>

          <dd>
            #{fee.fee_id}
          </dd>
        </div>

        <div className="membership-application-success-detail">
          <dt>Membership category</dt>

          <dd>
            {membership.category.category_name}
          </dd>
        </div>

        <div className="membership-application-success-detail">
          <dt>Membership status</dt>

          <dd className="membership-application-success-status">
            {membership.membership_status === "PENDING"
              ? "Pending"
              : membership.membership_status}
          </dd>
        </div>

        <div className="membership-application-success-detail">
          <dt>Payment status</dt>

          <dd className="membership-application-success-status">
            {fee.fee_status === "PENDING"
              ? "Awaiting payment"
              : fee.fee_status}
          </dd>
        </div>

        <div className="membership-application-success-amount">
          <dt>Amount payable</dt>

          <dd>
            {formatMembershipFee(fee.amount_due)}
          </dd>
        </div>
      </dl>

      {/* NEXT STEPS */}

      <div className="membership-application-success-next">
        <h3>What happens next?</h3>

        <ol className="membership-application-success-steps">
          {nextSteps.map((step, index) => (
            <li key={step}>
              <span
                className="membership-application-success-step-number"
                aria-hidden="true"
              >
                {index + 1}
              </span>

              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* PAYMENT HANDOVER */}

      <div className="membership-application-success-actions">
        {/*
          Payment gateway integration belongs to the
          payment module.

          The fee ID and membership ID are available
          from the successful application response.

          Do not invent a payment route or send the
          payable amount as a trusted client value.
        */}

        <button
          type="button"
          disabled
          aria-describedby="application-payment-notice"
          className="membership-button membership-button-primary membership-application-payment-disabled"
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
        </button>

        <p
          id="application-payment-notice"
          className="membership-application-payment-notice"
        >
          Payment integration is not available yet.
        </p>

        <Link
          href="/membership/profile"
          className="membership-button membership-button-secondary"
        >
          View My Membership

          <ArrowRight
            size={17}
            aria-hidden="true"
          />
        </Link>
      </div>

      {/* MEMBERSHIP ACTIVATION NOTICE */}

      <div className="membership-application-account-notice">
        <ShieldCheck
          size={23}
          aria-hidden="true"
        />

        <div>
          <strong>
            Your membership is not active yet.
          </strong>

          <p>
            Membership privileges become available
            only after payment verification and
            committee approval.
          </p>
        </div>
      </div>
    </section>
  );
}