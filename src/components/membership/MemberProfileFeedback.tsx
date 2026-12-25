"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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
    <div className="flex min-h-screen items-center justify-center bg-[#F7F8F6] px-5 py-10 text-[#24382E]">
      <div
        role={isError ? "alert" : "status"}
        className="w-full max-w-lg rounded-2xl border border-[#E1E8E1] bg-white p-8 text-center shadow-sm"
      >
        <div
          aria-hidden="true"
          className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full text-2xl font-bold ${
            isError
              ? "bg-red-50 text-red-600"
              : "bg-[#EAF3EB] text-[#1F4D36]"
          }`}
        >
          {isError ? "!" : "i"}
        </div>

        <h1 className="mt-5 text-xl font-bold">
          {isError
            ? "Unable to load your profile"
            : "Sign in required"}
        </h1>

        <p className="mt-3 text-sm leading-6 text-gray-500">
          {props.variant === "error"
            ? props.message
            : "Please sign in to access your membership profile and personal information."}
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/membership"
            className="rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold transition hover:bg-gray-50"
          >
            Back to Membership
          </Link>

          {props.variant === "error" ? (
            <button
              type="button"
              onClick={props.onRetry}
              className="rounded-lg bg-[#1F4D36] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#12301F]"
            >
              Try Again
            </button>
          ) : (
            <Link
              href={loginHref}
              className="rounded-lg bg-[#1F4D36] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#12301F]"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}