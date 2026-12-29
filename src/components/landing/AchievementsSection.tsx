
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import "@/styles/theme.css";

type ClubStatistics = {
  active_members: number;
  completed_events: number;
  approved_achievements: number;
  total_points: number;
};

export default function AchievementsSection() {
  const [statistics, setStatistics] =
    useState<ClubStatistics | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Retrieve live club statistics from the backend.
  useEffect(() => {
    let cancelled = false;

    async function loadStatistics() {
      try {
        const data = await api<ClubStatistics>(
          "/club/statistics",
          { cache: "no-store" }
        );

        if (!cancelled) {
          setStatistics(data);
          setError("");
        }
      } catch {
        if (!cancelled) {
          setError(
            "Club statistics are temporarily unavailable."
          );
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
      label: "Active Members",
      value: statistics?.active_members,
      description: "A growing community of adventurers",
    },
    {
      number: "02",
      label: "Completed Events",
      value: statistics?.completed_events,
      description: "Exploring new trails together",
    },
    {
      number: "03",
      label: "Achievements",
      value: statistics?.approved_achievements,
      description: "Celebrating verified milestones",
    },
    {
      number: "04",
      label: "Points Earned",
      value: statistics?.total_points,
      description: "Recognising dedication and progress",
    },
  ];

  return (
    <section
      id="achievements"
      className="relative overflow-hidden bg-[var(--mhc-night)] py-16 text-white md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-forest/30 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">

        <header className="mx-auto mb-12 max-w-2xl text-center">

          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[var(--mhc-summit)]" />

            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--mhc-summit)]">
              Every Step Counts
            </p>

            <span className="h-px w-8 bg-[var(--mhc-summit)]" />
          </div>

          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
            Our Journey in Numbers
          </h2>

          <p className="mt-5 text-sm leading-relaxed text-white/70 md:text-base">
            Every trail explored, every milestone achieved,
            and every connection made tells our story.
          </p>

        </header>

        {loading && (
          <p
            role="status"
            className="mb-6 text-center text-sm text-white/70"
          >
            Loading club statistics...
          </p>
        )}

        {error && (
          <p
            role="alert"
            className="mb-6 text-center text-sm text-[var(--mhc-warning)]"
          >
            {error}
          </p>
        )}

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

          {items.map((item) => (
            <article
              key={item.label}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 transition-colors hover:border-[var(--mhc-summit)] hover:bg-white/10 md:p-8"
            >

              <p
                aria-hidden="true"
                className="text-xs font-semibold tracking-widest text-white/50"
              >
                {item.number}
              </p>

              <div className="my-5 h-px bg-white/10" />

              <p className="text-3xl font-black tabular-nums text-[var(--mhc-summit)] md:text-5xl">
                {item.value === undefined
                  ? "\u2014"
                  : item.value.toLocaleString()}
              </p>

              <h3 className="mt-4 text-sm font-bold md:text-lg">
                {item.label}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-white/70 md:text-sm">
                {item.description}
              </p>

              <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-1 w-full bg-[var(--mhc-summit)] opacity-40 transition-opacity group-hover:opacity-100"
              />

            </article>
          ))}

        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4">

          <Link
            href="/leaderboard"
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-cream"
          >
            View Leaderboard
          </Link>

          <Link
            href="/achievements/submit"
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Submit Achievement
          </Link>

        </div>

        <p className="mt-10 text-center text-sm italic text-white/60">
          The Trail Never Ends
        </p>

      </div>
    </section>
  );
}
