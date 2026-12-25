"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
const initialForm = {
  title: "",
  achievement_type: "",
  description: "",
  achieved_at: "",
  certificate_url: "",
};

const inputStyle =
  "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100";

export default function SubmitAchievementPage() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const { token, loading } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const updateField = (
    field: keyof typeof initialForm,
    value: string
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setError("");
    setSuccess(false);
  };
  const handleSubmit = async (
  event: FormEvent<HTMLFormElement>
) => {
  event.preventDefault();

  if (submitting || loading) return;

  setError("");
  setSuccess(false);

  if (!token) {
    setError("Please log in before submitting an achievement.");
    return;
  }

  if (
    !form.title.trim() ||
    !form.achievement_type ||
    !form.certificate_url.trim()
  ) {
    setError("Please complete all required fields.");
    return;
  }

  try {
    const url = new URL(form.certificate_url.trim());

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      throw new Error("Invalid URL");
    }
  } catch {
    setError("Please enter a valid certificate URL.");
    return;
  }

  setSubmitting(true);

  try {
    await api(
      "/achievements",
      {
        method: "POST",
        body: JSON.stringify({
          title: form.title.trim(),
          achievement_type: form.achievement_type,
          description: form.description.trim() || null,
          achieved_at: form.achieved_at
            ? new Date(
                `${form.achieved_at}T00:00:00`
              ).toISOString()
            : null,
          certificate_url: form.certificate_url.trim(),
        }),
      },
      token
    );

    setSuccess(true);
    setForm(initialForm);
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Failed to submit achievement."
    );
  } finally {
    setSubmitting(false);
  }
};
  return (
    <main className="min-h-screen bg-white text-gray-800">
      <div className="mx-auto max-w-3xl px-5 py-8 md:px-8">

        <Link
          href="/achievements"
          className="text-sm font-semibold text-emerald-700 hover:underline"
        >
          &larr; Back to My Achievements
        </Link>

        <header className="mb-8 mt-8">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-700">
            Mora Hiking Club
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
            Submit Achievement
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Share your accomplishments with the hiking club.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8"
        >

          <div>
            <label
              htmlFor="title"
              className="mb-2 block text-sm font-semibold"
            >
              Achievement Title *
            </label>

            <input
              id="title"
              type="text"
              required
              maxLength={200}
              value={form.title}
              onChange={(e) =>
                updateField("title", e.target.value)
              }
              placeholder="e.g. Completed Knuckles Mountain Hike"
              className={inputStyle}
            />
          </div>

          <div>
            <label
              htmlFor="achievement_type"
              className="mb-2 block text-sm font-semibold"
            >
              Achievement Type *
            </label>

            <select
              id="achievement_type"
              required
              value={form.achievement_type}
              onChange={(e) =>
                updateField("achievement_type", e.target.value)
              }
              className={inputStyle}
            >
              <option value="">Select achievement type</option>
              <option value="HIKING">Hiking</option>
              <option value="TRAINING">Training</option>
              <option value="VOLUNTEERING">Volunteering</option>
              <option value="COMPETITION">Competition</option>
              <option value="OTHER">Other</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="achieved_at"
              className="mb-2 block text-sm font-semibold"
            >
              Achievement Date
            </label>

            <input
              id="achieved_at"
              type="date"
              value={form.achieved_at}
              onChange={(e) =>
                updateField("achieved_at", e.target.value)
              }
              className={inputStyle}
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="mb-2 block text-sm font-semibold"
            >
              Description
            </label>

            <textarea
              id="description"
              rows={5}
              value={form.description}
              onChange={(e) =>
                updateField("description", e.target.value)
              }
              placeholder="Describe your achievement..."
              className={inputStyle}
            />
          </div>

          <div>
            <label
              htmlFor="certificate_url"
              className="mb-2 block text-sm font-semibold"
            >
              Certificate URL *
            </label>

            <input
              id="certificate_url"
              type="url"
              required
              maxLength={500}
              value={form.certificate_url}
              onChange={(e) =>
                updateField("certificate_url", e.target.value)
              }
              placeholder="https://example.com/certificate.pdf"
              className={inputStyle}
            />

            <p className="mt-2 text-xs text-gray-500">
              Provide a certificate link accessible to the reviewer.
            </p>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <p className="text-sm text-emerald-800">
              Submitted achievements will be reviewed by a club administrator.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {success && (
            <div
              role="status"
              className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
            >
              Achievement submitted successfully. Your submission is pending administrator approval.
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={submitting || loading}
              className="rounded-lg bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
           {submitting ? "Submitting..." : "Submit Achievement"}
           </button>

            <Link
              href="/achievements"
              className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
            >
              Cancel
            </Link>
          </div>

        </form>

        <footer className="mt-10 border-t border-gray-200 pt-6 text-center text-xs text-gray-500">
          Mora Hiking Club | Achievement Submission
        </footer>

      </div>
    </main>
  );
}