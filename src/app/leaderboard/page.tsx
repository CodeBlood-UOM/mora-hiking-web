"use client";

import Link from "next/link";
import { useState } from "react";

type LeaderboardMember = {
  user_id: number;
  full_name: string;
  total_points: number;
  rank: number;
};

const sampleLeaderboard: LeaderboardMember[] = [
  {
    user_id: 1,
    full_name: "Kamal Perera",
    total_points: 450,
    rank: 1,
  },
  {
    user_id: 2,
    full_name: "Nimal Silva",
    total_points: 350,
    rank: 2,
  },
  {
    user_id: 3,
    full_name: "Sample Member",
    total_points: 280,
    rank: 3,
  },
  {
    user_id: 4,
    full_name: "Sahan Jayawardena",
    total_points: 200,
    rank: 4,
  },
  {
    user_id: 5,
    full_name: "Test Member",
    total_points: 100,
    rank: 5,
  },
];

const medalStyles: Record<number, string> = {
  1: "border-amber-300 bg-amber-50",
  2: "border-gray-300 bg-gray-50",
  3: "border-orange-300 bg-orange-50",
};

const medals: Record<number, string> = {
  1: "🥇",
  2: "🥈",
  3: "🥉",
};

export default function LeaderboardPage() {
  const [search, setSearch] = useState("");

  const leaderboard = [...sampleLeaderboard].sort(
    (a, b) => a.rank - b.rank || a.user_id - b.user_id
  );

  const topMembers = leaderboard.filter(
    (member) => member.rank <= 3
  );

  const filteredMembers = leaderboard.filter(
    (member) =>
      member.full_name
        .toLowerCase()
        .includes(search.trim().toLowerCase())
  );

  const totalPoints = leaderboard.reduce(
    (sum, member) => sum + member.total_points,
    0
  );

  return (
    <main className="min-h-screen bg-white text-gray-800">
      <div className="mx-auto max-w-7xl px-5 py-8 md:px-8">

        <Link
          href="/achievements"
          className="text-sm font-semibold text-emerald-700 hover:underline"
        >
          &larr; Back to My Achievements
        </Link>

        <header className="mb-10 mt-8">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-700">
            Mora Hiking Club
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
            Achievement Leaderboard
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Celebrating our most accomplished adventurers.
          </p>
        </header>

        <section className="mb-10 grid gap-4 sm:grid-cols-3">
          {[
            {
              label: "Ranked Members",
              value: leaderboard.length,
            },
            {
              label: "Total Points",
              value: totalPoints,
            },
            {
              label: "Highest Score",
              value: leaderboard[0]?.total_points ?? 0,
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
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

        <section className="mb-12">
          <h2 className="mb-6 text-xl font-bold text-gray-900">
            Top Adventurers
          </h2>

          <div className="grid gap-5 md:grid-cols-3">
            {topMembers.map((member) => (
              <article
                key={member.user_id}
                className={`rounded-2xl border p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md ${
                  medalStyles[member.rank]
                }`}
              >
                <p className="text-5xl">
                  {medals[member.rank]}
                </p>

                <p className="mt-4 text-xs font-bold uppercase tracking-widest text-gray-500">
                  Rank {member.rank}
                </p>

                <h3 className="mt-2 text-xl font-bold text-gray-900">
                  {member.full_name}
                </h3>

                <p className="mt-4 text-3xl font-bold text-emerald-700">
                  {member.total_points}
                </p>

                <p className="text-sm text-gray-500">
                  Achievement Points
                </p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-gray-900">
              Overall Rankings
            </h2>

            <input
              type="search"
              aria-label="Search members"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search member..."
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 sm:w-72"
            />
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">

              <thead className="border-b border-gray-200 bg-emerald-50 text-gray-700">
                <tr>
                  <th className="p-4">Rank</th>
                  <th className="p-4">Member</th>
                  <th className="p-4 text-right">Total Points</th>
                </tr>
              </thead>

              <tbody>
                {filteredMembers.map((member) => (
                  <tr
                    key={member.user_id}
                    className="border-b border-gray-100 last:border-0 hover:bg-gray-50"
                  >
                    <td className="p-4 font-bold text-emerald-700">
                      {medals[member.rank] ||
                        `#${member.rank}`}
                    </td>

                    <td className="p-4 font-semibold text-gray-800">
                      {member.full_name}
                    </td>

                    <td className="p-4 text-right font-bold text-emerald-700">
                      {member.total_points}
                    </td>
                  </tr>
                ))}

                {filteredMembers.length === 0 && (
                  <tr>
                    <td
                      colSpan={3}
                      className="p-10 text-center text-gray-500"
                    >
                      No members found.
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>
        </section>

        <div className="mt-8 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
          <h3 className="font-semibold text-emerald-800">
            How are rankings calculated?
          </h3>

          <p className="mt-2 text-sm text-emerald-700">
            Rankings are based on points awarded for approved
            achievements. Pending and rejected achievements
            do not contribute to leaderboard points.
          </p>
        </div>

        <footer className="mt-12 border-t border-gray-200 pt-6 text-center text-xs text-gray-500">
          Mora Hiking Club | Sample rankings for development
        </footer>

      </div>
    </main>
  );
}