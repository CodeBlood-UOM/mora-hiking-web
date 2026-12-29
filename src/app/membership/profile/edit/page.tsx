/* ============================================================================
 * MORA HIKING CLUB — EDIT MEMBER PROFILE PAGE (/membership/profile/edit)
 * ----------------------------------------------------------------------------
 * Target path in mora-hiking-web: src/app/membership/profile/edit/page.tsx
 * Folder: 04-membership-sihari
 *
 * Uses standardized <Input />, <Button />, and <Card variant="strong" /> so
 * form controls match every other page in Light & Dark modes.
 * ============================================================================ */

"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Save } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useMemberProfile } from "@/hooks/useMemberProfile";
import { ApiError } from "@/lib/api";
import { persistMemberProfile } from "@/lib/member-profile-service";
import { MEMBERSHIP_STATUS_INFO } from "@/lib/membership-status";
import MemberProfileFeedback from "@/components/membership/MemberProfileFeedback";
import MemberProfileSkeleton from "@/components/membership/MemberProfileSkeleton";
import Button, { buttonClasses } from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import type {
  MemberProfile,
  MemberProfileUpdate,
} from "@/types/membership";

type ProfileForm = {
  [Key in keyof MemberProfileUpdate]: string;
};

function toProfileForm(profile: MemberProfile): ProfileForm {
  return {
    full_name: profile.full_name,
    phone: profile.phone ?? "",
    faculty: profile.faculty ?? "",
    department: profile.department ?? "",
    batch: profile.batch ?? "",
    date_of_birth: profile.date_of_birth ?? "",
    emergency_contact_name: profile.emergency_contact_name ?? "",
    emergency_contact_phone: profile.emergency_contact_phone ?? "",
  };
}

function optionalValue(value: string): string | null {
  return value.trim() || null;
}

function isValidPhone(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  const digits = trimmed.replace(/^\+/, "").replace(/[ -]/g, "");
  return trimmed.length <= 30 && /^[0-9]{7,15}$/.test(digits);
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

function EditProfileForm({
  initialProfile,
  token,
  isPreview,
}: {
  initialProfile: MemberProfile;
  token: string | null;
  isPreview: boolean;
}) {
  const [member, setMember] = useState<MemberProfile>(initialProfile);
  const [form, setForm] = useState<ProfileForm>(() =>
    toProfileForm(initialProfile)
  );
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const savingRef = useRef(false);

  function handleChange(name: keyof ProfileForm, value: string) {
    if (savingRef.current) return;
    setForm((previous) => ({ ...previous, [name]: value }));
    setError("");
    setMessage("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (savingRef.current) return;

    setError("");
    setMessage("");

    const fullName = form.full_name.trim();

    if (fullName.length < 2 || fullName.length > 120) {
      setError("Full name must contain between 2 and 120 characters.");
      return;
    }

    if (!isValidPhone(form.phone)) {
      setError("Please enter a valid phone number.");
      return;
    }

    if (!isValidPhone(form.emergency_contact_phone)) {
      setError("Please enter a valid emergency contact phone number.");
      return;
    }

    if (form.date_of_birth && form.date_of_birth >= getTodayDate()) {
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
      emergency_contact_name: optionalValue(form.emergency_contact_name),
      emergency_contact_phone: optionalValue(form.emergency_contact_phone),
    };

    savingRef.current = true;
    setIsSaving(true);

    try {
      const updatedMember = await persistMemberProfile(member, updates, token);
      setMember(updatedMember);
      setForm(toProfileForm(updatedMember));
      setMessage(
        isPreview
          ? "Your sample profile changes have been saved in this browser."
          : "Your profile changes have been saved successfully!"
      );
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.status === 401) {
          setError(
            "Your session has expired. Please sign in again before updating your profile."
          );
        } else if (error.status === 403) {
          setError(
            "Your account does not have permission to update this profile."
          );
        } else if (error.status === 404) {
          setError(
            "Your member profile could not be found."
          );
        } else if (error.status === 422) {
          setError(
            error.message ||
              "Please check the information you entered."
          );
        } else if (error.status >= 500) {
          setError(
            "The server is temporarily unable to save your profile. Please try again."
          );
        } else {
          setError(
            "Unable to save your profile. Please try again."
          );
        }
      } else if (error instanceof TypeError) {
        setError(
          "Unable to connect to the server. Please check your connection and try again."
        );
      } else {
        setError(
          "Unable to save your profile. Please check your information and try again."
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
        badgeClass:
          "border border-[var(--glass-border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]",
      };

  return (
    <div className="min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-6">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]"
        >
          <Link
            href="/membership"
            className="transition hover:text-[var(--brand-accent-text)]"
          >
            Membership
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href="/membership/profile"
            className="transition hover:text-[var(--brand-accent-text)]"
          >
            My Profile
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-bold text-[var(--brand-accent-text)]">
            Edit Profile
          </span>
        </nav>

        {/* Page Heading */}
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--brand-accent-text)]">
            Account Settings
          </p>
          <h1 className="mt-1.5 text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Edit Your Profile
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Keep your personal, academic, and trail emergency contact details up
            to date.
          </p>
        </div>

        {isPreview && (
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs font-medium text-amber-900 dark:text-amber-200">
            Development preview — changes are saved in this browser only.
          </div>
        )}

        {/* Standardized Frosted Glass Form */}
        <Card variant="strong" className="p-6 sm:p-8">
          <form onSubmit={handleSubmit} aria-busy={isSaving}>
            <fieldset disabled={isSaving} className="min-w-0 space-y-8">
              {/* Personal Information */}
              <section className="space-y-5">
                <div>
                  <h2 className="text-lg font-black text-[var(--text-primary)]">
                    Personal Information
                  </h2>
                  <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                    Update your primary contact details.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Input
                    id="full_name"
                    name="full_name"
                    label="Full Name"
                    value={form.full_name}
                    onChange={(event) =>
                      handleChange("full_name", event.target.value)
                    }
                    maxLength={120}
                    minLength={2}
                    required
                    autoComplete="name"
                  />

                  <Input
                    id="email"
                    name="email"
                    label="Email Address"
                    value={member.email}
                    readOnly
                    helperText="Email cannot be changed here."
                  />

                  <Input
                    id="phone"
                    name="phone"
                    label="Phone Number"
                    type="tel"
                    value={form.phone}
                    onChange={(event) =>
                      handleChange("phone", event.target.value)
                    }
                    maxLength={30}
                    autoComplete="tel"
                    placeholder="+94 77 123 4567"
                  />

                  <Input
                    id="date_of_birth"
                    name="date_of_birth"
                    label="Date of Birth"
                    type="date"
                    value={form.date_of_birth}
                    onChange={(event) =>
                      handleChange("date_of_birth", event.target.value)
                    }
                    autoComplete="bday"
                  />
                </div>
              </section>

              {/* University Information */}
              <section className="space-y-5 border-t border-[var(--glass-border)] pt-7">
                <div>
                  <h2 className="text-lg font-black text-[var(--text-primary)]">
                    University Information
                  </h2>
                  <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                    Your academic details at the University of Moratuwa.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Input
                    id="university_id"
                    name="university_id"
                    label="University ID"
                    value={member.university_id ?? "Not provided"}
                    readOnly
                    helperText="Managed by club administration."
                  />

                  <Input
                    id="faculty"
                    name="faculty"
                    label="Faculty"
                    value={form.faculty}
                    onChange={(event) =>
                      handleChange("faculty", event.target.value)
                    }
                    maxLength={120}
                    placeholder="e.g. Engineering"
                  />

                  <Input
                    id="department"
                    name="department"
                    label="Department"
                    value={form.department}
                    onChange={(event) =>
                      handleChange("department", event.target.value)
                    }
                    maxLength={120}
                    placeholder="e.g. Computer Science & Engineering"
                  />

                  <Input
                    id="batch"
                    name="batch"
                    label="Batch"
                    value={form.batch}
                    onChange={(event) =>
                      handleChange("batch", event.target.value)
                    }
                    maxLength={20}
                    placeholder="e.g. 22"
                  />
                </div>
              </section>

              {/* Emergency Contact */}
              <section className="space-y-5 border-t border-[var(--glass-border)] pt-7">
                <div>
                  <h2 className="text-lg font-black text-[var(--text-primary)]">
                    Emergency Contact
                  </h2>
                  <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                    Used strictly for safety during club hikes and camps.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Input
                    id="emergency_contact_name"
                    name="emergency_contact_name"
                    label="Contact Name"
                    value={form.emergency_contact_name}
                    onChange={(event) =>
                      handleChange("emergency_contact_name", event.target.value)
                    }
                    maxLength={120}
                    placeholder="Parent or guardian name"
                  />

                  <Input
                    id="emergency_contact_phone"
                    name="emergency_contact_phone"
                    label="Contact Phone"
                    type="tel"
                    value={form.emergency_contact_phone}
                    onChange={(event) =>
                      handleChange(
                        "emergency_contact_phone",
                        event.target.value
                      )
                    }
                    maxLength={30}
                    placeholder="+94 71 234 5678"
                  />
                </div>
              </section>

              {/* Read-Only Membership Summary */}
              <section className="space-y-4 border-t border-[var(--glass-border)] pt-7">
                <h2 className="text-lg font-black text-[var(--text-primary)]">
                  Membership Record
                </h2>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)] p-4">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
                      Membership Category
                    </p>
                    <p className="mt-1.5 font-bold text-[var(--text-primary)]">
                      {membership?.category.category_name ?? "Not selected"}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)] p-4">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
                      Recorded Membership Status
                    </p>

                    <span
                      className={`mt-1.5 inline-block rounded-full px-3 py-1 text-xs font-bold ${
                        isPreview
                          ? "border border-amber-500/30 bg-amber-500/15 text-amber-900 dark:text-amber-300"
                          : statusInfo.badgeClass
                      }`}
                    >
                      {isPreview
                        ? "Sample membership"
                        : statusInfo.label}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)] p-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Membership category and approval status are managed
                  by the club committee and cannot be changed here.
                </div>
              </section>

              {/* Feedback Banners */}
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-500/30 bg-red-500/12 p-4 text-sm font-medium text-red-700 dark:text-red-300"
                >
                  {error}
                </div>
              )}

              {message && (
                <div
                  role="status"
                  className="flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/12 p-4 text-sm font-medium text-emerald-900 dark:text-emerald-200"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#45AC32]"
                    aria-hidden="true"
                  />
                  <span>{message}</span>
                </div>
              )}

              {/* Standardized Form Actions */}
              <div className="flex flex-col-reverse gap-3 border-t border-[var(--glass-border)] pt-6 sm:flex-row sm:justify-end">
                {isSaving ? (
                  <Button
                    type="button"
                    variant="outline"
                    size="md"
                    disabled
                  >
                    Cancel
                  </Button>
                ) : (
                  <Link
                    href="/membership/profile"
                    className={buttonClasses({
                      variant: "outline",
                      size: "md",
                    })}
                  >
                    Cancel
                  </Link>
                )}

                <Button
                  type="submit"
                  loading={isSaving}
                  loadingText="Saving changes..."
                >
                  <Save className="h-4 w-4" aria-hidden="true" />
                  <span>Save Changes</span>
                </Button>
              </div>
            </fieldset>
          </form>
        </Card>
      </div>
    </div>
  );
}
