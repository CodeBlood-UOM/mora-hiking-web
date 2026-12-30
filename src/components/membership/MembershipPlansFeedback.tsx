"use client";

import {
  WifiOff,
  MountainSnow,
  RefreshCw,
} from "lucide-react";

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

  const FeedbackIcon = isError
    ? WifiOff
    : MountainSnow;

  return (
    <div
      role={isError ? "alert" : "status"}
      className="membership-feedback membership-surface"
    >
      <div
        className={`membership-feedback-icon ${
          isError
            ? "membership-feedback-icon-error"
            : "membership-feedback-icon-empty"
        }`}
        aria-hidden="true"
      >
        <FeedbackIcon size={32} />
      </div>

      <h3 className="membership-feedback-title">
        {isError
          ? "Unable to load membership plans"
          : "No membership plans available"}
      </h3>

      <p className="membership-feedback-description">
        {isError
          ? "We couldn't retrieve the membership plans. Please check your connection and try again."
          : "There are currently no available membership plans. Please check back later for new membership opportunities."}
      </p>

      {props.variant === "error" && (
        <button
          type="button"
          onClick={props.onRetry}
          className="membership-button membership-button-primary membership-feedback-action"
        >
          <RefreshCw size={18} aria-hidden="true" />
          Try Again
        </button>
      )}
    </div>
  );
}