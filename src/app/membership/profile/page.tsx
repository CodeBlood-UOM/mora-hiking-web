"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CircleAlert,
  Clock3,
  GraduationCap,
  HeartPulse,
  IdCard,
  ListChecks,
  Pencil,
  ShieldCheck,
  UserRound,
  XCircle,
} from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import { useMemberProfile } from "@/hooks/useMemberProfile";

import MembershipHero from "@/components/membership/MembershipHero";
import DigitalMembershipCard from "@/components/membership/DigitalMembershipCard";
import MemberProfileSkeleton from "@/components/membership/MemberProfileSkeleton";
import MemberProfileFeedback from "@/components/membership/MemberProfileFeedback";

import { MEMBERSHIP_STATUS_INFO } from "@/lib/membership-status";
import { formatMembershipDate } from "@/lib/membership-dates";

import {
  getMembershipValidity,
  getMembershipDateLabels,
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
  const membershipStatus = membership?.membership_status;

  const statusInfo = membership
    ? MEMBERSHIP_STATUS_INFO[membership.membership_status]
    : {
        label: "Not registered",
        description:
          "You do not currently have a membership record.",
      };

  const validity = getMembershipValidity(membership);

  const isActive =
    !isPreview && validity === "valid";

  const dateLabels =
    getMembershipDateLabels(membership);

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

  const statusTone =
    isPreview || validityWarning
      ? "warning"
      : isActive
        ? "success"
        : membershipStatus === "PENDING"
          ? "warning"
          : membershipStatus === "REJECTED" ||
              membershipStatus === "CANCELLED" ||
              membershipStatus === "EXPIRED"
            ? "danger"
            : "neutral";

  const StatusIcon =
    isPreview || validityWarning
      ? CircleAlert
      : isActive
        ? ShieldCheck
        : membershipStatus === "PENDING"
          ? Clock3
          : membershipStatus === "REJECTED" ||
              membershipStatus === "CANCELLED" ||
              membershipStatus === "EXPIRED"
            ? XCircle
            : CircleAlert;

  const displayStatus = isPreview
    ? "Sample membership"
    : validityWarning
      ? "Validity requires attention"
      : statusInfo.label;

  const membershipId = membership
    ? String(membership.membership_id)
    : "Not assigned";

  const categoryName =
    membership?.category.category_name ??
    "Not selected";

  const informationSections = [
    {
      title: "Personal Information",
      description:
        "Your registered personal and contact details.",
      icon: UserRound,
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
      description:
        "Your registered university details.",
      icon: GraduationCap,
      fields: [
        ["University ID", profile.university_id],
        ["Faculty", profile.faculty],
        ["Department", profile.department],
        ["Batch", profile.batch],
      ],
    },
    {
      title: "Emergency Contact",
      description:
        "Contact information for emergencies.",
      icon: HeartPulse,
      fields: [
        [
          "Contact Name",
          profile.emergency_contact_name,
        ],
        [
          "Contact Phone",
          profile.emergency_contact_phone,
        ],
      ],
    },
  ];

  return (
    <>
      <MembershipHero
        compact
        title="My Membership"
        description="Your journey, your membership, your next adventure. Manage your profile and explore your membership details."
        breadcrumbs={[
          {
            label: "Membership",
            href: "/membership",
          },
          {
            label: "My Profile",
          },
        ]}
      >
        <Link
          href="/membership/profile/edit"
          className="membership-button membership-button-primary"
        >
          <Pencil
            size={17}
            aria-hidden="true"
          />

          Edit Profile
        </Link>

        <Link
          href="/membership/applications"
          className="membership-button membership-button-light"
        >
          <ListChecks
            size={18}
            aria-hidden="true"
          />

          My Applications
        </Link>
      </MembershipHero>

      <div className="membership-container membership-profile-content">
        {/* Development preview notice */}
        {isPreview && (
          <div className="membership-preview-notice">
            <strong>Development preview.</strong>{" "}
            This profile contains sample information
            and is not connected to the live database.
          </div>
        )}

        {/* Membership status */}
        <section
          aria-labelledby="membership-status-title"
          className={`membership-profile-status membership-profile-status-${statusTone}`}
        >
          <div className="membership-profile-status-icon">
            <StatusIcon
              size={26}
              aria-hidden="true"
            />
          </div>

          <div className="membership-profile-status-copy">
            <p className="membership-profile-status-kicker">
              Membership status
            </p>

            <h2 id="membership-status-title">
              {displayStatus}
            </h2>

            <p>
              {isPreview
                ? "This sample membership does not grant membership privileges."
                : validityWarning ??
                  statusInfo.description}
            </p>

            {!isPreview && validityWarning && (
              <p className="membership-profile-recorded-status">
                Recorded status: {statusInfo.label}
              </p>
            )}

            {!membership && !isPreview && (
              <Link
                href="/membership"
                className="membership-profile-text-link"
              >
                Explore membership options

                <ArrowRight
                  size={16}
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>
        </section>

        {/* Digital membership identification */}
        <DigitalMembershipCard
          fullName={profile.full_name}
          membershipId={membershipId}
          categoryName={categoryName}
          startDate={dateLabels.startDate}
          expiryDate={dateLabels.expiryDate}
          statusLabel={statusInfo.label}
          isActive={isActive}
          isLifetime={isLifetime}
          isPreview={isPreview}
          validityWarning={validityWarning}
        />

        {/* Profile information heading */}
        <div className="membership-profile-section-heading">
          <p className="membership-kicker">
            Member details
          </p>

          <h2 className="membership-section-title">
            Your Profile
          </h2>

          <p className="membership-muted">
            Keep your personal and emergency contact
            information up to date for your next adventure.
          </p>
        </div>

        <div className="membership-profile-grid">
          {/* Personal information panels */}
          <div className="membership-profile-panels">
            {informationSections.map((section) => {
              const SectionIcon = section.icon;

              return (
                <section
                  key={section.title}
                  className="membership-surface membership-profile-panel"
                >
                  <div className="membership-profile-panel-header">
                    <div className="membership-profile-panel-icon">
                      <SectionIcon
                        size={23}
                        aria-hidden="true"
                      />
                    </div>

                    <div>
                      <h3>{section.title}</h3>

                      <p>{section.description}</p>
                    </div>
                  </div>

                  <dl className="membership-profile-fields">
                    {section.fields.map(
                      ([label, value]) => (
                        <div key={label}>
                          <dt>{label}</dt>

                          <dd>
                            {value || "Not provided"}
                          </dd>
                        </div>
                      ),
                    )}
                  </dl>
                </section>
              );
            })}
          </div>

          {/* Membership overview */}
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
                  <h3>Membership Overview</h3>

                  <p>Your current membership record.</p>
                </div>
              </div>

              <dl className="membership-profile-overview">
                <div>
                  <dt>Membership status</dt>

                  <dd>
                    <span
                      className={`membership-profile-badge membership-profile-badge-${statusTone}`}
                    >
                      {displayStatus}
                    </span>
                  </dd>
                </div>

                {[
                  ["Record ID", membershipId],
                  ["Category", categoryName],
                  [
                    "Start date",
                    dateLabels.startDate,
                  ],
                  [
                    "Expiry date",
                    dateLabels.expiryDate,
                  ],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>

                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="membership-profile-overview-note">
                <CircleAlert
                  size={19}
                  aria-hidden="true"
                />

                <p>
                  Membership category, approval status
                  and validity dates are managed by the
                  club committee.
                </p>
              </div>
            </section>

            {/* Adventure navigation */}
            <section className="membership-profile-adventure">
              <CalendarDays
                size={28}
                aria-hidden="true"
              />

              <p className="membership-profile-adventure-kicker">
                The trail never ends
              </p>

              <h3>Your next adventure awaits.</h3>

              <p>
                Explore upcoming club activities and
                discover your next hiking experience.
              </p>

              <Link
                href="/events"
                className="membership-button membership-button-light"
              >
                Explore Events

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                />
              </Link>
            </section>
          </aside>
        </div>

        {/* Back navigation */}
        <div className="membership-profile-back">
          <Link
            href="/membership"
            className="membership-profile-text-link"
          >
            <ArrowLeft
              size={18}
              aria-hidden="true"
            />

            Back to Membership
          </Link>
        </div>
      </div>
    </>
  );
}