"use client";

import Link from "next/link";
import { useRef, useState } from "react";

import { useAuth } from "@/hooks/useAuth";
import { useMemberProfile } from "@/hooks/useMemberProfile";

import { ApiError } from "@/lib/api";
import { persistMemberProfile } from "@/lib/member-profile-service";
import { MEMBERSHIP_STATUS_INFO } from "@/lib/membership-status";

import MemberProfileSkeleton from "@/components/membership/MemberProfileSkeleton";
import MemberProfileFeedback from "@/components/membership/MemberProfileFeedback";

import type {
  MemberProfile,
  MemberProfileUpdate,
} from "@/types/membership";

type ProfileForm = {
  [Key in keyof MemberProfileUpdate]: string;
};

const INPUT_CLASS =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#1F4D36] focus:ring-2 focus:ring-[#1F4D36]/10";

const READ_ONLY_CLASS =
  "w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-sm text-gray-500 outline-none";

type ProfileFieldProps = {
  name: keyof ProfileForm;
  label: string;
  value: string;
  onChange: (
    name: keyof ProfileForm,
    value: string,
  ) => void;
  type?: string;
  maxLength?: number;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
};

function ProfileField({
  name,
  label,
  value,
  onChange,
  type = "text",
  maxLength,
  required = false,
  autoComplete,
  placeholder,
}: ProfileFieldProps) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium"
      >
        {label}
        {required && (
          <span className="ml-1 text-red-600">*</span>
        )}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={(event) =>
          onChange(name, event.target.value)
        }
        required={required}
        maxLength={maxLength}
        minLength={required ? 2 : undefined}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className={INPUT_CLASS}
      />
    </div>
  );
}

function ReadOnlyField({
  name,
  label,
  value,
}: {
  name: string;
  label: string;
  value: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium"
      >
        {label}
      </label>

      <input
        id={name}
        value={value || "Not provided"}
        readOnly
        className={READ_ONLY_CLASS}
      />

      <p className="mt-2 text-xs text-gray-500">
        This information cannot be changed here.
      </p>
    </div>
  );
}

function toProfileForm(
  profile: MemberProfile,
): ProfileForm {
  return {
    full_name: profile.full_name,
    phone: profile.phone ?? "",
    faculty: profile.faculty ?? "",
    department: profile.department ?? "",
    batch: profile.batch ?? "",
    date_of_birth: profile.date_of_birth ?? "",
    emergency_contact_name:
      profile.emergency_contact_name ?? "",
    emergency_contact_phone:
      profile.emergency_contact_phone ?? "",
  };
}

function optionalValue(value: string): string | null {
  return value.trim() || null;
}

function isValidPhone(value: string): boolean {
  const trimmed = value.trim();

  if (!trimmed) return true;

  const digits = trimmed
    .replace(/^\+/, "")
    .replace(/[ -]/g, "");

  return (
    trimmed.length <= 30 &&
    /^[0-9]{7,15}$/.test(digits)
  );
}

function getTodayDate(): string {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function EditMembershipProfilePage() {
  const { token, loading: authLoading } = useAuth();

  const {
    profile,
    status,
    error,
    retry,
    isPreview,
  } = useMemberProfile(token, authLoading);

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

  return (
    <EditProfileForm
      key={`${profile.user_id}:${isPreview ? "preview" : token}`}
      initialProfile={profile}
      token={token}
      isPreview={isPreview}
    />
  );
}

type EditProfileFormProps = {
  initialProfile: MemberProfile;
  token: string | null;
  isPreview: boolean;
};

function EditProfileForm({
  initialProfile,
  token,
  isPreview,
}: EditProfileFormProps) {
  const [member, setMember] =
    useState<MemberProfile>(initialProfile);

  const [form, setForm] =
    useState<ProfileForm>(() =>
      toProfileForm(initialProfile)
    );

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const savingRef = useRef(false);

function handleChange(
  name: keyof ProfileForm,
  value: string,
) {
  if (savingRef.current) return;

  setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setMessage("");
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (savingRef.current) return;

    setError("");
    setMessage("");

    const fullName = form.full_name.trim();

    if (fullName.length < 2 || fullName.length > 120) {
      setError(
        "Full name must contain between 2 and 120 characters.",
      );
      return;
    }

    if (!isValidPhone(form.phone)) {
      setError("Please enter a valid phone number.");
      return;
    }

    if (!isValidPhone(form.emergency_contact_phone)) {
      setError(
        "Please enter a valid emergency contact phone number.",
      );
      return;
    }

    if (
      form.date_of_birth &&
      form.date_of_birth >= getTodayDate()
    ) {
      setError("Date of birth must be in the past.");
      return;
    }

    const updates: MemberProfileUpdate = {
      full_name: fullName,
      phone: optionalValue(form.phone),
      faculty: optionalValue(form.faculty),
      department: optionalValue(form.department),
      batch: optionalValue(form.batch),
      date_of_birth: optionalValue(form.date_of_birth),
      emergency_contact_name: optionalValue(
        form.emergency_contact_name,
      ),
      emergency_contact_phone: optionalValue(
        form.emergency_contact_phone,
      ),
    };

    savingRef.current = true;
    setIsSaving(true);

    try {
      const updatedMember = await persistMemberProfile(
        member,
        updates,
        token,
      );

      setMember(updatedMember);
      setForm(toProfileForm(updatedMember));

      setMessage(
        isPreview
          ? "Your sample profile changes have been saved in this browser."
          : "Your profile changes have been saved successfully!",
      );
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.status === 401) {
          setError(
            "Your session has expired. Please sign in again before updating your profile.",
          );
        } else if (error.status === 403) {
          setError(
            "Your account does not have permission to update this profile.",
          );
        } else if (error.status === 404) {
          setError(
            "Your member profile could not be found.",
          );
        } else if (error.status === 422) {
          setError(
            error.message ||
              "Please check the information you entered.",
          );
        } else if (error.status >= 500) {
          setError(
            "The server is temporarily unable to save your profile. Please try again.",
          );
        } else {
          setError(
            "Unable to save your profile. Please try again.",
          );
        }
      } else if (error instanceof TypeError) {
        setError(
          "Unable to connect to the server. Please check your connection and try again.",
        );
      } else {
        setError(
          "Unable to save your profile. Please check your information and try again.",
        );
      }
    } finally {
      savingRef.current = false;
      setIsSaving(false);
    }
  }

  const membership = member.membership;

  const statusInfo = membership
    ? MEMBERSHIP_STATUS_INFO[membership.membership_status]
    : {
        label: "Not registered",
        badgeClass: "bg-gray-100 text-gray-600",
      };

  return (
    <div className="min-h-screen bg-[#F7F8F6] px-5 py-10 text-[#24382E] sm:px-8">
      <div className="mx-auto max-w-3xl">
        {/* Breadcrumb */}
        <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-gray-500">
          <Link
            href="/membership"
            className="transition hover:text-[#1F4D36]"
          >
            Membership
          </Link>

          <span>/</span>

          <Link
            href="/membership/profile"
            className="transition hover:text-[#1F4D36]"
          >
            My Profile
          </Link>

          <span>/</span>

          <span className="font-medium text-[#1F4D36]">
            Edit Profile
          </span>
        </div>

        {/* Page heading */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#1F4D36]">
            Account Settings
          </p>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Edit Your Profile
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-600">
            Keep your personal and membership information
            up to date.
          </p>
        </div>

        {isPreview && (
          <div className="mb-6 rounded-lg border border-[#E9DFC9] bg-[#FAF7F0] px-4 py-3 text-xs leading-5 text-[#887665]">
            Development preview — changes are saved in this browser
            only and are not connected to the live database.
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          aria-busy={isSaving}
          className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <fieldset
            disabled={isSaving}
            className="min-w-0 disabled:opacity-70"
          >
          {/* Personal information */}
          <section>
            <h2 className="text-lg font-semibold">
              Personal Information
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Update your personal and contact details.
            </p>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <ProfileField
                name="full_name"
                label="Full Name"
                value={form.full_name}
                onChange={handleChange}
                maxLength={120}
                required
                autoComplete="name"
              />

              <ReadOnlyField
                name="email"
                label="Email Address"
                value={member.email}
              />

              <ProfileField
                name="phone"
                label="Phone Number"
                value={form.phone}
                onChange={handleChange}
                type="tel"
                maxLength={30}
                autoComplete="tel"
                placeholder="Optional"
              />

              <ProfileField
                name="date_of_birth"
                label="Date of Birth"
                value={form.date_of_birth}
                onChange={handleChange}
                type="date"
                autoComplete="bday"
              />
            </div>
          </section>

          {/* University information */}
          <section className="mt-9 border-t border-gray-100 pt-7">
            <h2 className="text-lg font-semibold">
              University Information
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Keep your academic details up to date.
            </p>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <ReadOnlyField
                name="university_id"
                label="University ID"
                value={member.university_id ?? ""}
              />

              <ProfileField
                name="faculty"
                label="Faculty"
                value={form.faculty}
                onChange={handleChange}
                maxLength={120}
                placeholder="Optional"
              />

              <ProfileField
                name="department"
                label="Department"
                value={form.department}
                onChange={handleChange}
                maxLength={120}
                placeholder="Optional"
              />

              <ProfileField
                name="batch"
                label="Batch"
                value={form.batch}
                onChange={handleChange}
                maxLength={20}
                placeholder="Optional"
              />
            </div>
          </section>

          {/* Emergency contact */}
          <section className="mt-9 border-t border-gray-100 pt-7">
            <h2 className="text-lg font-semibold">
              Emergency Contact
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Provide contact details for emergencies.
            </p>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <ProfileField
                name="emergency_contact_name"
                label="Contact Name"
                value={form.emergency_contact_name}
                onChange={handleChange}
                maxLength={120}
                placeholder="Optional"
              />

              <ProfileField
                name="emergency_contact_phone"
                label="Contact Phone"
                value={form.emergency_contact_phone}
                onChange={handleChange}
                type="tel"
                maxLength={30}
                placeholder="Optional"
              />
            </div>
          </section>

          {/* Read-only membership information */}
          <section className="mt-9 border-t border-gray-100 pt-7">
            <h2 className="mb-4 text-lg font-semibold">
              Membership Information
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-[#F7F8F6] p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                  Membership Category
                </p>

                <p className="mt-2 font-semibold text-[#1F4D36]">
                  {membership?.category.category_name ??
                    "Not selected"}
                </p>
              </div>

              <div className="rounded-xl bg-[#F7F8F6] p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                  Membership Status
                </p>

                <span
                  className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${statusInfo.badgeClass}`}
                >
                  {statusInfo.label}
                </span>
              </div>
            </div>

            <p className="mt-3 text-xs leading-5 text-gray-500">
              Membership category and approval status are
              managed by the club committee and cannot be
              changed here.
            </p>
          </section>

          {/* Feedback messages */}
          {error && (
            <div
              role="alert"
              className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {message && (
            <div
              role="status"
              className="mt-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
            >
              {message}
            </div>
          )}

          {/* Form actions */}
          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            {isSaving ? (
              <span
                aria-disabled="true"
                className="cursor-not-allowed rounded-xl border border-gray-200 px-6 py-3 text-center text-sm font-semibold text-gray-400"
              >
                Cancel
              </span>
            ) : (
              <Link
                href="/membership/profile"
                className="rounded-xl border border-gray-300 px-6 py-3 text-center text-sm font-semibold transition hover:bg-gray-50"
              >
                Cancel
              </Link>
            )}

            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1F4D36] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#12301F] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSaving && (
                <span
                  aria-hidden="true"
                  className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white motion-safe:animate-spin"
                />
              )}

              {isSaving ? "Saving Changes..." : "Save Changes"}
            </button>
          </div>
          </fieldset>
        </form>
      </div>
    </div>
  );
}