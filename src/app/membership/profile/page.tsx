"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getMemberProfile } from "@/lib/membership-data";
import type { User } from "@/types";

export default function MembershipProfilePage() {
  const [profile, setProfile] = useState<User | null>(null);

  useEffect(() => {
    const savedProfile = getMemberProfile();

    // Load browser-stored profile after hydration.
    // This is intentional to avoid server/client hydration mismatches.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProfile(savedProfile);
  }, []);

  if (!profile) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F8F6] text-[#24382E]">
        <p>Loading your profile...</p>
      </main>
    );
  }

  const member = {
    id: "MHC-2026-001",
    fullName: profile.full_name,
    email: profile.email,
    phone: profile.phone ?? "Not provided",
    membershipType:
      profile.membership_type === "annual" ? "Annual" : "Lifetime",
    status: profile.status === "pending" ? "Pending" : "Active",
    joinedDate: new Date(profile.created_at).toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    }),
  };

  const isPending = profile.status === "pending";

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

        {/* Pending approval banner */}
        {isPending && (
          <section className="mb-7 flex gap-4 rounded-xl border border-[#F0DDAF] bg-[#FFF9E9] p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F8EBC9] text-lg text-[#936A16]">
              !
            </div>

            <div>
              <h2 className="text-sm font-bold text-[#795A19]">
                Your membership is awaiting approval
              </h2>

              <p className="mt-1 text-sm leading-6 text-[#8B774C]">
                Your application has been received. The club committee
                will review your details. Your membership will become
                active once it has been approved.
              </p>
            </div>
          </section>
        )}

        {/* Digital membership card */}
        <section className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold">
                Digital Member ID
              </h2>
              <p className="mt-1 text-sm text-[#849087]">
                Your membership identification card.
              </p>
            </div>

            <span className="rounded-full bg-[#E8F2EA] px-3 py-1.5 text-xs font-semibold text-[#267148]">
              {member.membershipType} Member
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

                <span className="rounded-full border border-amber-200/30 bg-amber-200/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-100">
                  {member.status}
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

                <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3">
                <div>
                    <p className="text-[10px] tracking-widest text-white/60">
                    MEMBER ID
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

                <div className="col-span-2 sm:col-span-1">
                    <p className="text-[10px] tracking-widest text-white/60">
                    MEMBER SINCE
                    </p>
                    <p className="mt-2 text-sm font-semibold">
                    {member.joinedDate}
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
                  MORA HIKING CLUB · MEMBER IDENTIFICATION
                </p>
                <span className="text-xl text-white/70">∞</span>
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
        <section className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">

          {/* Personal information */}
          <div className="rounded-xl border border-[#E1E8E1] bg-white p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold">
                  Personal Information
                </h2>
                <p className="mt-1 text-sm text-[#849087]">
                  Your registered contact details.
                </p>
              </div>

              <span className="rounded-lg bg-[#F1F5F1] px-3 py-2 text-xs font-semibold text-[#607568]">
                Profile
              </span>
            </div>

            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium text-[#929D94]">
                  Full Name
                </p>
                <p className="mt-2 text-sm font-semibold text-[#31533F]">
                  {member.fullName}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-[#929D94]">
                  Email Address
                </p>
                <p className="mt-2 break-all text-sm font-semibold text-[#31533F]">
                  {member.email}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-[#929D94]">
                  Phone Number
                </p>
                <p className="mt-2 text-sm font-semibold text-[#31533F]">
                  {member.phone}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-[#929D94]">
                  Membership Category
                </p>
                <p className="mt-2 text-sm font-semibold text-[#31533F]">
                  {member.membershipType}
                </p>
              </div>
            </div>
          </div>

          {/* Membership overview */}
          <div className="rounded-xl border border-[#E1E8E1] bg-white p-6 sm:p-7">
            <h2 className="text-base font-bold">
              Membership Overview
            </h2>

            <p className="mt-1 text-sm text-[#849087]">
              Your current membership record.
            </p>

            <div className="mt-6 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-[#849087]">
                  Membership status
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    isPending
                      ? "bg-[#FFF3D5] text-[#936A16]"
                      : "bg-[#E5F3E9] text-[#267148]"
                  }`}
                >
                  {member.status}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-[#849087]">
                  Category
                </span>
                <span className="text-sm font-semibold text-[#31533F]">
                  {member.membershipType}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-[#849087]">
                  Member since
                </span>
                <span className="text-sm font-semibold text-[#31533F]">
                  {member.joinedDate}
                </span>
              </div>
            </div>

            <div className="mt-7 border-t border-[#EDF0EC] pt-5">
              <p className="text-xs leading-6 text-[#849087]">
                Membership information is displayed here for your
                reference. Contact the club committee if you need
                assistance with your membership.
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
