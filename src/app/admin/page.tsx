
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import AdminAchievementsPanel from "@/components/achievements/AdminAchievementsPanel";
import AchievementHero from "@/components/achievements/AchievementHero";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import "@/styles/theme.css";

type DashboardTab = "overview" | "members" | "achievements";

type AchievementSummary = {
  achievement_id: number;
  achievement_status: "PENDING" | "APPROVED" | "REJECTED";
  points_awarded: number;
};

const tabs: { id: DashboardTab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "members", label: "Members" },
  { id: "achievements", label: "Achievements" },
];

export default function AdminDashboard() {
  const { token, user, isAdmin } = useAuth();

  const [activeTab, setActiveTab] =
    useState<DashboardTab>("overview");

  const [achievements, setAchievements] =
    useState<AchievementSummary[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Retrieve live achievement statistics.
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
    {
      label: "Total Achievements",
      value: achievements.length,
    },
    {
      label: "Pending Reviews",
      value: pendingCount,
    },
    {
      label: "Approved Achievements",
      value: approvedCount,
    },
    {
      label: "Rejected Achievements",
      value: rejectedCount,
    },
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
    <div className="min-h-screen bg-[var(--mhc-mist)] text-deep">

      <AchievementHero
        title="Admin Dashboard"
        description={`Welcome, ${user?.full_name || "Administrator"}. Manage club operations and member achievements.`}
        variant="dark"
      >
        <Button
          onClick={() => changeTab("achievements")}
        >
          Review Achievements
        </Button>

        <Button
          onClick={() => changeTab("members")}
          className="border border-white/30"
          variant="secondary"
        >
          Manage Members
        </Button>
      </AchievementHero>

      <div className="relative mx-auto max-w-7xl px-5 pb-16 md:px-8">

        {/* Dashboard navigation */}
        <nav
          aria-label="Admin navigation"
          className="relative -mt-5 mb-10 flex flex-wrap gap-2 rounded-2xl border border-forest/10 bg-white p-3 shadow-md"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={activeTab === tab.id}
              onClick={() => changeTab(tab.id)}
              className={`min-h-11 rounded-full px-5 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-forest ${
                activeTab === tab.id
                  ? "bg-forest text-white"
                  : "text-deep hover:bg-forest/10"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Dashboard overview */}
        {activeTab === "overview" && (
          <section>
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-earth">
                Club Administration
              </p>

              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                Dashboard Overview
              </h2>

              <p className="mt-2 text-sm text-deep/70">
                Monitor achievement submissions and member progress.
              </p>
            </div>

            {loading && (
              <Card>
                <p role="status" className="text-sm text-deep/70">
                  Loading dashboard statistics...
                </p>
              </Card>
            )}

            {error && (
              <div
                role="alert"
                className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
              >
                {error}
              </div>
            )}

            {!loading && !error && (
              <>
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                  {statistics.map((item) => (
                    <Card key={item.label}>
                      <p className="text-sm font-medium text-deep/70">
                        {item.label}
                      </p>

                      <p className="mt-3 text-3xl font-bold text-forest sm:text-4xl">
                        {item.value}
                      </p>
                    </Card>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl bg-forest p-6 text-white shadow-sm sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-widest text-white/70">
                    Member Progress
                  </p>

                  <p className="mt-3 text-sm text-white/80">
                    Total Points Awarded
                  </p>

                  <p className="mt-2 text-4xl font-bold sm:text-5xl">
                    {totalPoints}
                  </p>

                  <p className="mt-3 text-sm text-white/75">
                    Recognising every milestone achieved by our members.
                  </p>
                </div>
              </>
            )}

            {/* Quick actions */}
            <div className="mb-5 mt-12">
              <h2 className="text-2xl font-bold">
                Quick Actions
              </h2>

              <p className="mt-2 text-sm text-deep/70">
                Manage essential club activities.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              <Card className="flex flex-col">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-earth">
                  Achievements
                </p>

                <h3 className="text-lg font-bold">
                  Review Achievements
                </h3>

                <p className="mb-6 mt-2 flex-1 text-sm leading-relaxed text-deep/70">
                  Verify certificates, approve submissions and award points.
                </p>

                <Button
                  onClick={() => changeTab("achievements")}
                  className="w-full"
                >
                  Review Achievements
                </Button>
              </Card>

              <Card className="flex flex-col">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-earth">
                  Membership
                </p>

                <h3 className="text-lg font-bold">
                  Manage Members
                </h3>

                <p className="mb-6 mt-2 flex-1 text-sm leading-relaxed text-deep/70">
                  View membership administration and account activation.
                </p>

                <Button
                  variant="outline"
                  onClick={() => changeTab("members")}
                  className="w-full"
                >
                  Manage Members
                </Button>
              </Card>

              <Card className="flex flex-col">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-earth">
                  Rankings
                </p>

                <h3 className="text-lg font-bold">
                  Leaderboard
                </h3>

                <p className="mb-6 mt-2 flex-1 text-sm leading-relaxed text-deep/70">
                  View member rankings and achievement points.
                </p>

                <Link
                  href="/leaderboard"
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-forest px-5 py-3 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-white focus-visible:outline-2 focus-visible:outline-forest"
                >
                  View Leaderboard
                </Link>
              </Card>
            </div>
          </section>
        )}

        {/* Member administration */}
        {activeTab === "members" && (
          <Card>
            <p className="text-xs font-semibold uppercase tracking-widest text-earth">
              Membership Administration
            </p>

            <h2 className="mt-2 text-2xl font-bold">
              Member Management
            </h2>

            <p className="mt-3 text-sm text-deep/70">
              Manage member accounts and membership activation.
            </p>

            <div
              role="status"
              className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900"
            >
              Member management is currently unavailable.
              The membership administration API is not connected.
            </div>

            <div className="mt-6 overflow-x-auto rounded-xl border border-forest/10">
              <table className="w-full text-left text-sm">
                <thead className="bg-forest/5">
                  <tr>
                    <th scope="col" className="p-4">Member Name</th>
                    <th scope="col" className="p-4">Email</th>
                    <th scope="col" className="p-4">Status</th>
                    <th scope="col" className="p-4">Action</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td
                      colSpan={4}
                      className="p-8 text-center text-deep/70"
                    >
                      Member records are not available yet.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <Button disabled className="mt-5">
              Activate Member
            </Button>
          </Card>
        )}

        {/* Achievement administration */}
        {activeTab === "achievements" && (
          <AdminAchievementsPanel embedded />
        )}

        <p className="mt-12 text-center text-sm italic text-deep/60">
          The Trail Never Ends
        </p>

      </div>
    </div>
  );
}
