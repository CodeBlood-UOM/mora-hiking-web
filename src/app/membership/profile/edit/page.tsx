
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getMemberProfile, saveMemberProfile } from "@/lib/membership-data";
import type { User } from "@/types";

export default function EditMembershipProfilePage() {
  const [member, setMember] = useState<User | null>(null);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const profile = getMemberProfile();

    // Load browser-stored profile after hydration.
    // This is intentional to avoid server/client hydration mismatches.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMember(profile);
    setFullName(profile.full_name);
    setPhone(profile.phone ?? "");
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2 || trimmedName.length > 120) {
      setError("Full name must contain between 2 and 120 characters.");
      return;
    }

    if (
      trimmedPhone.length > 0 &&
      !/^\+?[0-9\s-]{7,20}$/.test(trimmedPhone)
    ) {
      setError("Please enter a valid phone number.");
      return;
    }

    if (!member) return;

    const updatedMember: User = {
      ...member,
      full_name: trimmedName,
      phone: trimmedPhone || null,
    };

    saveMemberProfile(updatedMember);
    setMember(updatedMember);
    setMessage("Your profile changes have been saved successfully!");
  }

  if (!member) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F8F6] text-[#24382E]">
        <p>Loading your profile...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F8F6] px-5 py-10 text-[#24382E] sm:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
          <Link href="/membership" className="transition hover:text-[#0D6B43]">
            Membership
          </Link>
          <span>/</span>
          <Link href="/membership/profile" className="transition hover:text-[#0D6B43]">
            My Profile
          </Link>
          <span>/</span>
          <span className="font-medium text-[#0D6B43]">Edit Profile</span>
        </div>

        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#0D6B43]">
            Account Settings
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Edit Your Profile
          </h1>
          <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base">
            Keep your membership information up to date.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="mb-7">
            <h2 className="text-lg font-semibold">Personal Information</h2>
            <p className="mt-1 text-sm text-gray-500">
              Update the details you are allowed to change.
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <label htmlFor="fullName" className="mb-2 block text-sm font-medium">
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(event) => {
                  setFullName(event.target.value);
                  setError("");
                  setMessage("");
                }}
                required
                minLength={2}
                maxLength={120}
                autoComplete="name"
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#0D6B43] focus:ring-2 focus:ring-[#0D6B43]/10"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={member.email}
                readOnly
                className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-sm text-gray-500 outline-none"
              />
              <p className="mt-2 text-xs text-gray-500">
                Email addresses cannot be changed here.
              </p>
            </div>

            <div>
              <label htmlFor="phone" className="mb-2 block text-sm font-medium">
                Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(event) => {
                  setPhone(event.target.value);
                  setError("");
                  setMessage("");
                }}
                maxLength={20}
                autoComplete="tel"
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#0D6B43] focus:ring-2 focus:ring-[#0D6B43]/10"
                placeholder="Enter your phone number (optional)"
              />
              <p className="mt-2 text-xs text-gray-500">
                Phone number is optional.
              </p>
            </div>
          </div>

          <div className="mt-9 border-t border-gray-100 pt-7">
            <h2 className="mb-4 text-lg font-semibold">
              Membership Information
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-[#F7F8F6] p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                  Membership Category
                </p>
                <p className="mt-2 font-semibold capitalize text-[#0D6B43]">
                  {member.membership_type}
                </p>
              </div>
              <div className="rounded-xl bg-[#F7F8F6] p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                  Membership Status
                </p>
                <p className="mt-2 font-semibold capitalize text-amber-600">
                  {member.status}
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs leading-5 text-gray-500">
              Membership category and approval status are managed by the
              club committee and cannot be changed here.
            </p>
          </div>

          {error && (
            <div role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {message && (
            <div role="status" className="mt-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
              {message}
            </div>
          )}

          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Link
              href="/membership/profile"
              className="rounded-xl border border-gray-300 px-6 py-3 text-center text-sm font-semibold transition hover:bg-gray-50"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="rounded-xl bg-[#0D6B43] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#095536]"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
