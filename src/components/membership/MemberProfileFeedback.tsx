"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CircleAlert,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

import MembershipHero from "@/components/membership/MembershipHero";

type MemberProfileFeedbackProps =
  | {
      variant: "error";
      message: string;
      onRetry: () => void;
    }
  | {
      variant: "unauthenticated";
    };

export default function MemberProfileFeedback(
  props: MemberProfileFeedbackProps,
) {
  const pathname = usePathname();
  const isError = props.variant === "error";

  const loginHref =
    `/login?next=${encodeURIComponent(pathname)}`;

  const isEditPage =
    pathname === "/membership/profile/edit";

  const FeedbackIcon = isError
    ? CircleAlert
    : ShieldCheck;

  return (
    <>
      <MembershipHero
        compact
        title={
          isEditPage
            ? "Edit Profile"
            : "My Membership"
        }
        description="Manage your membership and prepare for your next adventure."
        breadcrumbs={[
          {
            label: "Membership",
            href: "/membership",
          },
          ...(isEditPage
            ? [
                {
                  label: "My Profile",
                  href: "/membership/profile",
                },
                {
                  label: "Edit Profile",
                },
              ]
            : [
                {
                  label: "My Profile",
                },
              ]),
        ]}
      />

      <div className="membership-container membership-profile-feedback-content">
        <section
          aria-labelledby="member-profile-feedback-title"
          className="membership-surface membership-profile-feedback-card"
        >
          <div
            className={`membership-profile-feedback-icon ${
              isError
                ? "membership-profile-feedback-icon-error"
                : "membership-profile-feedback-icon-auth"
            }`}
            aria-hidden="true"
          >
            <FeedbackIcon size={32} />
          </div>

          <p className="membership-kicker">
            {isError
              ? "Something went wrong"
              : "Member access"}
          </p>

          <h2 id="member-profile-feedback-title">
            {isError
              ? "Unable to load your profile"
              : "Sign in required"}
          </h2>

          <p
            role={isError ? "alert" : "status"}
            className="membership-profile-feedback-message"
          >
            {props.variant === "error"
              ? props.message
              : "Please sign in to access your membership profile and personal information."}
          </p>

          <div className="membership-profile-feedback-actions">
            <Link
              href="/membership"
              className="membership-button membership-button-outline"
            >
              <ArrowLeft
                size={17}
                aria-hidden="true"
              />

              Back to Membership
            </Link>

            {props.variant === "error" ? (
              <button
                type="button"
                onClick={props.onRetry}
                className="membership-button membership-button-primary"
              >
                <RefreshCw
                  size={17}
                  aria-hidden="true"
                />

                Try Again
              </button>
            ) : (
              <Link
                href={loginHref}
                className="membership-button membership-button-primary"
              >
                Sign In

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>
        </section>
      </div>
    </>
  );
}