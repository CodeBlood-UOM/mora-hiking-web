"use client";

import Link from "next/link";
import { useState } from "react";

type AchievementStatus =
  | "PENDING"
  | "APPROVED"
  | "REJECTED";

type Achievement = {
  achievement_id: number;
  title: string;
  achievement_type: string;
  description: string;
  achievement_status: AchievementStatus;
  achieved_at: string;
};

const sampleAchievements: Achievement[] = [
  {
    achievement_id: 1,
    title: "Knuckles Mountain Hike",
    achievement_type: "Hiking",
    description: "Successfully completed the mountain hiking expedition.",
    achievement_status: "APPROVED",
    achieved_at: "2026-12-12",
  },
  {
    achievement_id: 2,
    title: "Ella Nature Trail",
    achievement_type: "Hiking",
    description: "Participated in the club nature trail.",
    achievement_status: "PENDING",
    achieved_at: "2026-12-19",
  },
  {
    achievement_id: 3,
    title: "Outdoor Training",
    achievement_type: "Training",
    description: "Completed an outdoor skills training programme.",
    achievement_status: "REJECTED",
    achieved_at: "2026-12-20",
  },
];

const statusStyles: Record<AchievementStatus, string> = {
  APPROVED: "bg-emerald-100 text-emerald-800",
  PENDING: "bg-amber-100 text-amber-800",
  REJECTED: "bg-red-100 text-red-700",
};

export default function AchievementsPage() {
  const [filter, setFilter] = useState("ALL");

  const achievements = sampleAchievements;

  const approved = achievements.filter(
    (item) => item.achievement_status === "APPROVED"
  ).length;

  const pending = achievements.filter(
    (item) => item.achievement_status === "PENDING"
  ).length;

  const rejected = achievements.filter(
    (item) => item.achievement_status === "REJECTED"
  ).length;

  const filteredAchievements = achievements.filter(
    (item) =>
      filter === "ALL" ||
      item.achievement_status === filter
  );

  const statistics = [
    {
      label: "Total Achievements",
      value: achievements.length,
    },
    {
      label: "Approved",
      value: approved,
    },
    {
      label: "Pending",
      value: pending,
    },
    {
      label: "Rejected",
      value: rejected,
    },
  ];

  return (
    <main className="min-h-screen bg-white text-gray-800">
      <div className="mx-auto max-w-7xl px-5 py-8 md:px-8">

        <header className="mb-10 flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-700">
              Mora Hiking Club
            </p>

            <h1 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
              My Achievements
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Track your adventures and accomplishments.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/achievements/submit"
              className="rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              + Submit Achievement
            </Link>

            <Link
              href="/leaderboard"
              className="rounded-lg border border-emerald-700 px-5 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
            >
              Leaderboard
            </Link>
          </div>
        </header>

        <section className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {statistics.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <p className="text-sm text-gray-500">
                {item.label}
              </p>

              <p className="mt-3 text-3xl font-bold text-emerald-700">
                {item.value}
              </p>
            </div>
          ))}
        </section>

        <section>
          <h2 className="mb-5 text-xl font-bold text-gray-900">
            Achievement History
          </h2>

          <div className="mb-6 flex flex-wrap gap-2">
            {["ALL", "APPROVED", "PENDING", "REJECTED"].map(
              (status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilter(status)}
                  aria-pressed={filter === status}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                    filter === status
                      ? "bg-emerald-700 text-white"
                      : "border border-gray-200 bg-white text-gray-600 hover:border-emerald-500 hover:text-emerald-700"
                  }`}
                >
                  {status.charAt(0) +
                    status.slice(1).toLowerCase()}
                </button>
              )
            )}
          </div>

          <div className="grid gap-4">
            {filteredAchievements.map((item) => (
              <article
                key={item.achievement_id}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:border-emerald-300 hover:shadow-md"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                      {item.achievement_type}
                    </p>

                    <h3 className="mt-2 text-lg font-bold text-gray-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      {item.description}
                    </p>

                    <p className="mt-3 text-xs text-gray-500">
                      Achievement Date: {item.achieved_at}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[item.achievement_status]}`}
                  >
                    {item.achievement_status}
                  </span>
                </div>
              </article>
            ))}

            {filteredAchievements.length === 0 && (
              <div className="rounded-2xl border border-gray-200 p-10 text-center text-gray-500">
                No achievements found.
              </div>
            )}
          </div>
        </section>

        <footer className="mt-12 border-t border-gray-200 pt-6 text-center text-xs text-gray-500">
          Mora Hiking Club | Sample data for development
        </footer>

      </div>
    </main>
  );
}