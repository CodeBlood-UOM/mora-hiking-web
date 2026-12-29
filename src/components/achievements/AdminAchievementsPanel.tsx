/* ============================================================================
 * MORA HIKING CLUB — ADMIN ACHIEVEMENTS APPROVAL PANEL
 * ----------------------------------------------------------------------------
 * Target path in mora-hiking-web: src/components/achievements/AdminAchievementsPanel.tsx
 * Folder: 06-achievements-leaderboard-admin-tharini
 *
 * Uses standardized <Textarea />, <Select />, <Button />, <Badge />, and
 * <Card /> components so admin review controls stay clean in Light & Dark mode.
 * ============================================================================ */

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ExternalLink,
  User as UserIcon,
  XCircle,
} from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import Badge, { type BadgeTone } from "@/components/ui/Badge";
import Button, { buttonClasses } from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";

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

const STATUS_TONE: Record<AchievementStatus, BadgeTone> = {
  PENDING: "warning",
  APPROVED: "success",
  REJECTED: "danger",
};

const FILTERS = ["ALL", "PENDING", "APPROVED", "REJECTED"] as const;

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
  const [selectedRules, setSelectedRules] = useState<Record<number, number>>(
    {}
  );
  const [loading, setLoading] = useState(true);
  const [reviewingId, setReviewingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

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
    if (!achievement || achievement.achievement_status !== "PENDING") return;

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
        current.map((item) => (item.achievement_id === id ? updated : item))
      );
      setMessage(`Achievement successfully ${decision.toLowerCase()}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Review failed.");
    } finally {
      setReviewingId(null);
    }
  }

  const statistics = [
    { label: "Total", value: achievements.length },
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
    (item) => filter === "ALL" || item.achievement_status === filter
  );

  return (
    <div className={embedded ? "space-y-6" : "min-h-screen px-4 py-10 sm:px-6 lg:px-8"}>
      <div className={embedded ? "space-y-6" : "mx-auto max-w-7xl space-y-6"}>
        {!embedded && (
          <Link
            href="/admin"
            className={buttonClasses({ variant: "ghost", size: "sm" })}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Admin Dashboard</span>
          </Link>
        )}

        <Card variant="forest" className="p-6 sm:p-8">
          <div className="relative z-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#8CE67C]">
              Mora Hiking Club Administration
            </p>
            <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
              Achievement Approval Panel
            </h2>
            <p className="mt-1.5 text-sm text-[#C8DED4]">
              Verify member certificates, attach review feedback, and assign
              official point rules.
            </p>
          </div>
        </Card>

        {loading && (
          <Card variant="glass" className="py-10 text-center">
            <p role="status" className="text-sm text-[var(--text-secondary)]">
              Loading achievement submissions...
            </p>
          </Card>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-500/30 bg-red-500/12 p-4 text-sm font-medium text-red-700 dark:text-red-300"
          >
            {error}
          </div>
        )}

        {message && (
          <div
            role="status"
            className="flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/12 p-4 text-sm font-medium text-emerald-900 dark:text-emerald-200"
          >
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-[#45AC32]"
              aria-hidden="true"
            />
            <span>{message}</span>
          </div>
        )}

        {!loading && (
          <>
            <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {statistics.map((item) => (
                <Card key={item.label} variant="glass">
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    {item.label}
                  </p>
                  <p className="mt-2 text-3xl font-black text-[var(--brand-accent-text)]">
                    {item.value}
                  </p>
                </Card>
              ))}
            </section>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="text-xl font-black text-[var(--text-primary)]">
                Submissions
              </h3>

              <nav
                aria-label="Filter achievement submissions"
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
                        : "border border-[var(--glass-border)] bg-[var(--glass-bg)] text-[var(--text-secondary)] hover:border-[var(--glass-border-hover)]"
                    }`}
                  >
                    {status.charAt(0) + status.slice(1).toLowerCase()}
                  </button>
                ))}
              </nav>
            </div>

            {/* Review Cards */}
            <section className="space-y-5">
              {filteredAchievements.map((item) => {
                const selectedRule = pointRules.find(
                  (rule) => rule.rule_id === selectedRules[item.achievement_id]
                );

                return (
                  <Card
                    key={item.achievement_id}
                    variant="strong"
                    className="space-y-5 p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="space-y-2">
                        <Badge tone="brand">{item.achievement_type}</Badge>
                        <h4 className="text-xl font-black text-[var(--text-primary)]">
                          {item.title}
                        </h4>
                        <div className="flex flex-wrap gap-4 text-xs font-semibold text-[var(--text-muted)]">
                          <span className="inline-flex items-center gap-1.5">
                            <UserIcon className="h-3.5 w-3.5 text-[#45AC32]" />
                            {item.member_name || `Member #${item.user_id}`}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-[#45AC32]" />
                            {item.achieved_at
                              ? new Date(item.achieved_at).toLocaleDateString()
                              : "Date not provided"}
                          </span>
                        </div>
                      </div>

                      <Badge tone={STATUS_TONE[item.achievement_status]}>
                        {item.achievement_status}
                      </Badge>
                    </div>

                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.description || "No description provided."}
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
                            <span>Inspect Certificate</span>
                            <ExternalLink
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      )}

                    {item.achievement_status === "PENDING" ? (
                      <div className="space-y-4 border-t border-[var(--glass-border)] pt-5">
                        <div className="grid gap-4 md:grid-cols-2">
                          <Textarea
                            id={`notes-${item.achievement_id}`}
                            label="Review Notes (Optional)"
                            rows={3}
                            maxLength={1000}
                            value={notes[item.achievement_id] || ""}
                            onChange={(e) =>
                              setNotes((current) => ({
                                ...current,
                                [item.achievement_id]: e.target.value,
                              }))
                            }
                            placeholder="Add optional verification remarks..."
                          />

                          <div className="space-y-4">
                            <Select
                              id={`rule-${item.achievement_id}`}
                              label="Point Rule (Required to Approve)"
                              value={selectedRules[item.achievement_id] || ""}
                              onChange={(e) =>
                                setSelectedRules((current) => ({
                                  ...current,
                                  [item.achievement_id]: Number(e.target.value),
                                }))
                              }
                            >
                              <option value="">Select point rule</option>
                              {pointRules.map((rule) => (
                                <option key={rule.rule_id} value={rule.rule_id}>
                                  {rule.rule_name} (+{rule.points_value} pts)
                                </option>
                              ))}
                            </Select>

                            <div className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)] p-4">
                              <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                                Points to Award
                              </p>
                              <p className="mt-1 text-2xl font-black text-[var(--brand-accent-text)]">
                                +{selectedRule?.points_value ?? 0} Points
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-3 pt-1">
                          <Button
                            loading={reviewingId === item.achievement_id}
                            disabled={
                              reviewingId !== null ||
                              !selectedRules[item.achievement_id]
                            }
                            onClick={() =>
                              reviewAchievement(item.achievement_id, "APPROVED")
                            }
                          >
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            <span>Approve</span>
                          </Button>

                          <Button
                            variant="danger"
                            disabled={reviewingId !== null}
                            onClick={() =>
                              reviewAchievement(item.achievement_id, "REJECTED")
                            }
                          >
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                            <span>Reject</span>
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)]/70 p-4">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
                          Review Outcome
                        </p>
                        <p className="mt-1 text-sm text-[var(--text-primary)]">
                          {item.review_notes || "No review notes provided."}
                        </p>
                        <p className="mt-2 text-sm font-black text-[var(--brand-accent-text)]">
                          Points awarded: {item.points_awarded}
                        </p>
                      </div>
                    )}
                  </Card>
                );
              })}

              {filteredAchievements.length === 0 && !error && (
                <Card variant="glass" className="py-12 text-center">
                  <p className="text-sm font-semibold text-[var(--text-secondary)]">
                    No achievement submissions match this filter.
                  </p>
                </Card>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
}
