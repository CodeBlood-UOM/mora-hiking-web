"use client";

import Link from "next/link";

import MembershipPlanCard from "@/components/membership/MembershipPlanCard";
import MembershipPlanSkeleton from "@/components/membership/MembershipPlanSkeleton";
import MembershipPlansFeedback from "@/components/membership/MembershipPlansFeedback";

import { MEMBERSHIP_GROUPS } from "@/lib/membership-plans";
import { useMembershipPlans } from "@/hooks/useMembershipPlans";

export default function MembershipPage() {
  const { plans, status, isPreview, retry } =
    useMembershipPlans();

  const membershipGroups = MEMBERSHIP_GROUPS.filter(
    (group) =>
      plans.some((plan) => plan.group === group.id)
  );
  return (
    <main className="min-h-screen bg-[#F7F8F6] text-[#24382E]">
      {/* Top navigation */}
      <header className="border-b border-[#E5EAE5] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/membership" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#075039] text-lg font-bold text-white">
              M
            </div>

            <div>
              <p className="text-sm font-bold tracking-wide text-[#174B37]">
                MORA HIKING CLUB
              </p>
              <p className="text-[10px] tracking-wider text-[#87948B]">
                UNIVERSITY OF MORATUWA
              </p>
            </div>
          </Link>

          <nav className="flex items-center gap-3 sm:gap-6">
            <Link
              href="/membership"
              className="hidden border-b-2 border-[#08734B] py-2 text-sm font-semibold text-[#08734B] sm:block"
            >
              Membership
            </Link>

            <Link
              href="/login"
              className="rounded-lg bg-[#075039] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#063D2D]"
            >
              Member Login
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        {/* Page heading */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-xs text-[#849087]">
            <span>Home</span>
            <span>/</span>
            <span className="font-medium text-[#28704E]">Membership</span>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#278052]">
                MORA HIKING CLUB
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                Membership Plans
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#77847B]">
                Explore the available membership options and find the one
                that suits your journey with the club.
              </p>
            </div>

            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-[#DCE5DD] bg-white px-4 py-2.5 text-sm font-medium text-[#315D45] transition hover:bg-[#EFF5EF] sm:self-auto"
            >
              Already a member?
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* Information banner */}
        <section className="mb-8 flex flex-col gap-3 rounded-xl border border-[#D8E9DC] bg-[#EDF6EF] p-5 sm:flex-row sm:items-center">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D8EBDD] text-lg text-[#17633D]">
            i
          </div>

          <div>
            <h2 className="text-sm font-semibold text-[#24583A]">
              Choose your membership category
            </h2>
            <p className="mt-1 text-sm leading-6 text-[#647A69]">
              Review the available options before proceeding with membership
              registration. Membership applications are subject to club
              approval.
            </p>
          </div>
        </section>

        {/* Membership plans */}
        <section aria-busy={status === "loading"}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold">
                Available Plans
              </h2>

              <p className="mt-1 text-sm text-[#849087]">
                Find the membership that suits your journey.
              </p>
            </div>

            {status === "success" && (
              <span className="rounded-full bg-[#E8F2EA] px-3 py-1 text-xs font-semibold text-[#267148]">
                {plans.length}{" "}
                {plans.length === 1 ? "Option" : "Options"}
              </span>
            )}
          </div>

          {isPreview && (
            <div className="mb-5 rounded-lg border border-[#E9DFC9] bg-[#FAF7F0] px-4 py-3 text-xs leading-5 text-[#887665]">
              Development preview — membership plans and fees
              are not connected to the live database.
            </div>
          )}

          {status === "loading" && (
            <div>
              <p
                role="status"
                className="mb-4 text-sm text-[#77847B]"
              >
                Loading membership plans...
              </p>

              <div className="grid gap-5 md:grid-cols-2">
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
            <div className="space-y-8">
              {membershipGroups.map((group) => (
                <div key={group.id}>
                  <div className="mb-4 border-l-4 border-[#1F4D36] pl-4">
                    <h3 className="text-xl font-bold text-[#1F4D36]">
                      {group.title}
                    </h3>

                    <p className="mt-1 text-sm text-[#77847B]">
                      {group.description}
                    </p>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    {plans
                      .filter((plan) => plan.group === group.id)
                      .map((plan) => (
                        <MembershipPlanCard
                          key={plan.categoryId ?? plan.number}
                          plan={plan}
                        />
                      ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Application information */}
        <section className="mt-8 rounded-xl border border-[#E1E8E1] bg-white p-6">
          <h2 className="text-base font-bold">What happens next?</h2>

          <div className="mt-5 grid gap-6 sm:grid-cols-3">
            {[
              {
                number: "01",
                title: "Choose a plan",
                description:
                  "Explore student and alumni membership options and choose your preferred category.",
              },
              {
                number: "02",
                title: "Register and pay",
                description:
                  "Complete your registration and submit the required membership payment.",
              },
              {
                number: "03",
                title: "Await approval",
                description:
                  "The club will review your application and verify your membership payment.",
              },
            ].map((step) => (
              <div key={step.number} className="flex gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF3EB] text-xs font-bold text-[#17623E]">
                  {step.number}
                </span>

                <div>
                  <h3 className="text-sm font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#849087]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="mt-10 border-t border-[#E3E9E3] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-[#849087] sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <p className="font-semibold tracking-wide text-[#315D45]">
            MORA HIKING CLUB
          </p>
          <p>University of Moratuwa</p>
        </div>
      </footer>
    </main>
  );
}

