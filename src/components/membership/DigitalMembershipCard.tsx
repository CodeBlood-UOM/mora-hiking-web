
import Image from "next/image";
import {
  Download,
  Infinity as InfinityIcon,
  QrCode,
} from "lucide-react";

import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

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
      label: "Membership Record ID",
      value: membershipId,
    },
    {
      label: "Category",
      value: categoryName,
    },
    {
      label: "Member Since",
      value: startDate,
    },
    {
      label: "Expiry Date",
      value: expiryDate,
    },
  ];

  return (
    <section
      aria-labelledby="digital-membership-card-title"
      className="space-y-4"
    >
      {/* Section heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id="digital-membership-card-title"
            className="text-lg font-black text-[var(--text-primary)]"
          >
            {isValidCard
              ? "Digital Member ID"
              : "Membership Card Preview"}
          </h2>

          <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
            {isValidCard
              ? "Your digital identification for Mora Hiking Club activities."
              : "This preview is not valid proof of active membership."}
          </p>
        </div>

        <Badge tone="brand">{categoryName}</Badge>
      </div>

      {/* Supplied holographic forest glass design */}
      <div className="mhc-forest-hero relative isolate overflow-hidden rounded-3xl border border-white/15 p-6 shadow-2xl sm:p-9">
        {/* Decorative glass orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full border border-white/10 bg-[#45AC32]/15 blur-2xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-[#45AC32]/12 blur-3xl"
        />

        <div className="relative z-10">
          {/* Club branding and status */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 p-2 backdrop-blur-md">
                <Image
                  src="/brand/icon-white.png"
                  alt=""
                  width={64}
                  height={64}
                  unoptimized
                  className="h-full w-full object-contain"
                />
              </div>

              <div>
                <p className="text-sm font-black tracking-[0.16em] text-white">
                  MORA HIKING CLUB
                </p>

                <p className="mt-0.5 text-[11px] font-semibold tracking-[0.18em] text-[#A8C6BA]">
                  UNIVERSITY OF MORATUWA
                </p>
              </div>
            </div>

            <span className="rounded-full border border-white/20 bg-white/12 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white backdrop-blur-md">
              {cardStatus}
            </span>
          </div>

          {/* Explicit invalid card notice */}
          {!isValidCard && (
            <div className="mt-6 rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-3 text-xs font-bold uppercase tracking-wider text-amber-200">
              {isPreview
                ? "Development preview — not valid ID"
                : "Membership preview — not valid ID"}
            </div>
          )}

          {/* Member identification */}
          <div className="mt-9 grid gap-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <div className="min-w-0">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#9BC0B2]">
                Member Name
              </p>

              <h3 className="mt-1.5 break-words text-2xl font-black text-white sm:text-3xl">
                {fullName}
              </h3>

              <dl className="mt-7 grid grid-cols-1 gap-6 min-[380px]:grid-cols-2">
                {fields.map((field) => (
                  <div key={field.label} className="min-w-0">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9BC0B2]">
                      {field.label}
                    </dt>

                    <dd className="mt-1.5 break-words text-sm font-bold text-white">
                      {field.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* QR verification is not implemented yet */}
            <div className="flex flex-col items-center sm:items-end">
              <div className="flex h-28 w-28 items-center justify-center rounded-2xl bg-white p-3 shadow-lg">
                <div className="flex h-full w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#06382D]/40 text-[#06382D]">
                  <QrCode
                    className="h-9 w-9"
                    aria-hidden="true"
                  />

                  <span className="mt-1 text-center text-[9px] font-black tracking-wide">
                    NOT SCANNABLE
                  </span>
                </div>
              </div>

              <p className="mt-2 text-center text-[10px] font-semibold tracking-wider text-[#B6CFC4]">
                QR VERIFICATION · COMING SOON
              </p>
            </div>
          </div>

          {/* Card footer */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 text-[11px] text-[#B6CFC4]">
            <p className="font-semibold tracking-[0.14em]">
              {isPreview
                ? "DEVELOPMENT PREVIEW · NOT VALID ID"
                : isValidCard
                  ? "MORA HIKING CLUB · MEMBER ID"
                  : "MEMBERSHIP CARD · NOT VALID ID"}
            </p>

            {isLifetime ? (
              <InfinityIcon
                className="h-5 w-5 text-[#8CE67C]"
                aria-label="Lifetime membership category"
                role="img"
              />
            ) : (
              <span className="italic text-[#8CE67C]">
                The Trail Never Ends
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Download remains unavailable */}
      <div className="flex flex-col items-start gap-2 sm:items-end">
        <Button
          variant="outline"
          size="sm"
          disabled
          aria-describedby="membership-id-download-note"
          title="Membership ID download is not available yet"
        >
          <Download
            className="h-4 w-4"
            aria-hidden="true"
          />

          <span>Download PDF ID (Coming Soon)</span>
        </Button>

        <p
          id="membership-id-download-note"
          className="text-xs text-[var(--text-muted)]"
        >
          ID download and QR verification are coming soon.
        </p>
      </div>
    </section>
  );
}
