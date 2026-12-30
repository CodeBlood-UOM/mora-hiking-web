
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import AchievementHero from "@/components/achievements/AchievementHero";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";

type LeaderboardMember = {
  user_id: number;
  full_name: string;
  total_points: number;
  rank: number;
};

const medals: Record<number, string> = {
  1: "\u{1F947}",
  2: "\u{1F948}",
  3: "\u{1F949}",
};

const rankLabels: Record<number, string> = {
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

  // Retrieve live rankings from the backend.
  useEffect(() => {
    let active = true;

    async function loadLeaderboard() {
      try {
        const data = await api<LeaderboardMember[]>(
          "/leaderboard",
          { cache: "no-store" }
        );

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

  const statistics = [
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
  ];

  function retryLeaderboard() {
    setError("");
    setLoading(true);
    setRetryCount((current) => current + 1);
  }

  return (
    <div className="min-h-screen bg-cream text-deep">

      <AchievementHero
        title="Achievement Leaderboard"
        description="Celebrating the milestones, dedication and adventurous spirit of our hiking community."
        variant="dark"
      >
        <Link
          href="/achievements"
          className="inline-flex min-h-11 items-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-forest transition-colors hover:bg-cream"
        >
          My Achievements
        </Link>

        <Link
          href="/achievements/submit"
          className="inline-flex min-h-11 items-center rounded-xl border border-white/50 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
        >
          Submit Achievement
        </Link>
      </AchievementHero>

      <div className="relative mx-auto max-w-7xl px-5 pb-16 md:px-8">

        {/* Leaderboard statistics */}
        <section className="relative -mt-5 mb-12 grid gap-4 sm:grid-cols-3">
          {statistics.map((item) => (
            <Card key={item.label}>
              <p className="text-sm font-medium text-deep/70">
                {item.label}
              </p>

              <p className="mt-3 text-3xl font-bold text-forest sm:text-4xl">
                {loading || error
                  ? "\u2014"
                  : item.value.toLocaleString()}
              </p>
            </Card>
          ))}
        </section>

        {loading && (
          <Card className="py-12 text-center">
            <p role="status" className="text-sm text-deep/70">
              Loading leaderboard...
            </p>
          </Card>
        )}

        {error && (
          <Card className="py-12 text-center">
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>

            <Button
              onClick={retryLeaderboard}
              className="mt-5"
            >
              Try Again
            </Button>
          </Card>
        )}

        {!loading && !error && (
          <>
            {/* Highest-ranked members */}
            <section className="mb-12">

              <p className="text-xs font-semibold uppercase tracking-widest text-earth">
                Hall of Fame
              </p>

              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                Top Adventurers
              </h2>

              <p className="mb-8 mt-2 text-sm text-deep/70">
                Recognising the outstanding achievements
                of our highest-ranked members.
              </p>

              {topMembers.length === 0 ? (
                <Card className="py-12 text-center">
                  <h3 className="font-semibold">
                    No ranked members yet
                  </h3>

                  <p className="mt-2 text-sm text-deep/70">
                    Approved achievements will appear
                    on the leaderboard.
                  </p>
                </Card>
              ) : (
                <div className="grid items-stretch gap-5 md:grid-cols-3">

                  {topMembers.map((member) => (
                    <article
                      key={member.user_id}
                      className={`relative overflow-hidden rounded-2xl border p-8 text-center shadow-sm ${
                        member.rank === 1
                          ? "border-forest bg-forest text-white"
                          : "border-forest/10 bg-white text-deep"
                      }`}
                    >

                      <p
                        aria-hidden="true"
                        className="text-5xl"
                      >
                        {medals[member.rank]}
                      </p>

                      <p
                        className={`mt-5 text-xs font-semibold uppercase tracking-widest ${
                          member.rank === 1
                            ? "text-white/80"
                            : "text-earth"
                        }`}
                      >
                        Rank {member.rank}
                      </p>

                      <p className="mt-2 text-sm font-medium">
                        {rankLabels[member.rank]}
                      </p>

                      <h3 className="mt-4 break-words text-xl font-bold">
                        {member.full_name}
                      </h3>

                      <p
                        className={`mt-5 text-4xl font-bold ${
                          member.rank === 1
                            ? "text-white"
                            : "text-forest"
                        }`}
                      >
                        {member.total_points.toLocaleString()}
                      </p>

                      <p
                        className={`mt-1 text-sm ${
                          member.rank === 1
                            ? "text-white/80"
                            : "text-deep/60"
                        }`}
                      >
                        Achievement Points
                      </p>

                    </article>
                  ))}

                </div>
              )}

            </section>

            {/* Full member rankings */}
            <section>

              <div className="mb-6 flex flex-wrap items-end justify-between gap-5">

                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-earth">
                    Community Rankings
                  </p>

                  <h2 className="mt-2 text-2xl font-bold">
                    Overall Rankings
                  </h2>

                  <p className="mt-2 text-sm text-deep/70">
                    Explore achievement points across
                    our hiking community.
                  </p>
                </div>

                <div className="w-full sm:w-72">
                  <Input
                    id="leaderboard-search"
                    label="Search members"
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by member name..."
                  />
                </div>

              </div>

              <div className="overflow-x-auto rounded-2xl border border-forest/10 bg-white shadow-sm">

                <table className="w-full min-w-[320px] text-left text-sm">

                  <thead className="border-b border-forest/10 bg-forest/5">
                    <tr>
                      <th scope="col" className="p-4">
                        Rank
                      </th>

                      <th scope="col" className="p-4">
                        Member
                      </th>

                      <th
                        scope="col"
                        className="p-4 text-right"
                      >
                        Total Points
                      </th>
                    </tr>
                  </thead>

                  <tbody>

                    {filteredMembers.map((member) => (
                      <tr
                        key={member.user_id}
                        className="border-b border-forest/10 transition-colors last:border-0 hover:bg-forest/5"
                      >

                        <td className="whitespace-nowrap p-4 font-bold text-forest">
                          <span aria-hidden="true">
                            {medals[member.rank] || ""}
                          </span>{" "}
                          #{member.rank}
                        </td>

                        <td className="p-4 font-semibold">
                          {member.full_name}
                        </td>

                        <td className="p-4 text-right font-bold text-forest">
                          {member.total_points.toLocaleString()}
                        </td>

                      </tr>
                    ))}

                    {filteredMembers.length === 0 && (
                      <tr>
                        <td
                          colSpan={3}
                          className="p-10 text-center text-deep/70"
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

            </section>

            {/* Ranking information */}
            <Card className="mt-8">

              <h3 className="font-semibold text-forest">
                How are rankings calculated?
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-deep/70">
                Rankings are based on points awarded for
                approved achievements. Pending and rejected
                achievements do not contribute to leaderboard
                points. Members with equal points share the
                same rank.
              </p>

            </Card>

          </>
        )}

        <footer className="mt-12 text-center text-sm italic text-deep/60">
          The Trail Never Ends
        </footer>

      </div>
    </div>
  );
}
