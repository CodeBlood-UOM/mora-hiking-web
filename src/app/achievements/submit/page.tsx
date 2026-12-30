
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import AchievementHero from "@/components/achievements/AchievementHero";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";

const initialForm = {
  title: "",
  achievement_type: "",
  description: "",
  achieved_at: "",
  certificate_url: "",
};

const inputStyle =
  "min-h-11 w-full rounded-xl border border-forest/30 bg-white px-4 py-3 text-base text-deep outline-none transition-colors focus:border-forest focus:ring-2 focus:ring-forest/20 disabled:opacity-50";

const achievementTypes = [
  { value: "HIKING", label: "Hiking" },
  { value: "TRAINING", label: "Training" },
  { value: "VOLUNTEERING", label: "Volunteering" },
  { value: "COMPETITION", label: "Competition" },
  { value: "OTHER", label: "Other" },
];

export default function SubmitAchievementPage() {
  return (
    <ProtectedRoute>
      <SubmitAchievementForm />
    </ProtectedRoute>
  );
}

function SubmitAchievementForm() {
  const { token, loading } = useAuth();

  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function updateField(
    field: keyof typeof initialForm,
    value: string
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setError("");
    setSuccess(false);
  }

  // Validate and submit achievement details to the API.
  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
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

      if (
        url.protocol !== "https:" &&
        url.protocol !== "http:"
      ) {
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
  }

  return (
    <div className="min-h-screen bg-cream text-deep">

      <AchievementHero
        title="Submit Achievement"
        description="Every milestone matters. Share your accomplishments and celebrate your journey with Mora Hiking Club."
        variant="light"
      >
        <Link
          href="/achievements"
          className="inline-flex min-h-11 items-center rounded-xl border border-forest bg-white px-5 py-3 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-white"
        >
          &larr; Back to My Achievements
        </Link>
      </AchievementHero>

      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8">

        <div className="grid items-start gap-8 lg:grid-cols-[2fr_1fr]">

          {/* Achievement submission form */}
          <Card className="space-y-6">

            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-earth">
                Your Milestone
              </p>

              <h2 className="mt-2 text-2xl font-bold">
                Achievement Details
              </h2>

              <p className="mt-2 text-sm text-deep/70">
                Complete the information below to submit
                your achievement for review.
              </p>

              <p className="mt-3 text-xs text-deep/60">
                Fields marked with * are required.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <Input
                id="title"
                label="Achievement Title *"
                type="text"
                required
                maxLength={200}
                value={form.title}
                onChange={(e) =>
                  updateField("title", e.target.value)
                }
                placeholder="e.g. Completed Knuckles Mountain Hike"
                disabled={submitting}
              />

              <div className="grid gap-5 sm:grid-cols-2">

                <div className="space-y-2">
                  <label
                    htmlFor="achievement_type"
                    className="block text-sm font-medium"
                  >
                    Achievement Type *
                  </label>

                  <select
                    id="achievement_type"
                    required
                    value={form.achievement_type}
                    onChange={(e) =>
                      updateField(
                        "achievement_type",
                        e.target.value
                      )
                    }
                    disabled={submitting}
                    className={inputStyle}
                  >
                    <option value="">
                      Select achievement type
                    </option>

                    {achievementTypes.map((type) => (
                      <option
                        key={type.value}
                        value={type.value}
                      >
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                <Input
                  id="achieved_at"
                  label="Achievement Date"
                  type="date"
                  value={form.achieved_at}
                  onChange={(e) =>
                    updateField(
                      "achieved_at",
                      e.target.value
                    )
                  }
                  disabled={submitting}
                />

              </div>

              <div className="space-y-2">
                <label
                  htmlFor="description"
                  className="block text-sm font-medium"
                >
                  Description
                </label>

                <textarea
                  id="description"
                  rows={5}
                  value={form.description}
                  onChange={(e) =>
                    updateField(
                      "description",
                      e.target.value
                    )
                  }
                  placeholder="Tell us about your achievement..."
                  disabled={submitting}
                  className={`${inputStyle} resize-y`}
                />
              </div>

              <div className="space-y-2">
                <Input
                  id="certificate_url"
                  label="Certificate URL *"
                  type="url"
                  required
                  maxLength={500}
                  value={form.certificate_url}
                  onChange={(e) =>
                    updateField(
                      "certificate_url",
                      e.target.value
                    )
                  }
                  placeholder="https://example.com/certificate.pdf"
                  disabled={submitting}
                  aria-describedby="certificate-help"
                />

                <p
                  id="certificate-help"
                  className="text-xs text-deep/60"
                >
                  Provide a valid certificate link
                  accessible to the reviewer.
                </p>
              </div>

              <div className="rounded-xl border border-forest/20 bg-forest/5 p-4">
                <p className="text-sm font-semibold text-forest">
                  Administrator Review
                </p>

                <p className="mt-1 text-sm text-deep/70">
                  Your achievement will be reviewed before
                  approval and points are awarded.
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                >
                  {error}
                </div>
              )}

              {success && (
                <div
                  role="status"
                  className="rounded-xl border border-forest/30 bg-forest/10 p-4 text-sm text-forest"
                >
                  <p className="font-semibold">
                    Achievement submitted successfully!
                  </p>

                  <p className="mt-1">
                    Your submission is pending administrator
                    approval.
                  </p>

                  <Link
                    href="/achievements"
                    className="mt-3 inline-block font-semibold underline"
                  >
                    View My Achievements
                  </Link>
                </div>
              )}

              <div className="flex flex-wrap gap-3">

                <Button
                  type="submit"
                  loading={submitting}
                  disabled={loading}
                >
                  Submit Achievement
                </Button>

                <Link
                  href="/achievements"
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-forest px-5 py-3 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-white"
                >
                  Cancel
                </Link>

              </div>

            </form>
          </Card>

          {/* Submission guidance */}
          <aside className="space-y-5">

            <Card>
              <p className="text-xs font-semibold uppercase tracking-widest text-earth">
                Your Journey
              </p>

              <h2 className="mt-2 text-xl font-bold">
                How It Works
              </h2>

              <div className="mt-6 space-y-6">

                <div className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-bold text-white">
                    1
                  </span>

                  <div>
                    <h3 className="font-semibold">
                      Submit Achievement
                    </h3>

                    <p className="mt-1 text-sm leading-relaxed text-deep/70">
                      Enter your achievement details and
                      provide certificate evidence.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-bold text-white">
                    2
                  </span>

                  <div>
                    <h3 className="font-semibold">
                      Administrator Review
                    </h3>

                    <p className="mt-1 text-sm leading-relaxed text-deep/70">
                      A club administrator verifies your
                      submission and certificate.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-bold text-white">
                    3
                  </span>

                  <div>
                    <h3 className="font-semibold">
                      Earn Points
                    </h3>

                    <p className="mt-1 text-sm leading-relaxed text-deep/70">
                      Approved achievements earn points
                      that contribute to your leaderboard ranking.
                    </p>
                  </div>
                </div>

              </div>
            </Card>

            <div className="rounded-2xl bg-forest p-6 text-white">

              <p className="text-xs font-semibold uppercase tracking-widest text-white/70">
                Keep Exploring
              </p>

              <h2 className="mt-3 text-xl font-bold">
                Every Step Counts
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-white/80">
                Celebrate your progress, discover new
                challenges and inspire fellow adventurers.
              </p>

              <Link
                href="/leaderboard"
                className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-forest hover:bg-cream"
              >
                View Leaderboard
              </Link>

            </div>

          </aside>

        </div>

        <footer className="mt-12 text-center text-sm italic text-deep/60">
          The Trail Never Ends
        </footer>

      </div>
    </div>
  );
}
