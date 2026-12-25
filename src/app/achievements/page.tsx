
"use client";

import Link from "next/link";
import AchievementHero from "@/components/achievements/AchievementHero";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

type AchievementStatus = "PENDING" | "APPROVED" | "REJECTED";

type Achievement = {
  achievement_id: number;
  title: string;
  achievement_type: string;
  description: string | null;
  achievement_status: AchievementStatus;
  achieved_at: string | null;
  certificate_url: string | null;
  review_notes: string | null;
  points_awarded: number;
};

const filters = ["ALL", "PENDING", "APPROVED", "REJECTED"] as const;

const statusStyles: Record<AchievementStatus, string> = {
  PENDING: "bg-amber-100 text-amber-800",
  APPROVED: "bg-emerald-100 text-emerald-800",
  REJECTED: "bg-red-100 text-red-800",
};

export default function AchievementsPage() {
  return (
    <ProtectedRoute>
      <MyAchievements />
    </ProtectedRoute>
  );
}

function MyAchievements() {
  const { token } = useAuth();

  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [filter, setFilter] = useState<string>("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Retrieve achievements belonging to the signed-in member.
  useEffect(() => {
    if (!token) return;

    const authToken = token;
    let cancelled = false;

    async function loadAchievements() {
      try {
        const data = await api<Achievement[]>(
          "/achievements",
          { cache: "no-store" },
          authToken
        );

        if (!cancelled) {
          setAchievements(data);
          setError("");
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load achievements."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadAchievements();

    return () => {
      cancelled = true;
    };
  }, [token]);

  const approvedCount = achievements.filter(
    (item) => item.achievement_status === "APPROVED"
  ).length;

  const pendingCount = achievements.filter(
    (item) => item.achievement_status === "PENDING"
  ).length;

  const totalPoints = achievements
    .filter((item) => item.achievement_status === "APPROVED")
    .reduce((total, item) => total + item.points_awarded, 0);

  const statistics = [
    { label: "Total Achievements", value: achievements.length },
    { label: "Approved", value: approvedCount },
    { label: "Pending", value: pendingCount },
    { label: "Total Points", value: totalPoints },
  ];

  const filteredAchievements = achievements.filter(
    (item) =>
      filter === "ALL" || item.achievement_status === filter
  );

  return (
    <div className="min-h-screen bg-cream text-deep">
      <AchievementHero
  title="My Achievements"
  description="Every adventure is another milestone in your journey."
  variant="light"
>
  <Link
    href="/achievements/submit"
    className="rounded-xl bg-forest px-6 py-3 text-sm font-semibold text-white hover:bg-deep"
  >
    + Submit Achievement
  </Link>

  <Link
    href="/leaderboard"
    className="rounded-xl border border-forest bg-white px-6 py-3 text-sm font-semibold text-forest"
  >
    View Leaderboard
  </Link>
</AchievementHero>

<div className="mx-auto max-w-7xl px-5 py-8 md:px-8">

        {loading && (
          <p role="status" className="py-6">
            Loading your achievements...
          </p>
        )}

        {error && (
          <div
            role="alert"
            className="mb-6 rounded-xl bg-red-100 p-4 text-sm text-red-800"
          >
            {error}
          </div>
        )}

        {!loading && !error && (
          <>
            <section className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {statistics.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-forest/10 bg-white p-5"
                >
                  <p className="text-sm">{item.label}</p>

                  <p className="mt-3 text-3xl font-bold text-forest">
                    {item.value}
                  </p>
                </div>
              ))}
            </section>

            <h2 className="mb-5 text-xl font-bold">
              Achievement History
            </h2>

            <nav className="mb-6 flex flex-wrap gap-2">
              {filters.map((status) => (
                <button
                  key={status}
                  type="button"
                  aria-pressed={filter === status}
                  onClick={() => setFilter(status)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold ${
                    filter === status
                      ? "bg-forest text-white"
                      : "border border-forest/10 bg-white"
                  }`}
                >
                  {status.charAt(0) + status.slice(1).toLowerCase()}
                </button>
              ))}
            </nav>

            <section className="grid gap-5 md:grid-cols-2">
              {filteredAchievements.map((item) => (
                <article
                  key={item.achievement_id}
                  className="rounded-2xl border border-forest/10 bg-white p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-forest">
                      {item.achievement_type}
                    </p>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[item.achievement_status]}`}
                    >
                      {item.achievement_status}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm">
                    {item.description || "No description provided."}
                  </p>

                  <p className="mt-3 text-sm">
                    Date:{" "}
                    {item.achieved_at
                      ? new Date(item.achieved_at).toLocaleDateString()
                      : "Not provided"}
                  </p>

                  {item.certificate_url &&
                    /^https?:\/\//i.test(item.certificate_url) && (
                      <a
                        href={item.certificate_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-block rounded-full border border-[var(--mhc-trail)] px-4 py-2 text-sm font-semibold text-forest"
                      >
                        View Certificate
                      </a>
                    )}

                  {item.achievement_status === "APPROVED" && (
                    <div className="mt-5 rounded-xl bg-cream p-4">
                      <p className="text-sm">Points Earned</p>

                      <p className="mt-1 text-2xl font-bold text-forest">
                        +{item.points_awarded}
                      </p>
                    </div>
                  )}

                  {item.achievement_status === "PENDING" && (
                    <p className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
                      Your achievement is awaiting administrator review.
                    </p>
                  )}

                  {item.review_notes && (
                    <div className="mt-4 rounded-xl bg-cream p-4">
                      <p className="text-sm font-bold">
                        Administrator Feedback
                      </p>

                      <p className="mt-2 text-sm">
                        {item.review_notes}
                      </p>
                    </div>
                  )}
                </article>
              ))}
            </section>

            {filteredAchievements.length === 0 && (
              <div className="rounded-2xl border border-forest/10 bg-white p-10 text-center">
                <h3 className="text-xl font-bold">
                  No achievements found
                </h3>

                <p className="mt-2 text-sm">
                  Submit an achievement to start building your journey.
                </p>

                <Link
                  href="/achievements/submit"
                  className="mt-5 inline-block rounded-full bg-forest px-6 py-3 text-sm font-bold text-white"
                >
                  Submit Achievement
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}


