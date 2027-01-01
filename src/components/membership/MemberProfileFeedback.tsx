
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AlertTriangle,
  Lock,
  RefreshCw,
} from "lucide-react";

import Button, { buttonClasses } from "@/components/ui/Button";
import Card from "@/components/ui/Card";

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
  props: MemberProfileFeedbackProps
) {
  const pathname = usePathname();
  const isError = props.variant === "error";

  const loginHref =
    `/login?next=${encodeURIComponent(pathname)}`;

  return (
    <div className="flex min-h-[75vh] items-center justify-center px-4 py-12">
      <Card
        variant="strong"
        role={isError ? "alert" : "status"}
        className="w-full max-w-lg p-8 text-center"
      >
        <div
          aria-hidden="true"
          className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${
            isError
              ? "bg-red-500/15 text-red-600 dark:text-red-400"
              : "bg-[#45AC32]/15 text-[var(--brand-accent-text)]"
          }`}
        >
          {isError ? (
            <AlertTriangle className="h-7 w-7" />
          ) : (
            <Lock className="h-7 w-7" />
          )}
        </div>

        <h1 className="mt-5 text-2xl font-black text-[var(--text-primary)]">
          {isError
            ? "Unable to load your profile"
            : "Sign In Required"}
        </h1>

        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          {props.variant === "error"
            ? props.message
            : "Please sign in to access your digital member ID and personal profile information."}
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/membership"
            className={buttonClasses({
              variant: "outline",
              size: "md",
            })}
          >
            Back to Membership
          </Link>

          {props.variant === "error" ? (
            <Button onClick={props.onRetry}>
              <RefreshCw
                className="h-4 w-4"
                aria-hidden="true"
              />
              Try Again
            </Button>
          ) : (
            <Link
              href={loginHref}
              className={buttonClasses({
                variant: "primary",
                size: "md",
              })}
            >
              Sign In
            </Link>
          )}
        </div>
      </Card>
    </div>
  );
}
