/* ============================================================================
 * MORA HIKING CLUB â€” LANDING JOIN CALL-TO-ACTION SECTION
 * ----------------------------------------------------------------------------
 *
 * High-contrast dark-forest glass CTA banner paired with three frosted glass
 * member benefit cards, supporting both Light and Dark themes.
 * ============================================================================ */

import Link from "next/link";
import { ArrowRight, Award, Compass, IdCard } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import Card from "@/components/ui/Card";

const CLUB_HIGHLIGHTS = [
  {
    icon: Compass,
    title: "Guided Trails",
    description:
      "Join organized hikes and camping sessions with published itineraries and verified emergency contacts.",
  },
  {
    icon: IdCard,
    title: "Digital Member Profile",
    description:
      "Choose a student or alumni membership plan, access your digital ID card, and track event applications.",
  },
  {
    icon: Award,
    title: "Verified Achievements",
    description:
      "Submit hike certificates, earn administrator-verified points, and climb the club leaderboard.",
  },
];

export default function JoinSection() {
  return (
    <section
      aria-labelledby="join-section-heading"
      className="px-4 py-16 sm:px-6 md:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Main Dark Forest Glass Banner */}
        <div className="mhc-forest-hero relative rounded-3xl border border-white/15 px-6 py-12 shadow-2xl sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -bottom-24 h-80 w-80 rounded-full bg-[#45AC32]/25 blur-3xl"
          />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.3fr_0.7fr]">
            <div className="space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#8CE67C]">
                Join Mora Hiking Club
              </p>

              <h2
                id="join-section-heading"
                className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl"
              >
                Ready for Your Next Trail?
              </h2>

              <p className="max-w-2xl text-base leading-relaxed text-[#D2E4DC]">
                Create your member account to apply for upcoming hikes, access
                complete trip schedules, and connect with the University of
                Moratuwa hiking community.
              </p>

              <p className="text-sm font-bold italic text-[#93EE83]">
                &ldquo;The Trail Never Ends&rdquo;
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href="/register"
                className={buttonClasses({
                  variant: "primary",
                  size: "lg",
                  className: "w-full",
                })}
              >
                <span>Create an Account</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/login"
                  className={buttonClasses({
                    variant: "outline",
                    size: "md",
                    className:
                      "!border-white/30 !bg-white/10 !text-white hover:!border-[#7CE869] hover:!bg-white/18",
                  })}
                >
                  Sign In
                </Link>
                <Link
                  href="/membership"
                  className={buttonClasses({
                    variant: "outline",
                    size: "md",
                    className:
                      "!border-white/30 !bg-white/10 !text-white hover:!border-[#7CE869] hover:!bg-white/18",
                  })}
                >
                  View Plans
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Three Glass Member Benefit Cards */}
        <div className="grid gap-5 sm:grid-cols-3">
          {CLUB_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.title}
                variant="glass"
                interactive
                className="flex items-start gap-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#06382D]/10 text-[#06382D] dark:bg-[#45AC32]/15 dark:text-[#7CE869]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
