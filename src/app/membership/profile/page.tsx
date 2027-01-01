"use client";

import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Edit3,
  History,
} from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import { useMemberProfile } from "@/hooks/useMemberProfile";

import DigitalMembershipCard from "@/components/membership/DigitalMembershipCard";
import MemberProfileFeedback from "@/components/membership/MemberProfileFeedback";
import MemberProfileSkeleton from "@/components/membership/MemberProfileSkeleton";

import { buttonClasses } from "@/components/ui/Button";
import Card from "@/components/ui/Card";

import { formatMembershipDate } from "@/lib/membership-dates";
import { MEMBERSHIP_STATUS_INFO } from "@/lib/membership-status";

import {
  getMembershipDateLabels,
  getMembershipValidity,
} from "@/lib/membership-validity";

export default function MembershipProfilePage() {
  const { token, loading: authLoading } = useAuth();
  const {
    profile,
    status,
    error,
    retry,
    isPreview,
  } = useMemberProfile(token, authLoading);

  // Wait for auth session check before deciding unauthenticated state.
  if (authLoading && !isPreview) {
    return <MemberProfileSkeleton />;
  }

  if (status === "unauthenticated") {
    return <MemberProfileFeedback variant="unauthenticated" />;
  }

  if (status === "error") {
    return (
      <MemberProfileFeedback
        variant="error"
        message={error}
        onRetry={retry}
      />
    );
  }

  if (!profile) {
    return <MemberProfileSkeleton />;
  }

  const membership = profile.membership;

  const statusInfo = membership
    ? MEMBERSHIP_STATUS_INFO[membership.membership_status]
    : {
        label: "Not registered",
        description: "You do not currently have a membership record.",
        badgeClass:
          "border border-[var(--glass-border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]",
        bannerClass:
          "border-[var(--glass-border)] bg-[var(--glass-bg)] text-[var(--text-secondary)]",
      };

  const validity = getMembershipValidity(membership);
  const isActive = !isPreview && validity === "valid";
  const dateLabels = getMembershipDateLabels(membership);
  const isLifetime = membership?.category.duration_months === null;

  const validityWarning =
    validity === "past-expiry"
      ? "Your recorded expiry date has passed. Contact the club to confirm your membership status."
      : validity === "not-started"
        ? "Your membership validity period has not started yet."
        : validity === "invalid-dates"
          ? "Your membership validity dates require verification by the club."
          : null;

  const member = {
    id: membership
      ? String(membership.membership_id)
      : "Not assigned",
    fullName: profile.full_name,
    email: profile.email,
    phone: profile.phone ?? "Not provided",
    membershipType: membership?.category.category_name ?? "Not selected",
    status: isPreview
      ? "Sample membership"
      : validityWarning
        ? "Validity requires attention"
        : statusInfo.label,
    joinedDate: dateLabels.startDate,
    expiryDate: dateLabels.expiryDate,
  };

  const infoSections = [
    {
      title: "Personal Information",
      description: "Your registered personal and contact details.",
      fields: [
        ["Full Name", profile.full_name],
        ["Email Address", profile.email],
        ["Phone Number", profile.phone],
        [
          "Date of Birth",
          formatMembershipDate(profile.date_of_birth, "Not provided"),
        ],
      ],
    },
    {
      title: "University Information",
      description: "Your registered University of Moratuwa academic details.",
      fields: [
        ["University ID", profile.university_id],
        ["Faculty", profile.faculty],
        ["Department", profile.department],
        ["Batch", profile.batch],
      ],
    },
    {
      title: "Emergency Contact",
      description: "Contact information used for trail safety.",
      fields: [
        ["Contact Name", profile.emergency_contact_name],
        ["Contact Phone", profile.emergency_contact_phone],
      ],
    },
  ];

  return (
    <div className="min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-[var(--text-muted)]"
        >
          <Link
            href="/membership"
            className="transition hover:text-[var(--brand-accent-text)]"
          >
            Membership
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-bold text-[var(--brand-accent-text)]">
            My Profile
          </span>
        </nav>

        {/* Page Heading & Standardized Action Buttons */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--brand-accent-text)]">
              Member Portal
            </p>
            <h1 className="mt-1.5 text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-4xl">
              My Membership
            </h1>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              View your club membership status, personal details, and digital
              member ID card.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {!isPreview && (
              <Link
                href="/membership/activity"
                className={buttonClasses({
                  variant: "outline",
                  size: "md",
                })}
              >
                <History
                  className="h-4 w-4"
                  aria-hidden="true"
                />
                <span>My Activity</span>
              </Link>
            )}

            <Link
              href="/events/applications"
              className={buttonClasses({
                variant: "outline",
                size: "md",
              })}
            >
              <ClipboardList
                className="h-4 w-4"
                aria-hidden="true"
              />
              <span>My Applications</span>
            </Link>

            <Link
              href="/membership/profile/edit"
              className={buttonClasses({
                variant: "primary",
                size: "md",
              })}
            >
              <Edit3
                className="h-4 w-4"
                aria-hidden="true"
              />
              <span>Edit Profile</span>
            </Link>
          </div>
        </div>

        {/* Dev Preview Notice */}
        {isPreview && (
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs font-medium text-amber-900 dark:text-amber-200">
            Development preview — this profile uses local sample data and is not
            connected to the live database.
          </div>
        )}

        {/* Membership Status Banner */}
        <section
          className={`flex items-start gap-4 rounded-2xl border p-5 backdrop-blur-md ${
            isPreview || validityWarning
              ? "border-amber-500/30 bg-amber-500/12 text-amber-900 dark:text-amber-200"
              : statusInfo.bannerClass
          }`}
        >
          <span className="mt-0.5 shrink-0" aria-hidden="true">
            {isActive ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : (
              <AlertCircle className="h-5 w-5" />
            )}
          </span>
          <div>
            <h2 className="text-sm font-extrabold">
              Membership Status: {member.status}
            </h2>

            <p className="mt-1 text-sm leading-relaxed">
              {isPreview
                ? "This sample membership does not grant membership privileges."
                : validityWarning ?? statusInfo.description}
            </p>

            {!isPreview && validityWarning && (
              <p className="mt-2 text-xs font-semibold">
                Recorded status: {statusInfo.label}
              </p>
            )}

            {!membership && !isPreview && (
              <Link
                href="/membership"
                className="mt-3 inline-flex items-center gap-2 text-sm font-bold underline underline-offset-4"
              >
                Explore membership options
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </section>

          {/* Holographic Forest Glass Digital Member ID Card */}

          <DigitalMembershipCard
            fullName={member.fullName}
            membershipId={member.id}
            categoryName={member.membershipType}
            startDate={member.joinedDate}
            expiryDate={member.expiryDate}
            statusLabel={statusInfo.label}
            isActive={isActive}
            isLifetime={isLifetime}
            isPreview={isPreview}
            validityWarning={validityWarning}
          />

        {/* Detailed Member Information & Overview Grid */}
        <section className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-6">
            {infoSections.map((section) => (
              <Card key={section.title} variant="glass" className="p-6 sm:p-7">
                <h2 className="text-base font-black text-[var(--text-primary)]">
                  {section.title}
                </h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {section.description}
                </p>

                <dl className="mt-5 grid gap-5 sm:grid-cols-2">
                  {section.fields.map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)]/60 p-3.5"
                    >
                      <dt className="text-xs font-semibold text-[var(--text-muted)]">
                        {label}
                      </dt>
                      <dd className="mt-1 break-words text-sm font-bold text-[var(--text-primary)]">
                        {value || "Not provided"}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Card>
            ))}
          </div>

          {/* Membership Summary Sidebar */}
          <Card variant="strong" className="p-6 sm:p-7">
            <h2 className="text-base font-black text-[var(--text-primary)]">
              Membership Overview
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Your current club membership record.
            </p>

            <dl className="mt-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-sm text-[var(--text-muted)]">Status</dt>
                <dd
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    isPreview || validityWarning
                      ? "border border-amber-500/30 bg-amber-500/15 text-amber-900 dark:text-amber-300"
                      : statusInfo.badgeClass
                  }`}
                >
                  {member.status}
                </dd>
              </div>

              {[
                ["Record ID", member.id],
                ["Category", member.membershipType],
                ["Start Date", member.joinedDate],
                ["Expiry Date", member.expiryDate],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-4 border-t border-[var(--glass-border)] pt-4"
                >
                  <dt className="shrink-0 text-sm text-[var(--text-muted)]">
                    {label}
                  </dt>
                  <dd className="text-right text-sm font-bold text-[var(--text-primary)]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 border-t border-[var(--glass-border)] pt-5 text-xs leading-relaxed text-[var(--text-muted)]">
              Membership category, approval status, and validity dates are
              managed by the Mora Hiking Club committee.
            </p>
              <div className="mt-6 border-t border-[var(--glass-border)] pt-5">
                <CalendarDays
                  className="h-6 w-6 text-[var(--brand-accent-text)]"
                  aria-hidden="true"
                />

                <h3 className="mt-3 text-base font-black text-[var(--text-primary)]">
                  Your next adventure awaits.
                </h3>

                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Explore upcoming club activities and discover your next hiking experience.
                </p>

                <Link
                  href="/events"
                  className={`${buttonClasses({
                    variant: "outline",
                    size: "sm",
                  })} mt-4`}
                >
                  Explore Events
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Card>
            </section>

            <div>
              <Link
                href="/membership"
            className={buttonClasses({ variant: "ghost", size: "sm" })}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Membership Plans</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
