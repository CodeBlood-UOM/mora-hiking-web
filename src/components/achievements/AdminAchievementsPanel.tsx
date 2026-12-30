
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";

type AchievementStatus = "PENDING" | "APPROVED" | "REJECTED";

type Achievement = {
  achievement_id: number;
  user_id: number;
  member_name: string | null;
  title: string;
  achievement_type: string;
  description: string | null;
  achieved_at: string | null;
  certificate_url: string | null;
  achievement_status: AchievementStatus;
  review_notes: string | null;
  points_awarded: number;
};

type PointRule = {
  rule_id: number;
  rule_code: string;
  rule_name: string;
  points_value: number;
  is_active: boolean;
};

const statusStyles: Record<AchievementStatus, string> = {
  PENDING: "bg-amber-100 text-amber-800",
  APPROVED: "bg-emerald-100 text-emerald-800",
  REJECTED: "bg-red-100 text-red-700",
};

const filters = ["ALL", "PENDING", "APPROVED", "REJECTED"] as const;

export default function AdminAchievementsPanel({
  embedded = false,
}: {
  embedded?: boolean;
}) {
  const { token, isAdmin } = useAuth();

  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [pointRules, setPointRules] = useState<PointRule[]>([]);
  const [filter, setFilter] = useState<string>("ALL");
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [selectedRules, setSelectedRules] =
    useState<Record<number, number>>({});
  const [loading, setLoading] = useState(true);
  const [reviewingId, setReviewingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Load achievement submissions and active point rules.
  useEffect(() => {
    if (!token || !isAdmin) return;

    let cancelled = false;

    async function loadData() {
      try {
        const [achievementData, ruleData] = await Promise.all([
          api<Achievement[]>(
            "/admin/achievements",
            { cache: "no-store" },
            token ?? undefined
          ),
          api<PointRule[]>(
            "/admin/point-rules",
            { cache: "no-store" },
            token ?? undefined
          ),
        ]);

        if (!cancelled) {
          setAchievements(achievementData);
          setPointRules(ruleData);
          setError("");
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load data."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadData();

    return () => {
      cancelled = true;
    };
  }, [token, isAdmin]);

  // Submit an administrator's review to the backend.
  async function reviewAchievement(
    id: number,
    decision: "APPROVED" | "REJECTED"
  ) {
    if (!token || !isAdmin || reviewingId !== null) return;

    setError("");
    setMessage("");

    const achievement = achievements.find(
      (item) => item.achievement_id === id
    );

    if (!achievement || achievement.achievement_status !== "PENDING") {
      return;
    }

    const rule = pointRules.find(
      (item) => item.rule_id === selectedRules[id]
    );

    if (decision === "APPROVED" && !rule) {
      setError("Please select a point rule before approving.");
      return;
    }

    setReviewingId(id);

    try {
      const updated = await api<Achievement>(
        `/admin/achievements/${id}`,
        {
          method: "PATCH",
          body: JSON.stringify({
            decision,
            review_notes: notes[id]?.trim() || null,
            rule_id: decision === "APPROVED" ? rule?.rule_id : null,
          }),
        },
        token
      );

      setAchievements((current) =>
        current.map((item) =>
          item.achievement_id === id ? updated : item
        )
      );

      setMessage(
        `Achievement successfully ${decision.toLowerCase()}.`
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Review failed."
      );
    } finally {
      setReviewingId(null);
    }
  }

  const statistics = [
    { label: "Total Achievements", value: achievements.length },
    {
      label: "Pending",
      value: achievements.filter(
        (item) => item.achievement_status === "PENDING"
      ).length,
    },
    {
      label: "Approved",
      value: achievements.filter(
        (item) => item.achievement_status === "APPROVED"
      ).length,
    },
    {
      label: "Rejected",
      value: achievements.filter(
        (item) => item.achievement_status === "REJECTED"
      ).length,
    },
  ];

  const filteredAchievements = achievements.filter(
    (item) =>
      filter === "ALL" || item.achievement_status === filter
  );

  return (
    <div className={`${embedded ? "" : "min-h-screen"} bg-[var(--mhc-mist)] text-[var(--mhc-ink)]`}>
      <div className={embedded ? "w-full" : "mx-auto max-w-7xl px-5 py-8 md:px-8"}>
       {!embedded && (
  <Link
    href="/admin"
    className="text-sm font-semibold text-[var(--mhc-trail)] hover:underline"
  >
    &larr; Back to Admin Dashboard
  </Link>
)}

        <header className="mb-8 mt-6 rounded-2xl bg-[var(--mhc-forest)] p-8 text-white">
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--mhc-neon)]">
            Mora Hiking Club
          </p>

          <h1 className="mt-3 text-3xl font-bold">
            Achievement Approval Panel
          </h1>

          <p className="mt-2 text-sm text-[var(--mhc-stone)]">
            Review member achievements, verify certificates and award points.
          </p>
        </header>

        {loading && (
          <p role="status" className="mb-6 text-sm">
            Loading achievements...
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

        {message && (
          <div
            role="status"
            className="mb-6 rounded-xl bg-emerald-100 p-4 text-sm text-emerald-800"
          >
            {message}
          </div>
        )}

        {!loading && (
          <>
            <section className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {statistics.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[var(--mhc-stone)] bg-white p-5"
                >
                  <p className="text-sm">{item.label}</p>
                  <p className="mt-2 text-3xl font-bold text-[var(--mhc-trail)]">
                    {item.value}
                  </p>
                </div>
              ))}
            </section>

            <h2 className="mb-4 text-xl font-bold">
              Achievement Submissions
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
                      ? "bg-[var(--mhc-forest)] text-white"
                      : "border border-[var(--mhc-stone)] bg-white"
                  }`}
                >
                  {status.charAt(0) + status.slice(1).toLowerCase()}
                </button>
              ))}
            </nav>

            <section className="grid gap-5">
              {filteredAchievements.map((item) => (
                <article
                  key={item.achievement_id}
                  className="rounded-2xl border border-[var(--mhc-stone)] bg-white p-6"
                >
                  <div className="flex flex-wrap justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[var(--mhc-trail)]">
                        {item.achievement_type}
                      </p>

                      <h3 className="mt-2 text-xl font-bold">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm">
                        Member: {item.member_name || `Member #${item.user_id}`}
                      </p>

                      <p className="mt-1 text-sm">
                        Achievement Date:{" "}
                        {item.achieved_at
                          ? new Date(item.achieved_at).toLocaleDateString()
                          : "Not provided"}
                      </p>
                    </div>

                    <span
                      className={`h-fit rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[item.achievement_status]}`}
                    >
                      {item.achievement_status}
                    </span>
                  </div>

                  <p className="mt-4 text-sm">
                    {item.description || "No description provided."}
                  </p>

                  {item.certificate_url &&
                    /^https?:\/\//i.test(item.certificate_url) && (
                      <a
                        href={item.certificate_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-block rounded-full border border-[var(--mhc-trail)] px-4 py-2 text-sm font-semibold text-[var(--mhc-trail)] hover:underline"
                      >
                        View Certificate
                      </a>
                    )}

                  {item.achievement_status === "PENDING" ? (
                    <div className="mt-6 space-y-4 border-t border-[var(--mhc-stone)] pt-5">
                      <div>
                        <label
                          htmlFor={`notes-${item.achievement_id}`}
                          className="mb-2 block text-sm font-semibold"
                        >
                          Review Notes
                        </label>

                        <textarea
                          id={`notes-${item.achievement_id}`}
                          rows={3}
                          maxLength={1000}
                          value={notes[item.achievement_id] || ""}
                          onChange={(e) =>
                            setNotes((current) => ({
                              ...current,
                              [item.achievement_id]: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-[var(--mhc-stone)] p-3 text-sm"
                          placeholder="Enter review notes..."
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={`rule-${item.achievement_id}`}
                          className="mb-2 block text-sm font-semibold"
                        >
                          Point Rule (Required for approval)
                        </label>

                        <select
                          id={`rule-${item.achievement_id}`}
                          value={selectedRules[item.achievement_id] || ""}
                          onChange={(e) =>
                            setSelectedRules((current) => ({
                              ...current,
                              [item.achievement_id]: Number(e.target.value),
                            }))
                          }
                          className="w-full rounded-xl border border-[var(--mhc-stone)] p-3 text-sm"
                        >
                          <option value="">Select point rule</option>

                          {pointRules.map((rule) => (
                            <option key={rule.rule_id} value={rule.rule_id}>
                              {rule.rule_name} - {rule.points_value} points
                            </option>
                          ))}
                        </select>

                        {pointRules.length === 0 && (
                          <p className="mt-2 text-sm text-amber-800">
                            No active point rules are available.
                          </p>
                        )}
                      </div>

                      <div className="rounded-xl bg-[var(--mhc-mist)] p-4">
                        <p className="text-sm">Points to be awarded</p>

                        <p className="mt-1 text-2xl font-bold text-[var(--mhc-trail)]">
                          +
                          {pointRules.find(
                            (rule) =>
                              rule.rule_id === selectedRules[item.achievement_id]
                          )?.points_value ?? 0}{" "}
                          Points
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-3">
                        <button
                          type="button"
                          disabled={
                            reviewingId !== null ||
                            !selectedRules[item.achievement_id]
                          }
                          onClick={() =>
                            reviewAchievement(item.achievement_id, "APPROVED")
                          }
                          className="rounded-full bg-[var(--mhc-trail)] px-6 py-3 text-sm font-bold text-white disabled:opacity-50"
                        >
                          {reviewingId === item.achievement_id
                            ? "Processing..."
                            : "Approve"}
                        </button>

                        <button
                          type="button"
                          disabled={reviewingId !== null}
                          onClick={() =>
                            reviewAchievement(item.achievement_id, "REJECTED")
                          }
                          className="rounded-full bg-red-100 px-6 py-3 text-sm font-bold text-red-800 disabled:opacity-50"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-5 rounded-xl bg-[var(--mhc-mist)] p-4">
                      <p className="text-sm font-semibold">Review Notes</p>

                      <p className="mt-1 text-sm">
                        {item.review_notes || "No review notes provided."}
                      </p>

                      <p className="mt-3 font-bold text-[var(--mhc-trail)]">
                        Points awarded: {item.points_awarded}
                      </p>
                    </div>
                  )}
                </article>
              ))}

              {filteredAchievements.length === 0 && !error && (
                <div className="rounded-2xl bg-white p-10 text-center">
                  No achievements found.
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
}

