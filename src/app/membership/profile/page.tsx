"use client";

import Link from "next/link";

import { useMemberProfile } from "@/hooks/useMemberProfile";

import MemberProfileSkeleton from "@/components/membership/MemberProfileSkeleton";
import MemberProfileFeedback from "@/components/membership/MemberProfileFeedback";

import { MEMBERSHIP_STATUS_INFO } from "@/lib/membership-status";
import { formatMembershipDate } from "@/lib/membership-dates";

import {
  getMembershipValidity,
  getMembershipDateLabels,
} from "@/lib/membership-validity";

export default function MembershipProfilePage() {
  // Replace with the shared authentication token
  // when authentication integration is ready.
  const token: string | null = null;

  const {
    profile,
    status,
    error,
    retry,
    isPreview,
  } = useMemberProfile(token);

  if (status === "unauthenticated") {
    return (
      <MemberProfileFeedback variant="unauthenticated" />
    );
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
        badgeClass: "bg-gray-100 text-gray-600",
        bannerClass: "border-gray-200 bg-gray-50 text-gray-700",
      };

const validity = getMembershipValidity(membership);

const isActive =
  !isPreview && validity === "valid";

const dateLabels = getMembershipDateLabels(membership);

const isLifetime =
  membership?.category.duration_months === null;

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

    membershipType:
      membership?.category.category_name ?? "Not selected",

    status: statusInfo.label,

    joinedDate: dateLabels.startDate,
    expiryDate: dateLabels.expiryDate,
  };

  return (

    <main className="min-h-screen bg-[#F7F8F6] px-5 py-10 text-[#24382E] sm:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Breadcrumb */}
        <div className="mb-7 flex items-center gap-2 text-xs text-[#849087]">
          <Link
            href="/membership"
            className="transition hover:text-[#087047]"
          >
            Membership
          </Link>
          <span>/</span>
          <span className="font-medium text-[#28704E]">
            My Profile
          </span>
        </div>

        {/* Page heading and Edit Profile button */}
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#278052]">
              MEMBER PORTAL
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              My Membership
            </h1>

            <p className="mt-2 text-sm leading-6 text-[#77847B]">
              View your membership details and digital member identification.
            </p>
          </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/membership/applications"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#DCE4DD] bg-white px-5 py-3 text-sm font-semibold text-[#24382E] shadow-sm transition hover:border-[#0D6B43] hover:text-[#0D6B43]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M8 6h13" />
                  <path d="M8 12h13" />
                  <path d="M8 18h13" />
                  <path d="M3 6h.01" />
                  <path d="M3 12h.01" />
                  <path d="M3 18h.01" />
                </svg>
                My Applications
              </Link>

              <Link
                href="/membership/profile/edit"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0D6B43] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#095536]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
                </svg>
                Edit Profile
              </Link>
            </div>

        </div>

        {isPreview && (
          <div className="mb-6 rounded-lg border border-[#E9DFC9] bg-[#FAF7F0] px-4 py-3 text-xs leading-5 text-[#887665]">
            Development preview — this profile contains sample
            information and is not connected to the live database.
          </div>
        )}

        {/* Membership status banner */}
        <section
          className={`mb-7 flex gap-4 rounded-xl border p-5 ${
            validityWarning
              ? "border-amber-200 bg-amber-50 text-amber-800"
              : statusInfo.bannerClass
          }`}
        >
          <div
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-current/10 text-lg font-bold"
          >
            {isActive ? "✓" : "!"}
          </div>

          <div>
            <h2 className="text-sm font-bold">
              Membership status: {statusInfo.label}
            </h2>

            <p className="mt-1 text-sm leading-6">
              {validityWarning ?? statusInfo.description}
            </p>
          </div>
        </section>

        {/* Digital membership card */}
        <section className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold">
                {isActive ? "Digital Member ID" : "Membership Card Preview"}
              </h2>
              <p className="mt-1 text-sm text-[#849087]">
                {isActive
                  ? "Your membership identification card."
                  : "This preview is not valid proof of active membership."}
              </p>
            </div>

            <span className="rounded-full bg-[#E8F2EA] px-3 py-1.5 text-xs font-semibold text-[#267148]">
              {member.membershipType}
            </span>
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#064B38] via-[#07583D] to-[#0D704B] p-6 text-white shadow-lg sm:p-8">

            {/* Decorative circles */}
            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-5 -top-10 h-44 w-44 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -bottom-24 right-32 h-52 w-52 rounded-full bg-white/5" />

            <div className="relative">
              {/* Card header */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-xl font-bold">
                    M
                  </div>

                  <div>
                    <p className="text-sm font-bold tracking-wider">
                      MORA HIKING CLUB
                    </p>
                    <p className="mt-1 text-[10px] tracking-widest text-white/65">
                      UNIVERSITY OF MORATUWA
                    </p>
                  </div>
                </div>

              <span
                className={`rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${statusInfo.badgeClass}`}
              >
                {isPreview
                  ? "Sample"
                  : validityWarning
                    ? "Unverified"
                    : member.status}
              </span>
              </div>


            {/* Card member details and QR code */}
            <div className="mt-10 grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-white/60">
                MEMBER NAME
                </p>

                <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
                {member.fullName}
                </h3>

                <div className="mt-8 grid grid-cols-2 gap-6">
                <div>
                    <p className="text-[10px] tracking-widest text-white/60">
                    MEMBERSHIP RECORD ID
                    </p>
                    <p className="mt-2 text-sm font-semibold">
                    {member.id}
                    </p>
                </div>

                <div>
                    <p className="text-[10px] tracking-widest text-white/60">
                    MEMBERSHIP TYPE
                    </p>
                    <p className="mt-2 text-sm font-semibold">
                    {member.membershipType}
                    </p>
                </div>

                <div>
                  <p className="text-[10px] tracking-widest text-white/60">
                    MEMBER SINCE
                  </p>
                  <p className="mt-2 text-sm font-semibold">
                    {member.joinedDate}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] tracking-widest text-white/60">
                    EXPIRY DATE
                  </p>
                  <p className="mt-2 text-sm font-semibold">
                    {member.expiryDate}
                  </p>
                </div>
                </div>
            </div>

            {/* QR code placeholder */}
            <div className="flex flex-col items-center sm:items-end">
                <div className="flex h-28 w-28 items-center justify-center rounded-xl bg-white p-3 shadow-md">
                <div className="flex h-full w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-[#0D704B] text-[#0D704B]">
                    <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="42"
                    height="42"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    >
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <path d="M14 14h2v2h-2zM19 14v2M14 19h2M19 19h2" />
                    </svg>
                    <span className="mt-1 text-[8px] font-bold tracking-wider">
                    QR CODE
                    </span>
                </div>
                </div>

                <p className="mt-2 text-[9px] font-medium tracking-wide text-white/70">
                MEMBERSHIP VERIFICATION
                </p>
                <p className="mt-1 text-[8px] text-white/50">
                Coming soon
                </p>
            </div>
            </div>


              {/* Card footer */}
              <div className="mt-9 flex items-center justify-between border-t border-white/15 pt-5">
                <p className="text-[10px] tracking-widest text-white/65">
                {isPreview
                  ? "DEVELOPMENT PREVIEW · NOT VALID ID"
                  : isActive
                    ? "MORA HIKING CLUB · MEMBER IDENTIFICATION"
                    : "MEMBERSHIP CARD · NOT VALID ID"}
                </p>
                {isLifetime && (
                  <span
                    aria-label="Lifetime membership"
                    className="text-xl text-white/70"
                  >
                    ∞
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Download membership ID */}
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              disabled
              title="PDF download will be available after backend integration"
              className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-[#DCE6DD] bg-white px-5 py-3 text-sm font-semibold text-[#849087] opacity-70"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <path d="m7 10 5 5 5-5" />
                <path d="M12 15V3" />
              </svg>
              Download ID
              <span className="text-[10px] font-medium">(Coming soon)</span>
            </button>
          </div>
        </section>

        {/* Membership information */}
        <section className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-6">
            {[
              {
                title: "Personal Information",
                description: "Your registered personal and contact details.",
                fields: [
                  ["Full Name", profile.full_name],
                  ["Email Address", profile.email],
                  ["Phone Number", profile.phone],
                  [
                    "Date of Birth",
                    formatMembershipDate(
                      profile.date_of_birth,
                      "Not provided",
                    ),
                  ],
                ],
              },
              {
                title: "University Information",
                description: "Your registered university details.",
                fields: [
                  ["University ID", profile.university_id],
                  ["Faculty", profile.faculty],
                  ["Department", profile.department],
                  ["Batch", profile.batch],
                ],
              },
              {
                title: "Emergency Contact",
                description: "Contact information for emergencies.",
                fields: [
                  ["Contact Name", profile.emergency_contact_name],
                  ["Contact Phone", profile.emergency_contact_phone],
                ],
              },
            ].map((section) => (
              <div
                key={section.title}
                className="rounded-xl border border-[#E1E8E1] bg-white p-6 sm:p-7"
              >
                <h2 className="text-base font-bold">
                  {section.title}
                </h2>

                <p className="mt-1 text-sm text-[#849087]">
                  {section.description}
                </p>

                <dl className="mt-6 grid gap-6 sm:grid-cols-2">
                  {section.fields.map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-xs font-medium text-[#849087]">
                        {label}
                      </dt>

                      <dd className="mt-2 break-words text-sm font-semibold text-[#31533F]">
                        {value || "Not provided"}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>

          {/* Membership overview */}
          <div className="rounded-xl border border-[#E1E8E1] bg-white p-6 sm:p-7">
            <h2 className="text-base font-bold">
              Membership Overview
            </h2>

            <p className="mt-1 text-sm text-[#849087]">
              Your current membership record.
            </p>

            <dl className="mt-6 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-sm text-[#849087]">
                  Membership status
                </dt>

                <dd
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${statusInfo.badgeClass}`}
                >
                  {member.status}
                </dd>
              </div>

              {[
                ["Category", member.membershipType],
                ["Start date", member.joinedDate],
                ["Expiry date", member.expiryDate],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-4"
                >
                  <dt className="shrink-0 text-sm text-[#849087]">
                    {label}
                  </dt>

                  <dd className="text-right text-sm font-semibold text-[#31533F]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 border-t border-[#EDF0EC] pt-5">
              <p className="text-xs leading-6 text-[#849087]">
                Membership category, approval status and validity
                dates are managed by the club committee.
              </p>
            </div>
          </div>
        </section>

        {/* Back link */}
        <div className="mt-8">
          <Link
            href="/membership"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#28704E] transition hover:text-[#064B38]"
          >
            <span aria-hidden="true">←</span>
            Back to Membership
          </Link>
        </div>

      </div>
    </main>
  );
}
