/* ============================================================================
 * MORA HIKING CLUB — MEMBERSHIP PLANS PAGE (/membership)
 * ----------------------------------------------------------------------------
 * Target path in mora-hiking-web: src/app/membership/page.tsx
 * Folder: 04-membership-sihari
 *
 * Displays live student & alumni membership categories from
 * GET /api/v1/membership/categories with frosted glass cards and a 3-step
 * registration guide.
 * ============================================================================ */

"use client";

import Image from "next/image";
import Link from "next/link";
import MembershipHeroArtwork from "@/components/membership/MembershipHeroArtwork";
import {
  ArrowRight,
  History,
  Info,
  ShieldCheck,
} from "lucide-react";
import MembershipPlanCard from "@/components/membership/MembershipPlanCard";
import MembershipPlanSkeleton from "@/components/membership/MembershipPlanSkeleton";
import MembershipPlansFeedback from "@/components/membership/MembershipPlansFeedback";
import Badge from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { MEMBERSHIP_GROUPS } from "@/lib/membership-plans";
import { useMembershipPlans } from "@/hooks/useMembershipPlans";
import { useAuth } from "@/hooks/useAuth";

const NEXT_STEPS = [
  {
    number: "01",
    title: "Choose a Plan",
    description:
      "Explore student and alumni membership categories and choose the tier that fits your journey.",
  },
  {
    number: "02",
    title: "Register & Submit Payment",
    description:
      "Create your Mora Hiking Club account and complete the required club membership payment.",
  },
  {
    number: "03",
    title: "Committee Approval",
    description:
      "The executive committee verifies your details and activates your digital Member ID card.",
  },
];

export default function MembershipPage() {
  const { plans, status, isPreview, retry } = useMembershipPlans();

  const { user, token, loading: authLoading } = useAuth();

  const isAuthenticated =
    !authLoading && Boolean(user && token);

  const membershipGroups = MEMBERSHIP_GROUPS.filter((group) =>
    plans.some((plan) => plan.group === group.id)
  );

  return (
    <div className="min-h-screen">
      {/* Brand Dark Forest Hero */}
      <header className="mhc-forest-hero relative isolate overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <MembershipHeroArtwork />

        <div className="relative z-10 mx-auto max-w-7xl">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-2 text-xs text-[#A8C6BA]"
          >
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#8CE67C]">Membership</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <Link href="/" className="mb-3 inline-block">
                <Image
                  src="/brand/logo-white.png"
                  alt="Mora Hiking Club"
                  width={1928}
                  height={746}
                  unoptimized
                  loading="eager"
                  className="h-auto w-[160px] object-contain sm:w-[200px]"
                />
              </Link>

              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#8CE67C]">
                Mora Hiking Club &middot; MHC
              </p>
              <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
                Membership Plans
              </h1>
              <p className="text-base leading-relaxed text-[#D0E2DA]">
                Explore our official student and alumni membership categories
                and become part of a community driven by adventure,
                sustainability, and camaraderie.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {!authLoading && (
                <>
                  {isAuthenticated && !isPreview && (
                    <Link
                      href="/membership/activity"
                      className={buttonClasses({
                        variant: "outline",
                        size: "md",
                        className:
                          "!border-white/30 !bg-white/10 !text-white hover:!border-[#7CE869] hover:!bg-white/18",
                      })}
                    >
                      <History
                        className="h-4 w-4"
                        aria-hidden="true"
                      />
                      <span>My Activity</span>
                    </Link>
                  )}

                  <Link
                    href={
                      isAuthenticated
                        ? "/membership/profile"
                        : "/login?next=/membership/profile"
                    }
                    className={buttonClasses({
                      variant: "outline",
                      size: "md",
                      className:
                        "!border-white/30 !bg-white/10 !text-white hover:!border-[#7CE869] hover:!bg-white/18",
                    })}
                  >
                    <span>
                      {isAuthenticated
                        ? "My Membership"
                        : "Already a member?"}
                    </span>

                    <ArrowRight
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        {/* Information Banner */}
        <Card
          variant="glass"
          className="flex flex-col gap-4 border-[#45AC32]/25 sm:flex-row sm:items-center"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#45AC32]/15 text-[var(--brand-accent-text)]">
            <Info className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-sm font-extrabold text-[var(--text-primary)]">
              Choose your membership category
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
              Review the available student and alumni categories below before
              registering. Membership applications are verified and approved by
              the club executive committee.
            </p>
          </div>
        </Card>

        {/* Membership Plans Section */}
        <section aria-busy={status === "loading"} className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-[var(--text-primary)]">
                Available Plans
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Find the membership category that matches your stage at UOM.
              </p>
            </div>

            {status === "success" && (
              <Badge tone="brand">
                {plans.length} {plans.length === 1 ? "Option" : "Options"}
              </Badge>
            )}
          </div>

          {isPreview && (
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs font-medium text-amber-900 dark:text-amber-200">
              Development preview — membership plans and fees are sample data
              and not connected to the live database.
            </div>
          )}

          {status === "loading" && (
            <div>
              <p
                role="status"
                className="mb-4 text-sm text-[var(--text-muted)]"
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
            <MembershipPlansFeedback variant="error" onRetry={retry} />
          )}

          {status === "success" && plans.length === 0 && (
            <MembershipPlansFeedback variant="empty" />
          )}

          {status === "success" && plans.length > 0 && (
            <div className="space-y-10">
              {membershipGroups.map((group) => (
                <div key={group.id}>
                  <div className="mb-5 border-l-4 border-[#45AC32] pl-4">
                    <h3 className="text-xl font-black text-[var(--text-primary)]">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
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

        {/* Three-Step Application Guide */}
        <Card variant="strong" className="p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <ShieldCheck
              className="h-5 w-5 text-[#45AC32]"
              aria-hidden="true"
            />
            <h2 className="text-lg font-black text-[var(--text-primary)]">
              What Happens Next?
            </h2>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {NEXT_STEPS.map((step) => (
              <div key={step.number} className="flex gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#06382D] text-xs font-black text-white dark:bg-[#2E641B]">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
