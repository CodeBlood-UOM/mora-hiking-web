import { ApiError } from "@/lib/api";

import type {
  MembershipApplicationSubmissionError,
} from "@/types/membership";

// ============================================================
// KNOWN BACKEND ERROR MESSAGES
// ============================================================

const DUPLICATE_UNIVERSITY_ID_MESSAGE =
  "This university ID is already registered";

// ============================================================
// ERROR CLASSIFICATION
// ============================================================

export function getMembershipApplicationSubmissionError(
  error: unknown
): MembershipApplicationSubmissionError {
  if (error instanceof ApiError) {
    switch (error.status) {
      case 401:
        return {
          kind: "session-expired",
          title: "Your session has expired",
          message:
            "Please sign in again to continue your membership application.",
          action: "sign-in",
          status: error.status,
        };

      case 403:
        return {
          kind: "forbidden",
          title: "Application access restricted",
          message:
            "Your account is currently unable to submit a membership application. Please contact the club for assistance.",
          action: "none",
          status: error.status,
        };

      case 404:
        return {
          kind: "category-unavailable",
          title: "Membership option unavailable",
          message:
            "Your selected membership option is no longer available. Please choose another membership option.",
          action: "change-category",
          status: error.status,
        };

      case 409:
        if (
          error.message.trim() ===
          DUPLICATE_UNIVERSITY_ID_MESSAGE
        ) {
          return {
            kind: "duplicate-university-id",
            title: "University ID already registered",
            message:
              "This university ID is already associated with a member profile. Please check your university ID or contact the club for assistance.",
            action: "edit-university",
            status: error.status,
          };
        }

        return {
          kind: "registration-conflict",
          title: "Unable to submit application",
          message:
            "Your application conflicts with existing membership information or current registration rules. Check your membership profile or contact the club for assistance.",
          action: "view-membership",
          status: error.status,
        };

      case 422:
        return {
          kind: "validation",
          title: "Please check your information",
          message:
            error.message.trim() ||
            "Some application information is invalid. Please review your details.",
          action: "none",
          status: error.status,
        };

      default:
        if (
          error.status >= 500 &&
          error.status <= 599
        ) {
          return {
            kind: "uncertain",
            title: "Unable to confirm submission",
            message:
              "The server could not confirm your application. Please check your membership status before attempting to submit again.",
            action: "check-status",
            status: error.status,
          };
        }

        return {
          kind: "unexpected",
          title: "Unable to confirm submission",
          message:
            "An unexpected response was received. Please check your membership status before attempting to submit again.",
          action: "check-status",
          status: error.status,
        };
    }
  }

  // A network failure or invalid response may occur
  // after the backend has committed the application.
  return {
    kind: "uncertain",
    title: "Unable to confirm submission",
    message:
      "We could not confirm whether your application was received. Your entered information has been retained. Please check your membership status before attempting to submit again.",
    action: "check-status",
    status: null,
  };
}

// ============================================================
// RETRY SAFETY
// ============================================================

export function requiresApplicationStatusCheck(
  error: MembershipApplicationSubmissionError
): boolean {
  return error.action === "check-status";
}