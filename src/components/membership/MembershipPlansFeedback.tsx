"use client";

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
    <div
      role={isError ? "alert" : "status"}
      className="flex flex-col items-center rounded-xl border border-[#E1E8E1] bg-white px-6 py-14 text-center shadow-sm"
    >
      <div
        aria-hidden="true"
        className={`flex h-14 w-14 items-center justify-center rounded-full text-2xl font-semibold ${
          isError
            ? "bg-[#FCECEC] text-[#B45353]"
            : "bg-[#EAF3EB] text-[#1F4D36]"
        }`}
      >
        {isError ? "!" : "—"}
      </div>

      <h3 className="mt-5 text-lg font-bold text-[#234634]">
        {isError
          ? "Unable to load membership plans"
          : "No membership plans available"}
      </h3>

      <p className="mt-2 max-w-md text-sm leading-6 text-[#77847B]">
        {isError
          ? "We couldn't retrieve the membership plans. Please check your connection and try again."
          : "There are currently no available membership plans. Please check back later for new membership opportunities."}
      </p>

      {props.variant === "error" && (
        <button
          type="button"
          onClick={props.onRetry}
          className="mt-6 rounded-lg bg-[#1F4D36] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#12301F]"
        >
          Try Again
        </button>
      )}
    </div>
  );
}