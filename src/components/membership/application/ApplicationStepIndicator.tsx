
import { Check } from "lucide-react";

import {
  MEMBERSHIP_APPLICATION_STEPS,
} from "@/lib/membership-application-form";

import type {
  MembershipApplicationStep,
} from "@/types/membership";

interface ApplicationStepIndicatorProps {
  currentStep: MembershipApplicationStep;
}

export default function ApplicationStepIndicator({
  currentStep,
}: ApplicationStepIndicatorProps) {
  const totalSteps = MEMBERSHIP_APPLICATION_STEPS.length;
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="space-y-4 border-b border-[var(--glass-border)] pb-6">
      {/* Progress heading */}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-extrabold text-[var(--text-primary)]">
          Application progress
        </p>

        <span className="text-xs font-bold text-[var(--brand-accent-text)]">
          Step {currentStep} of {totalSteps}
        </span>
      </div>

      {/* Application steps */}

      <ol
        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
        aria-label="Application steps"
      >
        {MEMBERSHIP_APPLICATION_STEPS.map((step) => {
          const isCompleted = step.id < currentStep;
          const isCurrent = step.id === currentStep;

          return (
            <li
              key={step.id}
              aria-current={isCurrent ? "step" : undefined}
              className={`flex min-w-0 flex-col items-center justify-center gap-2 rounded-xl border px-2 py-3 text-center transition-colors ${
                isCurrent
                  ? "border-[#45AC32]/60 bg-[#45AC32]/10"
                  : isCompleted
                    ? "border-[var(--glass-border)] bg-[#45AC32]/5"
                    : "border-[var(--glass-border)] bg-[var(--bg-subtle)]"
              }`}
            >
              <span
                aria-hidden="true"
                className={`flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-black ${
                  isCompleted || isCurrent
                    ? "bg-[#2E641B] text-white"
                    : "border border-[var(--glass-border)] bg-[var(--bg-surface)] text-[var(--text-muted)]"
                } ${
                  isCurrent
                    ? "ring-4 ring-[#45AC32]/15"
                    : ""
                }`}
              >
                {isCompleted ? (
                  <Check size={17} />
                ) : (
                  step.id
                )}
              </span>

              <span
                className={`break-words text-xs font-bold leading-snug ${
                  isCompleted || isCurrent
                    ? "text-[var(--brand-accent-text)]"
                    : "text-[var(--text-muted)]"
                }`}
              >
                {step.shortTitle}
              </span>

              {isCompleted && (
                <span className="sr-only">
                  {" "}(completed)
                </span>
              )}
            </li>
          );
        })}
      </ol>

      {/* Progress track */}

      <div
        className="h-2 overflow-hidden rounded-full bg-[var(--bg-subtle)]"
        role="progressbar"
        aria-label="Application progress"
        aria-valuemin={0}
        aria-valuemax={totalSteps}
        aria-valuenow={currentStep}
        aria-valuetext={`Step ${currentStep} of ${totalSteps}`}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#2E641B] to-[#45AC32] transition-[width] duration-300 motion-reduce:transition-none"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>
    </div>
  );
}
