/* ============================================================================
 * MORA HIKING CLUB — MEMBERSHIP PLANS ERROR / EMPTY FEEDBACK CARD
 * ----------------------------------------------------------------------------
 * Target path in mora-hiking-web: src/components/membership/MembershipPlansFeedback.tsx
 * Folder: 04-membership-sihari
 * ============================================================================ */

"use client";

import { AlertTriangle, Inbox, RefreshCw } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

type MembershipPlansFeedbackProps =
  | {
      variant: "error";
      onRetry: () => void;
    }
  | {
      variant: "empty";
    };

export default function MembershipPlansFeedback(
  props: MembershipPlansFeedbackProps
) {
  const isError = props.variant === "error";

  return (
    <Card
      variant="strong"
      role={isError ? "alert" : "status"}
      className="flex flex-col items-center px-6 py-14 text-center"
    >
      <div
        aria-hidden="true"
        className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
          isError
            ? "bg-red-500/15 text-red-600 dark:text-red-400"
            : "bg-[#45AC32]/15 text-[var(--brand-accent-text)]"
        }`}
      >
        {isError ? (
          <AlertTriangle className="h-7 w-7" />
        ) : (
          <Inbox className="h-7 w-7" />
        )}
      </div>

      <h3 className="mt-5 text-lg font-extrabold text-[var(--text-primary)]">
        {isError
          ? "Unable to load membership plans"
          : "No membership plans available"}
      </h3>

      <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
        {isError
          ? "We couldn't retrieve the membership plans. Please check your connection and try again."
          : "There are currently no available membership plans. Please check back later for new membership opportunities."}
      </p>

      {props.variant === "error" && (
        <Button onClick={props.onRetry} className="mt-6">
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Try Again
        </Button>
      )}
    </Card>
  );
}
