"use client";

import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Backpack,
  GraduationCap,
  MountainSnow,
  ClipboardList,
  CreditCard,
  ShieldCheck,
} from "lucide-react";

import MembershipHero from "@/components/membership/MembershipHero";
import MembershipPlanCard from "@/components/membership/MembershipPlanCard";
import MembershipPlanSkeleton from "@/components/membership/MembershipPlanSkeleton";
import MembershipPlansFeedback from "@/components/membership/MembershipPlansFeedback";

import { MEMBERSHIP_GROUPS } from "@/lib/membership-plans";
import { useMembershipPlans } from "@/hooks/useMembershipPlans";

const APPLICATION_STEPS = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Choose a plan",
    description:
      "Explore student and alumni membership options and choose your preferred category.",
  },
  {
    number: "02",
    icon: CreditCard,
    title: "Register and pay",
    description:
      "Complete your registration and submit the required membership payment.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Await approval",
    description:
      "The club will review your application and verify your membership payment.",
  },
];

export default function MembershipPage() {
  const { plans, status, isPreview, retry } =
    useMembershipPlans();

  const membershipGroups = MEMBERSHIP_GROUPS.filter(
    (group) =>
      plans.some((plan) => plan.group === group.id)
  );

  return (
    <div className="min-h-screen">
      <MembershipHero
        title="Membership Plans"
        description="Explore our membership options and become part of a community that shares your passion for adventure, nature and exploration."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Membership" },
        ]}
      >
        <Link
          href="/login"
          className="membership-button membership-button-light"
        >
          Already a member?
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </MembershipHero>

      <div className="membership-container membership-main-content">
        {/* Membership introduction */}
        <section className="membership-intro membership-surface">
          <div
            className="membership-intro-icon"
            aria-hidden="true"
          >
            <Compass size={30} />
          </div>

          <div>
            <p className="membership-kicker">
              Begin your journey
            </p>

            <h2>Find your place on the trail</h2>

            <p className="membership-muted">
              Review the available options before proceeding
              with membership registration. Membership
              applications are subject to club approval.
            </p>
          </div>
        </section>

        {/* Available membership plans */}
        <section
          className="membership-plans-section"
          aria-labelledby="membership-plans-heading"
          aria-busy={status === "loading"}
        >
          <div className="membership-section-header">
            <div>
              <p className="membership-kicker">
                Your next adventure
              </p>

              <h2
                id="membership-plans-heading"
                className="membership-section-title"
              >
                Available Plans
              </h2>

              <p className="membership-muted">
                Find the membership that suits your journey.
              </p>
            </div>

            {status === "success" && (
              <span className="membership-option-count">
                {plans.length}{" "}
                {plans.length === 1 ? "Option" : "Options"}
              </span>
            )}
          </div>

          {isPreview && (
            <div className="membership-preview-notice">
              Development preview &mdash; membership plans
              and fees are not connected to the live database.
            </div>
          )}

          {status === "loading" && (
            <div>
              <p
                role="status"
                className="membership-loading-message"
              >
                Loading membership plans...
              </p>

              <div className="membership-plan-grid">
                {Array.from({ length: 4 }, (_, index) => (
                  <MembershipPlanSkeleton key={index} />
                ))}
              </div>
            </div>
          )}

          {status === "error" && (
            <MembershipPlansFeedback
              variant="error"
              onRetry={retry}
            />
          )}

          {status === "success" && plans.length === 0 && (
            <MembershipPlansFeedback variant="empty" />
          )}

          {status === "success" && plans.length > 0 && (
            <div className="membership-plan-groups">
              {membershipGroups.map((group) => {
                const GroupIcon =
                  group.id === "student"
                    ? Backpack
                    : group.id === "alumni"
                      ? GraduationCap
                      : MountainSnow;

                return (
                  <div
                    key={group.id}
                    className="membership-plan-group"
                  >
                    <div className="membership-group-heading">
                      <div
                        className="membership-group-icon"
                        aria-hidden="true"
                      >
                        <GroupIcon size={24} />
                      </div>

                      <div>
                        <h3>{group.title}</h3>

                        <p className="membership-muted">
                          {group.description}
                        </p>
                      </div>
                    </div>

                    <div className="membership-plan-grid">
                      {plans
                        .filter(
                          (plan) => plan.group === group.id
                        )
                        .map((plan) => (
                          <MembershipPlanCard
                            key={
                              plan.categoryId ?? plan.number
                            }
                            plan={plan}
                          />
                        ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Membership application process */}
        <section
          className="membership-process"
          aria-labelledby="membership-process-heading"
        >
          <div className="membership-process-heading">
            <p className="membership-kicker">
              The path to membership
            </p>

            <h2 id="membership-process-heading">
              What happens next?
            </h2>

            <p>
              Three steps to begin your journey with
              Mora Hiking Club.
            </p>
          </div>

          <ol className="membership-process-grid">
            {APPLICATION_STEPS.map((step) => {
              const StepIcon = step.icon;

              return (
                <li
                  key={step.number}
                  className="membership-process-step"
                >
                  <div className="membership-process-marker">
                    <span aria-hidden="true">
                      {step.number}
                    </span>

                    <StepIcon
                      size={26}
                      aria-hidden="true"
                    />
                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </div>
  );
}