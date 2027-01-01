/* ============================================================================
 * MORA HIKING CLUB — SUBMIT ACHIEVEMENT PAGE (/achievements/submit)
 * ----------------------------------------------------------------------------
 * Target path in mora-hiking-web: src/app/achievements/submit/page.tsx
 * Folder: 06-achievements-leaderboard-admin-tharini
 *
 * Uses standardized <Input />, <Select />, <Textarea />, <Button />, and
 * <Card /> components for Light & Dark theme consistency.
 * ============================================================================ */

"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Send,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import AchievementHero from "@/components/achievements/AchievementHero";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import Button, { buttonClasses } from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";

const INITIAL_FORM = {
  title: "",
  achievement_type: "",
  description: "",
  achieved_at: "",
  certificate_url: "",
};

const ACHIEVEMENT_TYPES = [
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
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function updateField(field: keyof typeof INITIAL_FORM, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setError("");
    setSuccess(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting || loading) return;

    setError("");
    setSuccess(false);

    if (!token) {
      setError("Please sign in before submitting an achievement.");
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
      setError("Please enter a valid http:// or https:// certificate URL.");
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
              ? new Date(`${form.achieved_at}T00:00:00`).toISOString()
              : null,
            certificate_url: form.certificate_url.trim(),
          }),
        },
        token
      );

      setSuccess(true);
      setForm(INITIAL_FORM);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to submit achievement."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen">
      <AchievementHero
        eyebrow="Share Your Milestone"
        title="Submit Achievement"
        description="Every milestone matters. Submit your hike or training certificate for verification and earn leaderboard points."
      >
        <Link
          href="/achievements"
          className={buttonClasses({
            variant: "outline",
            size: "md",
            className:
              "!border-white/30 !bg-white/10 !text-white hover:!border-[#7CE869] hover:!bg-white/18",
          })}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to My Achievements</span>
        </Link>
      </AchievementHero>

      <div className="relative z-10 mx-auto -mt-8 max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid items-start gap-7 lg:grid-cols-[2fr_1fr]">
          {/* Standardized Achievement Form Card */}
          <Card variant="strong" className="space-y-6 p-6 sm:p-8">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--brand-accent-text)]">
                Your Milestone
              </p>
              <h2 className="mt-1.5 text-2xl font-black text-[var(--text-primary)]">
                Achievement Details
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Fill in your accomplishment details below. Fields marked with *
                are required.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                id="title"
                label="Achievement Title"
                type="text"
                required
                maxLength={200}
                value={form.title}
                onChange={(e) => updateField("title", e.target.value)}
                placeholder="e.g. Completed Knuckles Mountain Expedition"
                disabled={submitting}
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <Select
                  id="achievement_type"
                  label="Achievement Type"
                  required
                  value={form.achievement_type}
                  onChange={(e) =>
                    updateField("achievement_type", e.target.value)
                  }
                  disabled={submitting}
                >
                  <option value="">Select achievement type</option>
                  {ACHIEVEMENT_TYPES.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </Select>

                <Input
                  id="achieved_at"
                  label="Achievement Date"
                  type="date"
                  value={form.achieved_at}
                  onChange={(e) => updateField("achieved_at", e.target.value)}
                  disabled={submitting}
                />
              </div>

              <Textarea
                id="description"
                label="Description (Optional)"
                rows={5}
                value={form.description}
                onChange={(e) => updateField("description", e.target.value)}
                placeholder="Share route distance, role played, or key memories from this milestone..."
                disabled={submitting}
              />

              <Input
                id="certificate_url"
                label="Certificate URL"
                type="url"
                required
                maxLength={500}
                value={form.certificate_url}
                onChange={(e) => updateField("certificate_url", e.target.value)}
                placeholder="https://example.com/certificate.pdf"
                helperText="Provide a publicly viewable link accessible to club reviewers."
                disabled={submitting}
              />

              <div className="flex items-start gap-3 rounded-xl border border-[#45AC32]/25 bg-[#45AC32]/10 p-4">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#45AC32]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-bold text-[var(--text-primary)]">
                    Administrator Review
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    Club administrators verify your certificate before awarding
                    leaderboard points.
                  </p>
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-500/30 bg-red-500/12 p-4 text-sm font-medium text-red-700 dark:text-red-300"
                >
                  {error}
                </div>
              )}

              {success && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/12 p-4 text-sm text-emerald-900 dark:text-emerald-200"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#45AC32]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold">
                      Achievement submitted successfully!
                    </p>
                    <p className="mt-0.5">
                      Your submission is now pending administrator approval.
                    </p>
                    <Link
                      href="/achievements"
                      className="mt-2 inline-block font-bold text-[var(--brand-accent-text)] underline"
                    >
                      View My Achievements &rarr;
                    </Link>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  type="submit"
                  loading={submitting}
                  loadingText="Submitting..."
                  disabled={loading}
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Submit Achievement</span>
                </Button>

                <Link
                  href="/achievements"
                  className={buttonClasses({ variant: "outline" })}
                >
                  Cancel
                </Link>
              </div>
            </form>
          </Card>

          {/* Guidance Sidebar */}
          <aside className="space-y-5">
            <Card variant="glass" className="p-6">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--brand-earth-text)]">
                How It Works
              </p>
              <h2 className="mt-1.5 text-xl font-black text-[var(--text-primary)]">
                Verification Process
              </h2>

              <ol className="mt-5 space-y-5">
                {[
                  {
                    step: "1",
                    title: "Submit Milestone",
                    desc: "Enter your achievement details and attach a valid certificate URL.",
                  },
                  {
                    step: "2",
                    title: "Committee Review",
                    desc: "An administrator verifies your evidence and selects the matching point rule.",
                  },
                  {
                    step: "3",
                    title: "Climb the Leaderboard",
                    desc: "Approved points immediately boost your standing among fellow hikers.",
                  },
                ].map((item) => (
                  <li key={item.step} className="flex gap-3.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#06382D] text-xs font-black text-white dark:bg-[#2E641B]">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Card>

            <Card variant="forest" className="p-6">
              <div className="relative z-10 space-y-3">
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#8CE67C]">
                  Keep Exploring
                </p>
                <h2 className="text-xl font-black text-white">
                  Every Step Counts
                </h2>
                <p className="text-sm leading-relaxed text-[#D0E2DA]">
                  Celebrate your progress, discover new mountain challenges, and
                  inspire fellow adventurers.
                </p>
                <Link
                  href="/leaderboard"
                  className={`mt-2 ${buttonClasses({
                    variant: "primary",
                    size: "sm",
                  })}`}
                >
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                  <span>View Leaderboard</span>
                </Link>
              </div>
            </Card>
          </aside>
        </div>

        <p className="mt-12 text-center text-sm italic text-[var(--text-muted)]">
          &ldquo;The Trail Never Ends&rdquo;
        </p>
      </div>
    </div>
  );
}
