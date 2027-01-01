/* ============================================================================
 * MORA HIKING CLUB — ADMIN DASHBOARD PAGE (/admin)
 * ----------------------------------------------------------------------------
 * Target path in mora-hiking-web: src/app/admin/page.tsx
 * Folder: 06-achievements-leaderboard-admin-tharini
 *
 * Features three frosted glass sections:
 * 1. Overview     — Live achievement totals, awarded points banner, quick actions
 * 2. Members      — Live membership list (GET /admin/members) with Approve /
 *                   Reject controls (PATCH /admin/members/{id}/status)
 * 3. Achievements — Embedded AdminAchievementsPanel
 * ============================================================================ */

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Award,
  CalendarPlus,
  LayoutDashboard,
  Trophy,
  Users,
} from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import AchievementHero from "@/components/achievements/AchievementHero";
import AdminAchievementsPanel from "@/components/achievements/AdminAchievementsPanel";
import AdminMembersPanel from "@/components/admin/AdminMembersPanel";
import Button, { buttonClasses } from "@/components/ui/Button";
import Card from "@/components/ui/Card";

type DashboardTab = "overview" | "members" | "achievements";

type AchievementSummary = {
  achievement_id: number;
  achievement_status: "PENDING" | "APPROVED" | "REJECTED";
  points_awarded: number;
};



const TABS: { id: DashboardTab; label: string; icon: typeof LayoutDashboard }[] =
  [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "members", label: "Members", icon: Users },
    { id: "achievements", label: "Achievements", icon: Award },
  ];



export default function AdminDashboard() {
  const { token, user, isAdmin } = useAuth();

  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");

  // Overview state
  const [achievements, setAchievements] = useState<AchievementSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load overview achievement metrics.
  useEffect(() => {
    if (!token || !isAdmin || activeTab !== "overview") return;

    const authToken = token;
    let cancelled = false;

    async function loadStatistics() {
      try {
        const data = await api<AchievementSummary[]>(
          "/admin/achievements",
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
              : "Failed to load dashboard statistics."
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
  }, [token, isAdmin, activeTab]);

  const pendingCount = achievements.filter(
    (item) => item.achievement_status === "PENDING"
  ).length;
  const approvedCount = achievements.filter(
    (item) => item.achievement_status === "APPROVED"
  ).length;
  const rejectedCount = achievements.filter(
    (item) => item.achievement_status === "REJECTED"
  ).length;
  const totalPoints = achievements
    .filter((item) => item.achievement_status === "APPROVED")
    .reduce((total, item) => total + item.points_awarded, 0);

  const statistics = [
    { label: "Total Achievements", value: achievements.length },
    { label: "Pending Reviews", value: pendingCount },
    { label: "Approved", value: approvedCount },
    { label: "Rejected", value: rejectedCount },
  ];

  function changeTab(tab: DashboardTab) {
    if (tab === activeTab) return;
    if (tab === "overview") {
      setLoading(true);
      setError("");
    }

    setActiveTab(tab);
  }

  return (
    <div className="min-h-screen">
      <AchievementHero
        eyebrow="Executive Committee Portal"
        title="Admin Dashboard"
        description={`Welcome back, ${user?.full_name || "Administrator"}. Oversee club memberships, events, and achievement reviews.`}
      >
        <Button onClick={() => changeTab("achievements")}>
          <Award className="h-4 w-4" aria-hidden="true" />
          <span>Review Achievements</span>
        </Button>

        <Link
          href="/events/new"
          className={buttonClasses({
            variant: "outline",
            size: "md",
            className:
              "!border-white/30 !bg-white/10 !text-white hover:!border-[#7CE869] hover:!bg-white/18",
          })}
        >
          <CalendarPlus className="h-4 w-4" aria-hidden="true" />
          <span>Schedule Event</span>
        </Link>
      </AchievementHero>

      <div className="relative z-10 mx-auto -mt-8 max-w-7xl space-y-8 px-4 pb-16 sm:px-6 lg:px-8">
        {/* Frosted Glass Dashboard Tabs */}
        <Card
          variant="strong"
          className="flex flex-wrap gap-2 p-2.5"
        >
          <nav
            aria-label="Admin dashboard tabs"
            className="flex flex-wrap gap-2"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => changeTab(tab.id)}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-xl px-4 text-sm font-bold transition cursor-pointer ${
                    active
                      ? "bg-[#06382D] text-white shadow-sm dark:bg-[#2E641B]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </Card>

        {/* TAB 1: OVERVIEW */}
        {activeTab === "overview" && (
          <section className="space-y-8">
            {loading && (
              <Card variant="glass" className="py-10 text-center">
                <p role="status" className="text-sm text-[var(--text-secondary)]">
                  Loading dashboard overview...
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

            {!loading && !error && (
              <>
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                  {statistics.map((item) => (
                    <Card key={item.label} variant="glass">
                      <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                        {item.label}
                      </p>
                      <p className="mt-2.5 text-3xl font-black text-[var(--brand-accent-text)] sm:text-4xl">
                        {item.value.toLocaleString()}
                      </p>
                    </Card>
                  ))}
                </div>

                <Card variant="forest" className="p-7 sm:p-9">
                  <div className="relative z-10">
                    <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#8CE67C]">
                      Club Milestone Progress
                    </p>
                    <p className="mt-2 text-sm text-[#CBE0D6]">
                      Total Verified Points Awarded
                    </p>
                    <p className="mt-2 text-4xl font-black text-white sm:text-5xl">
                      {totalPoints.toLocaleString()}
                    </p>
                    <p className="mt-2 text-sm text-[#B7D0C5]">
                      Recognising every summit, training session, and
                      conservation milestone across Mora Hiking Club.
                    </p>
                  </div>
                </Card>
              </>
            )}

            {/* Quick Actions */}
            <div className="space-y-4">
              <h2 className="text-2xl font-black text-[var(--text-primary)]">
                Quick Actions
              </h2>

              <div className="grid gap-5 md:grid-cols-3">
                <Card variant="glass" interactive className="flex flex-col">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--brand-earth-text)]">
                    Achievements
                  </p>
                  <h3 className="mt-2 text-lg font-black text-[var(--text-primary)]">
                    Review Submissions
                  </h3>
                  <p className="mt-2 mb-6 flex-1 text-sm text-[var(--text-secondary)]">
                    Verify member certificates, approve achievements, and award
                    leaderboard points.
                  </p>
                  <Button
                    onClick={() => changeTab("achievements")}
                    className="w-full"
                  >
                    Open Review Panel
                  </Button>
                </Card>

                <Card variant="glass" interactive className="flex flex-col">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--brand-earth-text)]">
                    Membership
                  </p>
                  <h3 className="mt-2 text-lg font-black text-[var(--text-primary)]">
                    Manage Members
                  </h3>
                  <p className="mt-2 mb-6 flex-1 text-sm text-[var(--text-secondary)]">
                    Review pending member applications and activate approved
                    club memberships.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => changeTab("members")}
                    className="w-full"
                  >
                    Manage Members
                  </Button>
                </Card>

                <Card variant="glass" interactive className="flex flex-col">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--brand-earth-text)]">
                    Rankings
                  </p>
                  <h3 className="mt-2 text-lg font-black text-[var(--text-primary)]">
                    Public Leaderboard
                  </h3>
                  <p className="mt-2 mb-6 flex-1 text-sm text-[var(--text-secondary)]">
                    Inspect live club standings and top-ranked student hikers.
                  </p>
                  <Link
                    href="/leaderboard"
                    className={`w-full ${buttonClasses({ variant: "outline" })}`}
                  >
                    <Trophy className="h-4 w-4" aria-hidden="true" />
                    <span>View Leaderboard</span>
                  </Link>
                </Card>
              </div>
            </div>
          </section>
        )}

        {/* TAB 2: LIVE MEMBER MANAGEMENT */} {activeTab === "members" && <AdminMembersPanel />}

        {/* TAB 3: ACHIEVEMENTS APPROVAL */}
        {activeTab === "achievements" && <AdminAchievementsPanel embedded />}

        <p className="text-center text-sm italic text-[var(--text-muted)]">
          &ldquo;The Trail Never Ends&rdquo;
        </p>
      </div>
    </div>
  );
}
