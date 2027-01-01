/* ============================================================================
 * MORA HIKING CLUB — MY ACHIEVEMENTS PAGE (/achievements)
 * ----------------------------------------------------------------------------
 * Target path in mora-hiking-web: src/app/achievements/page.tsx
 * Folder: 06-achievements-leaderboard-admin-tharini
 * ============================================================================ */

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Award,
  Calendar,
  ExternalLink,
  Plus,
  Trophy,
} from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import AchievementHero from "@/components/achievements/AchievementHero";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import Badge, { type BadgeTone } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import Card from "@/components/ui/Card";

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

const FILTERS = ["ALL", "PENDING", "APPROVED", "REJECTED"] as const;

const STATUS_TONE: Record<AchievementStatus, BadgeTone> = {
  PENDING: "warning",
  APPROVED: "success",
  REJECTED: "danger",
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
    { label: "Total Submissions", value: achievements.length },
    { label: "Approved", value: approvedCount },
    { label: "Pending Review", value: pendingCount },
    { label: "Verified Points", value: totalPoints },
  ];

  const filteredAchievements = achievements.filter(
    (item) => filter === "ALL" || item.achievement_status === filter
  );

  return (
    <div className="min-h-screen">
      <AchievementHero
        eyebrow="Member Milestones"
        title="My Achievements"
        description="Every adventure is another milestone in your journey. Track approvals, certificates, and verified club points."
      >
        <Link
          href="/achievements/submit"
          className={buttonClasses({ variant: "primary", size: "md" })}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Submit Achievement</span>
        </Link>

        <Link
          href="/leaderboard"
          className={buttonClasses({
            variant: "outline",
            size: "md",
            className:
              "!border-white/30 !bg-white/10 !text-white hover:!border-[#7CE869] hover:!bg-white/18",
          })}
        >
          <Trophy className="h-4 w-4" aria-hidden="true" />
          <span>View Leaderboard</span>
        </Link>
      </AchievementHero>

      <div className="relative z-10 mx-auto -mt-8 max-w-7xl space-y-8 px-4 pb-16 sm:px-6 lg:px-8">
        {loading && (
          <Card variant="strong" className="py-12 text-center">
            <p role="status" className="text-sm text-[var(--text-secondary)]">
              Loading your achievements...
            </p>
          </Card>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-2xl border border-red-500/30 bg-red-500/12 p-4 text-sm font-medium text-red-700 dark:text-red-300"
          >
            {error}
          </div>
        )}

        {!loading && !error && (
          <>
            {/* Glass Stat Summary Cards */}
            <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {statistics.map((item) => (
                <Card key={item.label} variant="strong">
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    {item.label}
                  </p>
                  <p className="mt-2.5 text-3xl font-black text-[var(--brand-accent-text)] sm:text-4xl">
                    {item.value.toLocaleString()}
                  </p>
                </Card>
              ))}
            </section>

            {/* Filter Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-2xl font-black tracking-tight text-[var(--text-primary)]">
                Achievement History
              </h2>

              <nav
                aria-label="Filter achievements by status"
                className="flex flex-wrap gap-2"
              >
                {FILTERS.map((status) => (
                  <button
                    key={status}
                    type="button"
                    aria-pressed={filter === status}
                    onClick={() => setFilter(status)}
                    className={`min-h-9 rounded-full px-4 text-xs font-bold transition cursor-pointer ${
                      filter === status
                        ? "bg-[#06382D] text-white shadow-sm dark:bg-[#2E641B]"
                        : "border border-[var(--glass-border)] bg-[var(--glass-bg)] text-[var(--text-secondary)] hover:border-[var(--glass-border-hover)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {status.charAt(0) + status.slice(1).toLowerCase()}
                  </button>
                ))}
              </nav>
            </div>

            {/* Achievement Cards Grid */}
            {filteredAchievements.length > 0 ? (
              <section className="grid gap-5 md:grid-cols-2">
                {filteredAchievements.map((item) => (
                  <Card
                    key={item.achievement_id}
                    variant="glass"
                    interactive
                    className="flex flex-col space-y-4 p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge tone="brand">{item.achievement_type}</Badge>
                      <Badge tone={STATUS_TONE[item.achievement_status]}>
                        {item.achievement_status}
                      </Badge>
                    </div>

                    <div>
                      <h3 className="text-xl font-black text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.description || "No description provided."}
                      </p>
                    </div>

                    <p className="flex items-center gap-2 text-xs font-semibold text-[var(--text-muted)]">
                      <Calendar className="h-3.5 w-3.5 text-[#45AC32]" aria-hidden="true" />
                      <span>
                        Achieved:{" "}
                        {item.achieved_at
                          ? new Date(item.achieved_at).toLocaleDateString()
                          : "Not provided"}
                      </span>
                    </p>

                    {item.certificate_url &&
                      /^https?:\/\//i.test(item.certificate_url) && (
                        <div>
                          <a
                            href={item.certificate_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={buttonClasses({
                              variant: "outline",
                              size: "sm",
                            })}
                          >
                            <span>View Certificate</span>
                            <ExternalLink
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      )}

                    {item.achievement_status === "APPROVED" && (
                      <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                          Points Awarded
                        </p>
                        <p className="mt-1 text-2xl font-black text-[var(--brand-accent-text)]">
                          +{item.points_awarded} Points
                        </p>
                      </div>
                    )}

                    {item.achievement_status === "PENDING" && (
                      <p className="rounded-xl border border-amber-500/25 bg-amber-500/10 p-3.5 text-xs font-semibold text-amber-900 dark:text-amber-200">
                        Your submission is awaiting club administrator review.
                      </p>
                    )}

                    {item.review_notes && (
                      <div className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)]/70 p-4">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
                          Administrator Feedback
                        </p>
                        <p className="mt-1.5 text-sm text-[var(--text-primary)]">
                          {item.review_notes}
                        </p>
                      </div>
                    )}
                  </Card>
                ))}
              </section>
            ) : (
              <Card
                variant="glass"
                className="flex flex-col items-center py-14 text-center"
              >
                <Award
                  className="h-10 w-10 text-[#45AC32]"
                  aria-hidden="true"
                />
                <h3 className="mt-4 text-lg font-black text-[var(--text-primary)]">
                  No achievements found
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Submit your first hiking, training, or volunteering milestone
                  to start earning points.
                </p>
                <Link
                  href="/achievements/submit"
                  className={`mt-5 ${buttonClasses({ variant: "primary" })}`}
                >
                  Submit Achievement
                </Link>
              </Card>
            )}
          </>
        )}
      </div>
    </div>
  );
}
