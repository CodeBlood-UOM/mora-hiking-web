"use client";

import {
  useRef,
  useState,
  type FormEvent,
} from "react";

import {
  ArrowLeft,
  ArrowRight,
  CircleAlert,
  CircleCheck,
} from "lucide-react";

import type { AuthUser } from "@/types";

import type {
  MembershipPlan,
  MembershipApplicationField,
  MembershipApplicationFormErrors,
  MembershipApplicationStep,
} from "@/types/membership";

import {
  MEMBERSHIP_APPLICATION_STEPS,
  MEMBERSHIP_APPLICATION_STEP_FIELDS,
  createMembershipApplicationValues,
} from "@/lib/membership-application-form";

import {
  validateMembershipApplicationField,
  validateMembershipApplicationStep,
  validateMembershipApplication,
  hasMembershipApplicationErrors,
  getFirstInvalidApplicationStep,
} from "@/lib/membership-application-validation";

import ApplicationStepIndicator from "./ApplicationStepIndicator";
import PersonalInformationStep from "./PersonalInformationStep";
import UniversityInformationStep from "./UniversityInformationStep";
import EmergencyContactStep from "./EmergencyContactStep";
import ApplicationReviewStep from "./ApplicationReviewStep";

interface MembershipApplicationFormProps {
  user: AuthUser;
  plan: MembershipPlan;
}

export default function MembershipApplicationForm({
  user,
  plan,
}: MembershipApplicationFormProps) {
  // ==========================================================
  // FORM STATE
  // ==========================================================

  const [values, setValues] = useState(() =>
    createMembershipApplicationValues(user)
  );

  const [errors, setErrors] =
    useState<MembershipApplicationFormErrors>({});

  const [currentStep, setCurrentStep] =
    useState<MembershipApplicationStep>(1);

  const [validationComplete, setValidationComplete] =
    useState(false);

  const headingRef = useRef<HTMLHeadingElement>(null);

  const currentStepInfo =
    MEMBERSHIP_APPLICATION_STEPS[currentStep - 1];

  const currentStepHasErrors =
    MEMBERSHIP_APPLICATION_STEP_FIELDS[currentStep]
      .some((field) => Boolean(errors[field]));

  // ==========================================================
  // STEP NAVIGATION
  // ==========================================================

  function navigateToStep(
    step: MembershipApplicationStep
  ) {
    setCurrentStep(step);
    setValidationComplete(false);

    requestAnimationFrame(() => {
      headingRef.current?.focus();
    });
  }

  // ==========================================================
  // FIELD CHANGES
  // ==========================================================

  function handleFieldChange(
    field: MembershipApplicationField,
    value: string
  ) {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    setValidationComplete(false);

    // Revalidate immediately if the field already
    // has a visible validation error.
    setErrors((previous) => {
      if (!previous[field]) {
        return previous;
      }

      const nextErrors = { ...previous };

      const error =
        validateMembershipApplicationField(
          field,
          value
        );

      if (error) {
        nextErrors[field] = error;
      } else {
        delete nextErrors[field];
      }

      return nextErrors;
    });
  }

  // ==========================================================
  // FIELD BLUR VALIDATION
  // ==========================================================

  function handleFieldBlur(
    field: MembershipApplicationField
  ) {
    const error =
      validateMembershipApplicationField(
        field,
        values[field]
      );

    setErrors((previous) => {
      const nextErrors = { ...previous };

      if (error) {
        nextErrors[field] = error;
      } else {
        delete nextErrors[field];
      }

      return nextErrors;
    });
  }

  // ==========================================================
  // CURRENT STEP VALIDATION
  // ==========================================================

  function validateCurrentStep(): boolean {
    const stepErrors =
      validateMembershipApplicationStep(
        currentStep,
        values
      );

    setErrors((previous) => {
      const nextErrors = { ...previous };

      for (
        const field of
        MEMBERSHIP_APPLICATION_STEP_FIELDS[currentStep]
      ) {
        delete nextErrors[field];
      }

      return {
        ...nextErrors,
        ...stepErrors,
      };
    });

    return !hasMembershipApplicationErrors(
      stepErrors
    );
  }

  // ==========================================================
  // CONTINUE / BACK / EDIT
  // ==========================================================

  function handleContinue() {
    if (currentStep === 4) {
      return;
    }

    if (!validateCurrentStep()) {
      return;
    }

    const nextStep =
      (currentStep + 1) as MembershipApplicationStep;

    navigateToStep(nextStep);
  }

  function handleBack() {
    if (currentStep === 1) {
      return;
    }

    const previousStep =
      (currentStep - 1) as MembershipApplicationStep;

    navigateToStep(previousStep);
  }

  function handleEdit(
    step: MembershipApplicationStep
  ) {
    navigateToStep(step);
  }

  // ==========================================================
  // FINAL APPLICATION VALIDATION
  // ==========================================================

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    // Pressing Enter on an earlier step should
    // behave like clicking Continue.
    if (currentStep !== 4) {
      handleContinue();
      return;
    }

    const applicationErrors =
      validateMembershipApplication(values);

    setErrors(applicationErrors);

    if (
      hasMembershipApplicationErrors(
        applicationErrors
      )
    ) {
      const invalidStep =
        getFirstInvalidApplicationStep(
          applicationErrors
        );

      if (invalidStep !== null) {
        navigateToStep(invalidStep);
      }

      return;
    }

    // Temporary validation-only state.
    // The real API request will be added in Phase 7H.8.
    setValidationComplete(true);
  }

  // ==========================================================
  // SHARED STEP PROPS
  // ==========================================================

  const stepProps = {
    values,
    errors,
    onChange: handleFieldChange,
    onBlur: handleFieldBlur,
  };

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <section className="membership-application-form membership-surface">
      <ApplicationStepIndicator
        currentStep={currentStep}
      />

      <form
        noValidate
        onSubmit={handleSubmit}
        className="membership-application-form-body"
      >
        <div className="membership-application-step-heading">
          <p className="membership-kicker">
            Step {currentStep} of 4
          </p>

          <h2
            ref={headingRef}
            tabIndex={-1}
          >
            {currentStepInfo.title}
          </h2>

          <p>
            {currentStepInfo.description}
          </p>
        </div>

        {currentStep === 1 && (
          <PersonalInformationStep
            {...stepProps}
            email={user.email}
          />
        )}

        {currentStep === 2 && (
          <UniversityInformationStep
            {...stepProps}
            categoryName={plan.name}
          />
        )}

        {currentStep === 3 && (
          <EmergencyContactStep
            {...stepProps}
          />
        )}

        {currentStep === 4 && (
          <ApplicationReviewStep
            values={values}
            email={user.email}
            plan={plan}
            onEdit={handleEdit}
          />
        )}

        {currentStepHasErrors && (
          <div
            role="alert"
            className="membership-application-validation-message"
          >
            <CircleAlert
              size={19}
              aria-hidden="true"
            />

            <p>
              Please correct the highlighted fields
              before continuing.
            </p>
          </div>
        )}

        {validationComplete && (
          <div
            role="status"
            className="membership-application-validation-success"
          >
            <CircleCheck
              size={22}
              aria-hidden="true"
            />

            <div>
              <strong>
                Application validation successful
              </strong>

              <p>
                Your information is ready for submission.
                Submission is not connected yet, and no
                information has been saved.
              </p>
            </div>
          </div>
        )}

        <div className="membership-application-form-footer">
          <div className="membership-application-form-footer-left">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="membership-button membership-button-secondary"
              >
                <ArrowLeft
                  size={17}
                  aria-hidden="true"
                />

                Back
              </button>
            ) : (
              <p className="membership-application-required-note">
                * Required fields
              </p>
            )}
          </div>

          <button
            type="submit"
            className="membership-button membership-button-primary"
          >
            {currentStep === 4
              ? "Validate Application"
              : currentStep === 3
                ? "Review Application"
                : "Continue"}

            <ArrowRight
              size={17}
              aria-hidden="true"
            />
          </button>
        </div>
      </form>
    </section>
  );
}