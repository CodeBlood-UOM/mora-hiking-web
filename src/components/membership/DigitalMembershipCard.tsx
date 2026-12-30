import Image from "next/image";
import {
  Download,
  Infinity as InfinityIcon,
  QrCode,
  ShieldCheck,
  ShieldAlert,
} from "lucide-react";

interface DigitalMembershipCardProps {
  fullName: string;
  membershipId: string;
  categoryName: string;
  startDate: string;
  expiryDate: string;
  statusLabel: string;
  isActive: boolean;
  isLifetime: boolean;
  isPreview: boolean;
  validityWarning: string | null;
}

export default function DigitalMembershipCard({
  fullName,
  membershipId,
  categoryName,
  startDate,
  expiryDate,
  statusLabel,
  isActive,
  isLifetime,
  isPreview,
  validityWarning,
}: DigitalMembershipCardProps) {
  const isValidCard =
    isActive && !isPreview && !validityWarning;

  const cardStatus = isPreview
    ? "Sample"
    : validityWarning
      ? "Unverified"
      : statusLabel;

  const fields = [
    {
      label: "Membership record ID",
      value: membershipId,
    },
    {
      label: "Membership category",
      value: categoryName,
    },
    {
      label: "Member since",
      value: startDate,
    },
    {
      label: "Expiry date",
      value: expiryDate,
    },
  ];

  return (
    <section
      aria-labelledby="digital-membership-card-title"
      className="membership-digital-section"
    >
      <div className="membership-section-header">
        <div>
          <p className="membership-kicker">
            Your trail identity
          </p>

          <h2
            id="digital-membership-card-title"
            className="membership-section-title"
          >
            {isValidCard
              ? "Digital Member ID"
              : "Membership Card Preview"}
          </h2>

          <p className="membership-muted">
            {isValidCard
              ? "Your digital membership identification."
              : "This preview is not valid proof of active membership."}
          </p>
        </div>
      </div>

      <div
        className={`membership-id-card ${
          !isValidCard
            ? "membership-id-card-preview"
            : ""
        }`}
      >
        {/* Decorative topographic artwork */}
        <div
          className="membership-id-art"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 800 440"
            preserveAspectRatio="xMidYMid slice"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g
              fill="none"
              stroke="var(--mhc-stone)"
              strokeWidth="1"
              opacity=".18"
            >
              {Array.from(
                { length: 14 },
                (_, index) => (
                  <ellipse
                    key={index}
                    cx="690"
                    cy="120"
                    rx={45 + index * 24}
                    ry={25 + index * 17}
                    transform="rotate(-28 690 120)"
                  />
                ),
              )}
            </g>

            <path
              d="M0 440V370L100 310L200 355
                 L340 230L440 315L580 190
                 L680 280L800 220V440Z"
              fill="var(--mhc-forest-2)"
              opacity=".65"
            />

            <path
              d="M0 440V405L150 365L280 410
                 L450 330L600 390L720 320
                 L800 350V440Z"
              fill="var(--mhc-night)"
              opacity=".7"
            />

            <path
              d="M410 440C490 380 560 425
                 610 370S710 390 760 330"
              fill="none"
              stroke="var(--mhc-summit)"
              strokeWidth="2"
              strokeDasharray="5 9"
              opacity=".6"
            />
          </svg>
        </div>

        <div className="membership-id-content">
          {/* Club branding and status */}
          <div className="membership-id-header">
            <div className="membership-id-brand">
              <div className="membership-id-logo">
                <Image
                  src="/brand/icon-white.png"
                  alt=""
                  width={52}
                  height={52}
                  className="membership-id-logo-image"
                />
              </div>

              <div>
                <p className="membership-id-club">
                  Mora Hiking Club
                </p>

                <p className="membership-id-university">
                  University of Moratuwa
                </p>
              </div>
            </div>

            <span
              className={`membership-id-status ${
                isValidCard
                  ? "membership-id-status-active"
                  : "membership-id-status-preview"
              }`}
            >
              {isValidCard ? (
                <ShieldCheck
                  size={15}
                  aria-hidden="true"
                />
              ) : (
                <ShieldAlert
                  size={15}
                  aria-hidden="true"
                />
              )}

              {cardStatus}
            </span>
          </div>

          {/* Explicit invalid card notice */}
          {!isValidCard && (
            <div className="membership-id-preview-label">
              {isPreview
                ? "Development preview - not valid ID"
                : "Membership preview - not valid ID"}
            </div>
          )}

          {/* Member identification */}
          <div className="membership-id-body">
            <div className="membership-id-details">
              <p className="membership-id-label">
                Member name
              </p>

              <h3 className="membership-id-name">
                {fullName}
              </h3>

              <dl className="membership-id-fields">
                {fields.map((field) => (
                  <div key={field.label}>
                    <dt className="membership-id-label">
                      {field.label}
                    </dt>

                    <dd className="membership-id-value">
                      {field.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Verification is not implemented yet */}
            <div className="membership-id-verification">
              <div className="membership-id-qr-placeholder">
                <QrCode
                  size={42}
                  aria-hidden="true"
                />

                <span>Not scannable</span>
              </div>

              <p>QR verification</p>
              <span>Coming soon</span>
            </div>
          </div>

          {/* Card footer */}
          <div className="membership-id-footer">
            <div>
              <p className="membership-id-tagline">
                The Trail Never Ends.
              </p>

              <p className="membership-id-footer-note">
                {isValidCard
                  ? "Mora Hiking Club member identification"
                  : "Not valid proof of membership"}
              </p>
            </div>

            {isLifetime && (
              <InfinityIcon
                size={28}
                aria-label="Lifetime membership category"
                role="img"
              />
            )}
          </div>
        </div>
      </div>

      {/* Download remains unavailable */}
      <div className="membership-id-actions">
        <button
          type="button"
          disabled
          className="membership-button membership-button-outline"
          title="Membership ID download is not available yet"
        >
          <Download
            size={18}
            aria-hidden="true"
          />

          Download ID
        </button>

        <p className="membership-muted">
          ID download and QR verification are coming soon.
        </p>
      </div>
    </section>
  );
}