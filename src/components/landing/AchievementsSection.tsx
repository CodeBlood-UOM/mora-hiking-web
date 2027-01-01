/* ============================================================================
 * MORA HIKING CLUB — LANDING LIVE CLUB STATISTICS SECTION
 * ----------------------------------------------------------------------------
 * Target path in mora-hiking-web: src/components/landing/AchievementsSection.tsx
 * Folder: 06-achievements-leaderboard-admin-tharini
 *
 * Fetches GET /api/v1/club/statistics and presents live milestones in frosted
 * dark-emerald glass cards with standardized CTA links.
 * ============================================================================ */

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Award, Compass, Trophy, Users } from "lucide-react";
import { api } from "@/lib/api";
import { buttonClasses } from "@/components/ui/Button";

type ClubStatistics = {
  active_members: number;
  completed_events: number;
  approved_achievements: number;
  total_points: number;
};

export default function AchievementsSection() {
  const [statistics, setStatistics] = useState<ClubStatistics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadStatistics() {
      try {
        const data = await api<ClubStatistics>("/club/statistics", {
          cache: "no-store",
        });

        if (!cancelled) {
          setStatistics(data);
          setError("");
        }
      } catch {
        if (!cancelled) {
          setError("Club statistics are temporarily unavailable.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadStatistics();
    return () => {
      cancelled = true;
    };
  }, []);

  const items = [
    {
      number: "01",
      icon: Users,
      label: "Active Members",
      value: statistics?.active_members,
      description: "A growing community of university adventurers",
    },
    {
      number: "02",
      icon: Compass,
      label: "Completed Events",
      value: statistics?.completed_events,
      description: "Exploring Sri Lanka's finest trails together",
    },
    {
      number: "03",
      icon: Award,
      label: "Verified Achievements",
      value: statistics?.approved_achievements,
      description: "Celebrating milestones reviewed by club leaders",
    },
    {
      number: "04",
      icon: Trophy,
      label: "Points Earned",
      value: statistics?.total_points,
      description: "Recognising dedication, skill, and leadership",
    },
  ];

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-section-heading"
      className="mhc-forest-hero px-4 py-16 sm:px-6 md:py-24 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#45AC32]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#2E641B]/28 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Centered Header */}
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#45AC32]" />
            <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#8CE67C]">
              Every Step Counts
            </p>
            <span className="h-px w-8 bg-[#45AC32]" />
          </div>

          <h2
            id="achievements-section-heading"
            className="text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl"
          >
            Our Journey in Numbers
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#C9DFD5] md:text-base">
            Every trail explored, every milestone verified, and every summit
            reached tells our shared story.
          </p>
        </header>

        {loading && (
          <p
            role="status"
            className="mb-6 text-center text-sm text-[#B7D0C5]"
          >
            Loading live club statistics...
          </p>
        )}

        {error && (
          <p
            role="alert"
            className="mb-6 text-center text-sm font-medium text-amber-200"
          >
            {error}
          </p>
        )}

        {/* Four Frosted Glass Metric Tiles */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.label}
                className="mhc-glass-hero-card group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#7CE869]/50 md:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#45AC32]/20 text-[#8CE67C]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-xs font-extrabold tracking-widest text-white/45"
                  >
                    {item.number}
                  </span>
                </div>

                <div className="my-5 h-px bg-white/10" />

                <p className="text-4xl font-black tabular-nums text-[#7CE869] md:text-5xl">
                  {item.value === undefined
                    ? "\u2014"
                    : item.value.toLocaleString()}
                </p>

                <h3 className="mt-3 text-base font-extrabold text-white">
                  {item.label}
                </h3>

                <p className="mt-1.5 text-xs leading-relaxed text-[#C2D9CF] sm:text-sm">
                  {item.description}
                </p>

                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#2E641B] via-[#45AC32] to-[#7CE869] opacity-40 transition-opacity duration-300 group-hover:opacity-100"
                />
              </article>
            );
          })}
        </div>

        {/* Standardized CTA Actions */}
        <div className="mt-10 flex flex-wrap justify-center gap-3.5">
          <Link
            href="/leaderboard"
            className={buttonClasses({ variant: "primary", size: "lg" })}
          >
            <span>View Leaderboard</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            href="/achievements/submit"
            className={buttonClasses({
              variant: "outline",
              size: "lg",
              className:
                "!border-white/30 !bg-white/10 !text-white hover:!border-[#7CE869] hover:!bg-white/18",
            })}
          >
            Submit Achievement
          </Link>
        </div>

        {/* Official Italicized Tagline */}
        <p className="mt-10 text-center text-sm font-bold italic text-[#93EE83]/85">
          &ldquo;The Trail Never Ends&rdquo;
        </p>
      </div>
    </section>
  );
}
