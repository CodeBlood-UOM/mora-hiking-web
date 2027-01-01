/* ============================================================================
 * MORA HIKING CLUB — ACHIEVEMENT LEADERBOARD PAGE (/leaderboard)
 * ----------------------------------------------------------------------------
 * Target path in mora-hiking-web: src/app/leaderboard/page.tsx
 * Folder: 06-achievements-leaderboard-admin-tharini
 * ============================================================================ */

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Award,
  Medal,
  Plus,
  RefreshCw,
  Search,
  Trophy,
} from "lucide-react";
import { api } from "@/lib/api";
import AchievementHero from "@/components/achievements/AchievementHero";
import Badge from "@/components/ui/Badge";
import Button, { buttonClasses } from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";

type LeaderboardMember = {
  user_id: number;
  full_name: string;
  total_points: number;
  rank: number;
};

const RANK_LABELS: Record<number, string> = {
  1: "Summit Champion",
  2: "Trail Explorer",
  3: "Mountain Adventurer",
};

export default function LeaderboardPage() {
  const [search, setSearch] = useState("");
  const [members, setMembers] = useState<LeaderboardMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadLeaderboard() {
      try {
        const data = await api<LeaderboardMember[]>("/leaderboard", {
          cache: "no-store",
        });

        if (active) {
          setMembers(data);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load leaderboard."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadLeaderboard();
    return () => {
      active = false;
    };
  }, [retryCount]);

  const leaderboard = [...members].sort(
    (a, b) => a.rank - b.rank || a.user_id - b.user_id
  );
  const topMembers = leaderboard.filter((member) => member.rank <= 3);
  const filteredMembers = leaderboard.filter((member) =>
    member.full_name.toLowerCase().includes(search.trim().toLowerCase())
  );

  const totalPoints = leaderboard.reduce(
    (sum, member) => sum + member.total_points,
    0
  );

  const statistics = [
    { label: "Ranked Members", value: leaderboard.length },
    { label: "Community Points", value: totalPoints },
    { label: "Highest Score", value: leaderboard[0]?.total_points ?? 0 },
  ];

  function retryLeaderboard() {
    setError("");
    setLoading(true);
    setRetryCount((current) => current + 1);
  }

  return (
    <div className="min-h-screen">
      <AchievementHero
        eyebrow="Hall of Fame"
        title="Achievement Leaderboard"
        description="Celebrating the milestones, dedication, and adventurous spirit of our Mora Hiking Club community."
      >
        <Link
          href="/achievements"
          className={buttonClasses({ variant: "primary", size: "md" })}
        >
          <Award className="h-4 w-4" aria-hidden="true" />
          <span>My Achievements</span>
        </Link>

        <Link
          href="/achievements/submit"
          className={buttonClasses({
            variant: "outline",
            size: "md",
            className:
              "!border-white/30 !bg-white/10 !text-white hover:!border-[#7CE869] hover:!bg-white/18",
          })}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Submit Achievement</span>
        </Link>
      </AchievementHero>

      <div className="relative z-10 mx-auto -mt-8 max-w-7xl space-y-12 px-4 pb-16 sm:px-6 lg:px-8">
        {/* Top KPI Strip */}
        <section className="grid gap-4 sm:grid-cols-3">
          {statistics.map((item) => (
            <Card key={item.label} variant="strong">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
                {item.label}
              </p>
              <p className="mt-2.5 text-3xl font-black text-[var(--brand-accent-text)] sm:text-4xl">
                {loading || error ? "\u2014" : item.value.toLocaleString()}
              </p>
            </Card>
          ))}
        </section>

        {loading && (
          <Card variant="strong" className="py-14 text-center">
            <p role="status" className="text-sm text-[var(--text-secondary)]">
              Loading leaderboard rankings...
            </p>
          </Card>
        )}

        {error && (
          <Card variant="strong" className="flex flex-col items-center py-14 text-center">
            <p
              role="alert"
              className="text-sm font-semibold text-red-600 dark:text-red-400"
            >
              {error}
            </p>
            <Button onClick={retryLeaderboard} className="mt-5">
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Try Again
            </Button>
          </Card>
        )}

        {!loading && !error && (
          <>
            {/* Top 3 Podium Cards */}
            <section className="space-y-6">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--brand-earth-text)]">
                  Top Adventurers
                </p>
                <h2 className="mt-1 text-2xl font-black tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  Summit Podium
                </h2>
              </div>

              {topMembers.length === 0 ? (
                <Card variant="glass" className="py-12 text-center">
                  <Trophy
                    className="mx-auto h-10 w-10 text-[#45AC32]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 text-lg font-bold text-[var(--text-primary)]">
                    No ranked members yet
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    Approved achievements will appear here once verified.
                  </p>
                </Card>
              ) : (
                <div className="grid items-stretch gap-5 md:grid-cols-3">
                  {topMembers.map((member) => {
                    const isFirst = member.rank === 1;
                    return (
                      <Card
                        key={member.user_id}
                        variant={isFirst ? "forest" : "glass"}
                        interactive
                        className="flex flex-col items-center p-8 text-center"
                      >
                        <span
                          className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl ${
                            isFirst
                              ? "bg-[#45AC32]/25 text-[#8CE67C]"
                              : "bg-[#06382D]/10 text-[#06382D] dark:bg-[#45AC32]/15 dark:text-[#7CE869]"
                          }`}
                        >
                          {isFirst ? (
                            <Trophy className="h-7 w-7" aria-hidden="true" />
                          ) : (
                            <Medal className="h-7 w-7" aria-hidden="true" />
                          )}
                        </span>

                        <p
                          className={`relative z-10 mt-4 text-xs font-extrabold uppercase tracking-[0.22em] ${
                            isFirst
                              ? "text-[#8CE67C]"
                              : "text-[var(--brand-earth-text)]"
                          }`}
                        >
                          Rank #{member.rank}
                        </p>

                        <p
                          className={`relative z-10 mt-1 text-xs font-semibold ${
                            isFirst
                              ? "text-[#C5DCD2]"
                              : "text-[var(--text-muted)]"
                          }`}
                        >
                          {RANK_LABELS[member.rank] || "Club Achiever"}
                        </p>

                        <h3
                          className={`relative z-10 mt-4 break-words text-xl font-black ${
                            isFirst
                              ? "text-white"
                              : "text-[var(--text-primary)]"
                          }`}
                        >
                          {member.full_name}
                        </h3>

                        <p
                          className={`relative z-10 mt-5 text-4xl font-black tabular-nums ${
                            isFirst
                              ? "text-[#7CE869]"
                              : "text-[var(--brand-accent-text)]"
                          }`}
                        >
                          {member.total_points.toLocaleString()}
                        </p>

                        <p
                          className={`relative z-10 mt-1 text-xs font-semibold ${
                            isFirst
                              ? "text-[#B6CFC4]"
                              : "text-[var(--text-muted)]"
                          }`}
                        >
                          Verified Achievement Points
                        </p>
                      </Card>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Full Rankings Table */}
            <section className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--brand-accent-text)]">
                    Community Rankings
                  </p>
                  <h2 className="mt-1 text-2xl font-black text-[var(--text-primary)]">
                    Overall Standings
                  </h2>
                </div>

                <div className="w-full sm:w-80">
                  <Input
                    id="leaderboard-search"
                    label="Search Members"
                    type="search"
                    icon={<Search className="h-4 w-4" />}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Filter by member name..."
                  />
                </div>
              </div>

              <Card variant="strong" className="overflow-hidden p-0">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[340px] text-left text-sm">
                    <thead className="border-b border-[var(--glass-border)] bg-[var(--bg-subtle)]/75 text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
                      <tr>
                        <th scope="col" className="px-6 py-4">
                          Rank
                        </th>
                        <th scope="col" className="px-6 py-4">
                          Member
                        </th>
                        <th scope="col" className="px-6 py-4 text-right">
                          Total Points
                        </th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-[var(--glass-border)]">
                      {filteredMembers.map((member) => (
                        <tr
                          key={member.user_id}
                          className="transition-colors hover:bg-[var(--bg-subtle)]/50"
                        >
                          <td className="whitespace-nowrap px-6 py-4">
                            <Badge tone={member.rank <= 3 ? "brand" : "neutral"}>
                              #{member.rank}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 font-bold text-[var(--text-primary)]">
                            {member.full_name}
                          </td>
                          <td className="px-6 py-4 text-right font-black tabular-nums text-[var(--brand-accent-text)]">
                            {member.total_points.toLocaleString()}
                          </td>
                        </tr>
                      ))}

                      {filteredMembers.length === 0 && (
                        <tr>
                          <td
                            colSpan={3}
                            className="px-6 py-12 text-center text-[var(--text-muted)]"
                          >
                            {search.trim()
                              ? "No matching members found."
                              : "No ranked members yet."}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </Card>
            </section>

            {/* Ranking Info Footer Card */}
            <Card variant="glass">
              <h3 className="text-base font-black text-[var(--text-primary)]">
                How Are Rankings Calculated?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Rankings reflect points awarded for administrator-approved
                achievements only. Pending and rejected submissions do not count
                toward leaderboard totals. Members with equal points share the
                same rank.
              </p>
            </Card>
          </>
        )}

        <p className="text-center text-sm italic text-[var(--text-muted)]">
          &ldquo;The Trail Never Ends&rdquo;
        </p>
      </div>
    </div>
  );
}
