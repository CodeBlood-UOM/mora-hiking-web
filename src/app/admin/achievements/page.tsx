"use client";

import Link from "next/link";
import { useState } from "react";

type AchievementStatus =
  | "PENDING"
  | "APPROVED"
  | "REJECTED";

type Achievement = {
  achievement_id: number;
  member_name: string;
  title: string;
  achievement_type: string;
  description: string;
  achieved_at: string;
  certificate_url: string;
  achievement_status: AchievementStatus;
  review_notes: string;
};

const sampleAchievements: Achievement[] = [
  {
    achievement_id: 1,
    member_name: "Kamal Perera",
    title: "Knuckles Mountain Hike",
    achievement_type: "Hiking",
    description: "Successfully completed the mountain hiking expedition.",
    achieved_at: "2026-12-12",
    certificate_url: "https://example.com/certificate.pdf",
    achievement_status: "PENDING",
    review_notes: "",
  },
  {
    achievement_id: 2,
    member_name: "Nimal Silva",
    title: "Outdoor Skills Training",
    achievement_type: "Training",
    description: "Completed outdoor survival and safety training.",
    achieved_at: "2026-12-19",
    certificate_url: "https://example.com/certificate.pdf",
    achievement_status: "PENDING",
    review_notes: "",
  },
  {
    achievement_id: 3,
    member_name: "Sample Member",
    title: "Ella Nature Trail",
    achievement_type: "Hiking",
    description: "Successfully participated in the nature trail.",
    achieved_at: "2026-12-20",
    certificate_url: "https://example.com/certificate.pdf",
    achievement_status: "APPROVED",
    review_notes: "Certificate verified.",
  },
];
const samplePointRules = [
  { rule_id: 1, rule_name: "Hiking", points_value: 100 },
  { rule_id: 2, rule_name: "Training", points_value: 50 },
  { rule_id: 3, rule_name: "Volunteering", points_value: 75 },
  { rule_id: 4, rule_name: "Competition", points_value: 150 },
];
const statusStyles: Record<AchievementStatus, string> = {
  PENDING: "bg-amber-100 text-amber-800",
  APPROVED: "bg-emerald-100 text-emerald-800",
  REJECTED: "bg-red-100 text-red-700",
};

export default function AdminAchievementsPage() {
  const [achievements, setAchievements] =
    useState(sampleAchievements);

  const [filter, setFilter] = useState("ALL");

  const [notes, setNotes] =
    useState<Record<number, string>>({});

  const [message, setMessage] = useState("");
  const [selectedRules, setSelectedRules] =
  useState<Record<number, number>>({});
  const reviewAchievement = (
    id: number,
    decision: "APPROVED" | "REJECTED"
  ) => {
    const achievement = achievements.find(
      (item) => item.achievement_id === id
    );

    if (
      !achievement ||
      achievement.achievement_status !== "PENDING"
    ) {
      return;
    }
    const selectedRule = samplePointRules.find(
  (rule) => rule.rule_id === selectedRules[id]
);

if (decision === "APPROVED" && !selectedRule) {
  setMessage("Please select a point rule before approving.");
  return;
}
    setAchievements((current) =>
      current.map((item) =>
        item.achievement_id === id
          ? {
              ...item,
              achievement_status: decision,
              review_notes: notes[id]?.trim() || "",
            }
          : item
      )
    );

    setMessage(
      `Preview: Achievement ${decision.toLowerCase()}. No database changes were made.`
    );
  };

  const statistics = [
    {
      label: "Total Achievements",
      value: achievements.length,
      color: "text-emerald-700",
    },
    {
      label: "Pending",
      value: achievements.filter(
        (item) => item.achievement_status === "PENDING"
      ).length,
      color: "text-amber-600",
    },
    {
      label: "Approved",
      value: achievements.filter(
        (item) => item.achievement_status === "APPROVED"
      ).length,
      color: "text-emerald-700",
    },
    {
      label: "Rejected",
      value: achievements.filter(
        (item) => item.achievement_status === "REJECTED"
      ).length,
      color: "text-red-600",
    },
  ];

  const filteredAchievements = achievements.filter(
    (item) =>
      filter === "ALL" ||
      item.achievement_status === filter
  );

  return (
    <main className="min-h-screen bg-white text-gray-800">
      <div className="mx-auto max-w-7xl px-5 py-8 md:px-8">

        <Link
          href="/admin"
          className="text-sm font-semibold text-emerald-700 hover:underline"
        >
          &larr; Back to Admin Dashboard
        </Link>

        <header className="mb-10 mt-8">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-700">
            Mora Hiking Club
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
            Achievement Approval Panel
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Review member achievements and certificate evidence.
          </p>
        </header>

        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          Development preview only. Administrator authentication
          and database integration are not yet enabled.
        </div>

        <section className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {statistics.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <p className="text-sm text-gray-500">
                {item.label}
              </p>

              <p className={`mt-3 text-3xl font-bold ${item.color}`}>
                {item.value}
              </p>
            </div>
          ))}
        </section>

        <h2 className="mb-5 text-xl font-bold text-gray-900">
          Achievement Submissions
        </h2>

        <nav className="mb-6 flex flex-wrap gap-2">
          {["ALL", "PENDING", "APPROVED", "REJECTED"].map(
            (status) => (
              <button
                key={status}
                type="button"
                aria-pressed={filter === status}
                onClick={() => setFilter(status)}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  filter === status
                    ? "bg-emerald-700 text-white"
                    : "border border-gray-200 bg-white text-gray-600 hover:border-emerald-500"
                }`}
              >
                {status.charAt(0) +
                  status.slice(1).toLowerCase()}
              </button>
            )
          )}
        </nav>

        {message && (
          <div
            role="status"
            className="mb-6 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
          >
            {message}
          </div>
        )}

        <section className="grid gap-5">
          {filteredAchievements.map((item) => (
            <article
              key={item.achievement_id}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    {item.achievement_type}
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-600">
                    Member: {item.member_name}
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Achievement Date: {item.achieved_at}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[item.achievement_status]}`}
                >
                  {item.achievement_status}
                </span>
              </div>

              <p className="mt-4 text-sm text-gray-600">
                {item.description}
              </p>

              <a
                href={item.certificate_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block rounded-lg border border-emerald-600 px-4 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
              >
                View Sample Certificate Link
              </a>

              {item.achievement_status === "PENDING" ? (
                <div className="mt-6 border-t border-gray-100 pt-5">

                  <label
                    htmlFor={`notes-${item.achievement_id}`}
                    className="mb-2 block text-sm font-semibold"
                  >
                    Review Notes
                  </label>

                  <textarea
                    id={`notes-${item.achievement_id}`}
                    rows={3}
                    value={notes[item.achievement_id] || ""}
                    onChange={(e) =>
                      setNotes((current) => ({
                        ...current,
                        [item.achievement_id]: e.target.value,
                      }))
                    }
                    placeholder="Enter review notes..."
                    className="w-full rounded-lg border border-gray-300 bg-white p-3 text-sm text-gray-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                  />
<div className="mt-4">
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
    className="w-full rounded-lg border border-gray-300 bg-white p-3 text-sm text-gray-900 outline-none focus:border-emerald-600"
  >
    <option value="">Select point rule</option>

    {samplePointRules.map((rule) => (
      <option key={rule.rule_id} value={rule.rule_id}>
        {rule.rule_name} - {rule.points_value} points
      </option>
    ))}
  </select>

  <div className="mt-3 rounded-lg bg-emerald-50 p-4">
    <p className="text-sm text-emerald-700">
      Points to be awarded
    </p>

    <p className="mt-1 text-2xl font-bold text-emerald-800">
      +
      {samplePointRules.find(
        (rule) =>
          rule.rule_id === selectedRules[item.achievement_id]
      )?.points_value ?? 0}{" "}
      Points
    </p>
  </div>
</div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        reviewAchievement(
                          item.achievement_id,
                          "APPROVED"
                        )
                      }
                      className="rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
                    >
                      Approve
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        reviewAchievement(
                          item.achievement_id,
                          "REJECTED"
                        )
                      }
                      className="rounded-lg bg-red-100 px-5 py-3 text-sm font-semibold text-red-700 hover:bg-red-200"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-5 rounded-lg bg-gray-50 p-4">
                  <p className="text-sm font-semibold text-gray-700">
                    Review Notes
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    {item.review_notes || "No review notes provided."}
                  </p>

                  <p className="mt-2 text-xs text-gray-400">
                    This achievement has already been reviewed.
                  </p>
                </div>
              )}
            </article>
          ))}

          {filteredAchievements.length === 0 && (
            <div className="rounded-2xl border border-gray-200 p-10 text-center text-gray-500">
              No achievements found.
            </div>
          )}
        </section>

        <footer className="mt-12 border-t border-gray-200 pt-6 text-center text-xs text-gray-500">
          Mora Hiking Club | Admin Development Preview
        </footer>

      </div>
    </main>
  );
}