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
  const totalSteps =
    MEMBERSHIP_APPLICATION_STEPS.length;

  const progress =
    (currentStep / totalSteps) * 100;

  return (
    <div className="membership-application-step-indicator">
      <div className="membership-application-progress-header">
        <p>
          Application progress
        </p>

        <span>
          Step {currentStep} of {totalSteps}
        </span>
      </div>

      <ol
        className="membership-application-steps"
        aria-label="Application steps"
      >
        {MEMBERSHIP_APPLICATION_STEPS.map((step) => {
          const isCompleted =
            step.id < currentStep;

          const isCurrent =
            step.id === currentStep;

          const status = isCompleted
            ? "completed"
            : isCurrent
              ? "current"
              : "upcoming";

          return (
            <li
              key={step.id}
              aria-current={
                isCurrent ? "step" : undefined
              }
              className={
                `membership-application-step ` +
                `membership-application-step-${status}`
              }
            >
              <span
                className="membership-application-step-number"
                aria-hidden="true"
              >
                {isCompleted ? (
                  <Check size={17} />
                ) : (
                  step.id
                )}
              </span>

              <span className="membership-application-step-label">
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

      <div
        className="membership-application-progress-track"
        role="progressbar"
        aria-label="Application progress"
        aria-valuemin={0}
        aria-valuemax={totalSteps}
        aria-valuenow={currentStep}
        aria-valuetext={
          `Step ${currentStep} of ${totalSteps}`
        }
      >
        <div
          className="membership-application-progress-fill"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>
    </div>
  );
}