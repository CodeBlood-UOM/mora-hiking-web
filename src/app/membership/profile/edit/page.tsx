"use client";

import Link from "next/link";
import { useRef, useState } from "react";

import {
  ArrowLeft,
  CheckCircle2,
  CircleAlert,
  GraduationCap,
  HeartPulse,
  IdCard,
  LoaderCircle,
  LockKeyhole,
  Save,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import MembershipHero from "@/components/membership/MembershipHero";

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

const INPUT_CLASS = "membership-edit-input";

const READ_ONLY_CLASS =
  "membership-edit-input membership-edit-input-readonly";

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
    <div className="membership-edit-field">
      <label
        htmlFor={name}
        className="membership-edit-label"
      >
        {label}

        {required && (
          <span
            className="membership-edit-required"
            aria-hidden="true"
          >
            *
          </span>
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
    <div className="membership-edit-field">
      <label
        htmlFor={name}
        className="membership-edit-label"
      >
        {label}
      </label>

      <div className="membership-edit-readonly-wrapper">
        <input
          id={name}
          value={value || "Not provided"}
          readOnly
          aria-describedby={`${name}-help`}
          className={READ_ONLY_CLASS}
        />

        <LockKeyhole
          size={16}
          aria-hidden="true"
        />
      </div>

      <p
        id={`${name}-help`}
        className="membership-edit-field-help"
      >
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
    return <MemberProfileSkeleton variant="edit" />;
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
      };

  const recordedStatus = membership?.membership_status;

  const statusTone = isPreview
    ? "warning"
    : recordedStatus === "ACTIVE"
      ? "success"
      : recordedStatus === "PENDING"
        ? "warning"
        : recordedStatus === "REJECTED" ||
            recordedStatus === "CANCELLED" ||
            recordedStatus === "EXPIRED"
          ? "danger"
          : "neutral";

  return (
    <>
      <MembershipHero
        compact
        title="Edit Your Profile"
        description="Keep your personal, university and emergency contact details up to date for your next adventure."
        breadcrumbs={[
          {
            label: "Membership",
            href: "/membership",
          },
          {
            label: "My Profile",
            href: "/membership/profile",
          },
          {
            label: "Edit Profile",
          },
        ]}
      >
        {isSaving ? (
          <span
            aria-disabled="true"
            className="membership-button membership-button-light membership-edit-disabled-link"
          >
            <ArrowLeft
              size={17}
              aria-hidden="true"
            />

            Back to Profile
          </span>
        ) : (
          <Link
            href="/membership/profile"
            className="membership-button membership-button-light"
          >
            <ArrowLeft
              size={17}
              aria-hidden="true"
            />

            Back to Profile
          </Link>
        )}
      </MembershipHero>

      <div className="membership-container membership-edit-content">
        {isPreview && (
          <div className="membership-preview-notice">
            <strong>Development preview.</strong>{" "}
            Changes are saved in this browser only
            and are not connected to the live database.
          </div>
        )}

        <div className="membership-edit-intro">
          <p className="membership-kicker">
            Account settings
          </p>

          <h2 className="membership-section-title">
            Your Information
          </h2>

          <p className="membership-muted">
            Review your details and update the information
            below. Fields marked with an asterisk are required.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          aria-busy={isSaving}
        >
          <fieldset
            disabled={isSaving}
            className="membership-edit-fieldset"
          >
            <div className="membership-edit-grid">
              {/* Editable information */}
              <div className="membership-profile-panels">
                {/* Personal information */}
                <section className="membership-surface membership-profile-panel">
                  <div className="membership-profile-panel-header">
                    <div className="membership-profile-panel-icon">
                      <UserRound
                        size={23}
                        aria-hidden="true"
                      />
                    </div>

                    <div>
                      <h3>Personal Information</h3>

                      <p>
                        Update your personal and contact
                        details.
                      </p>
                    </div>
                  </div>

                  <div className="membership-edit-fields">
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
                <section className="membership-surface membership-profile-panel">
                  <div className="membership-profile-panel-header">
                    <div className="membership-profile-panel-icon">
                      <GraduationCap
                        size={23}
                        aria-hidden="true"
                      />
                    </div>

                    <div>
                      <h3>University Information</h3>

                      <p>
                        Keep your academic details up to date.
                      </p>
                    </div>
                  </div>

                  <div className="membership-edit-fields">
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
                <section className="membership-surface membership-profile-panel">
                  <div className="membership-profile-panel-header">
                    <div className="membership-profile-panel-icon">
                      <HeartPulse
                        size={23}
                        aria-hidden="true"
                      />
                    </div>

                    <div>
                      <h3>Emergency Contact</h3>

                      <p>
                        Provide contact details for
                        emergencies.
                      </p>
                    </div>
                  </div>

                  <div className="membership-edit-fields">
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
              </div>

              {/* Read-only information sidebar */}
              <aside className="membership-profile-sidebar">
                <section className="membership-surface membership-profile-panel">
                  <div className="membership-profile-panel-header">
                    <div className="membership-profile-panel-icon">
                      <IdCard
                        size={23}
                        aria-hidden="true"
                      />
                    </div>

                    <div>
                      <h3>Membership Information</h3>

                      <p>
                        Your registered membership record.
                      </p>
                    </div>
                  </div>

                  <dl className="membership-edit-overview">
                    <div>
                      <dt>Membership category</dt>

                      <dd>
                        {membership?.category.category_name ??
                          "Not selected"}
                      </dd>
                    </div>

                    <div>
                      <dt>Recorded membership status</dt>

                      <dd>
                        <span
                          className={`membership-profile-badge membership-profile-badge-${statusTone}`}
                        >
                          {isPreview
                            ? "Sample membership"
                            : statusInfo.label}
                        </span>
                      </dd>
                    </div>
                  </dl>

                  <div className="membership-profile-overview-note">
                    <LockKeyhole
                      size={18}
                      aria-hidden="true"
                    />

                    <p>
                      Membership category and approval
                      status are managed by the club
                      committee and cannot be changed here.
                    </p>
                  </div>
                </section>

                {/* Safety information */}
                <section className="membership-profile-adventure">
                  <ShieldCheck
                    size={30}
                    aria-hidden="true"
                  />

                  <p className="membership-profile-adventure-kicker">
                    Adventure responsibly
                  </p>

                  <h3>Safety starts with you.</h3>

                  <p>
                    Keep your phone number and emergency
                    contact details accurate before joining
                    your next hike.
                  </p>
                </section>
              </aside>
            </div>

            {/* Submission feedback */}
            {error && (
              <div
                role="alert"
                className="membership-edit-feedback membership-edit-feedback-error"
              >
                <CircleAlert
                  size={22}
                  aria-hidden="true"
                />

                <div>
                  <strong>Unable to save changes</strong>

                  <p>{error}</p>
                </div>
              </div>
            )}

            {message && (
              <div
                role="status"
                className="membership-edit-feedback membership-edit-feedback-success"
              >
                <CheckCircle2
                  size={22}
                  aria-hidden="true"
                />

                <div>
                  <strong>Profile updated</strong>

                  <p>{message}</p>
                </div>
              </div>
            )}

            {/* Form actions */}
            <div className="membership-surface membership-edit-actions">
              <div className="membership-edit-actions-copy">
                <h3>Ready to save?</h3>

                <p>
                  Review your information before saving
                  your changes.
                </p>
              </div>

              <div className="membership-edit-action-buttons">
                {isSaving ? (
                  <span
                    aria-disabled="true"
                    className="membership-button membership-button-outline membership-edit-disabled-link"
                  >
                    Cancel
                  </span>
                ) : (
                  <Link
                    href="/membership/profile"
                    className="membership-button membership-button-outline"
                  >
                    Cancel
                  </Link>
                )}

                <button
                  type="submit"
                  disabled={isSaving}
                  className="membership-button membership-button-primary"
                >
                  {isSaving ? (
                    <LoaderCircle
                      size={18}
                      aria-hidden="true"
                      className="motion-safe:animate-spin"
                    />
                  ) : (
                    <Save
                      size={18}
                      aria-hidden="true"
                    />
                  )}

                  {isSaving
                    ? "Saving Changes..."
                    : "Save Changes"}
                </button>
              </div>
            </div>
          </fieldset>
        </form>
      </div>
    </>
  );
}