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
} from "lucide-react";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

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
  buildMembershipApplicationPayload,
} from "@/lib/membership-application-form";

import {
  validateMembershipApplicationField,
  validateMembershipApplicationStep,
  validateMembershipApplication,
  hasMembershipApplicationErrors,
  getFirstInvalidApplicationStep,
} from "@/lib/membership-application-validation";

import {
  isValidMembershipCategoryId,
} from "@/lib/membership-application";

import {
  useMembershipApplicationSubmission,
} from "@/hooks/useMembershipApplicationSubmission";

import ApplicationStepIndicator from "./ApplicationStepIndicator";
import PersonalInformationStep from "./PersonalInformationStep";
import UniversityInformationStep from "./UniversityInformationStep";
import EmergencyContactStep from "./EmergencyContactStep";
import ApplicationReviewStep from "./ApplicationReviewStep";
import ApplicationSuccess from "./ApplicationSuccess";
import ApplicationSubmissionFeedback from "./ApplicationSubmissionFeedback";

// ============================================================
// COMPONENT PROPS
// ============================================================

interface MembershipApplicationFormProps {
  user: AuthUser;
  plan: MembershipPlan;
  token: string;
  loginHref: string | null;
  onSignIn: () => void;
}

// ============================================================
// APPLICATION FORM CONTROLLER
// ============================================================

export default function MembershipApplicationForm({
  user,
  plan,
  token,
  loginHref,
  onSignIn,
}: MembershipApplicationFormProps) {
  // ----------------------------------------------------------
  // FORM STATE
  // ----------------------------------------------------------

  const [values, setValues] = useState(() =>
    createMembershipApplicationValues(user)
  );

  const [errors, setErrors] =
    useState<MembershipApplicationFormErrors>({});

  const [currentStep, setCurrentStep] =
    useState<MembershipApplicationStep>(1);

  const headingRef =
    useRef<HTMLHeadingElement>(null);

  // ----------------------------------------------------------
  // SUBMISSION STATE
  // ----------------------------------------------------------

  const {
    state: submissionState,
    isBusy,
    canSubmit,
    submit,
    checkApplicationStatus,
    clearCorrectableError,
  } = useMembershipApplicationSubmission(token);

  // Retain a rejected university ID until the
  // applicant actually changes its value.
  const [rejectedUniversityId, setRejectedUniversityId] =
    useState<string | null>(null);

  // ----------------------------------------------------------
  // DERIVED STATE
  // ----------------------------------------------------------

  const currentStepInfo =
    MEMBERSHIP_APPLICATION_STEPS[currentStep - 1];

  const currentStepHasErrors =
    MEMBERSHIP_APPLICATION_STEP_FIELDS[currentStep]
      .some((field) => Boolean(errors[field]));

  const categoryId = plan.categoryId;

  const hasValidCategory =
    isValidMembershipCategoryId(categoryId);

  const isFormLocked =
    isBusy || !canSubmit;

  // ----------------------------------------------------------
  // FIELD VALIDATION
  // ----------------------------------------------------------

  function getFieldError(
    field: MembershipApplicationField,
    value: string
  ): string | undefined {
    const validationError =
      validateMembershipApplicationField(
        field,
        value
      );

    if (validationError) {
      return validationError;
    }

    if (
      field === "university_id" &&
      rejectedUniversityId !== null &&
      value.trim() === rejectedUniversityId
    ) {
      return "This university ID is already registered.";
    }

    return undefined;
  }

  // ----------------------------------------------------------
  // STEP NAVIGATION
  // ----------------------------------------------------------

  function navigateToStep(
    step: MembershipApplicationStep
  ): void {
    setCurrentStep(step);

    requestAnimationFrame(() => {
      headingRef.current?.focus();
    });
  }

  // ----------------------------------------------------------
  // FIELD CHANGE
  // ----------------------------------------------------------

  function handleFieldChange(
    field: MembershipApplicationField,
    value: string
  ): void {
    if (isFormLocked) {
      return;
    }

    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    if (
      field === "university_id" &&
      rejectedUniversityId !== null &&
      value.trim() !== rejectedUniversityId
    ) {
      clearCorrectableError();
    } else if (
      submissionState.status === "error" &&
      submissionState.error.kind === "validation"
    ) {
      clearCorrectableError();
    }

    setErrors((previous) => {
      if (
        !previous[field] &&
        field !== "university_id"
      ) {
        return previous;
      }

      const nextErrors = {
        ...previous,
      };

      const error = getFieldError(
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

  // ----------------------------------------------------------
  // FIELD BLUR
  // ----------------------------------------------------------

  function handleFieldBlur(
    field: MembershipApplicationField
  ): void {
    if (isFormLocked) {
      return;
    }

    const error = getFieldError(
      field,
      values[field]
    );

    setErrors((previous) => {
      const nextErrors = {
        ...previous,
      };

      if (error) {
        nextErrors[field] = error;
      } else {
        delete nextErrors[field];
      }

      return nextErrors;
    });
  }

  // ----------------------------------------------------------
  // CURRENT STEP VALIDATION
  // ----------------------------------------------------------

  function validateCurrentStep(): boolean {
    const stepErrors =
      validateMembershipApplicationStep(
        currentStep,
        values
      );

    if (
      currentStep === 2 &&
      rejectedUniversityId !== null &&
      values.university_id.trim() ===
        rejectedUniversityId
    ) {
      stepErrors.university_id =
        "This university ID is already registered.";
    }

    setErrors((previous) => {
      const nextErrors = {
        ...previous,
      };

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

  // ----------------------------------------------------------
  // CONTINUE
  // ----------------------------------------------------------

  function handleContinue(): void {
    if (
      isFormLocked ||
      currentStep === 4
    ) {
      return;
    }

    if (!validateCurrentStep()) {
      return;
    }

    const nextStep =
      (currentStep + 1) as MembershipApplicationStep;

    navigateToStep(nextStep);
  }

  // ----------------------------------------------------------
  // BACK
  // ----------------------------------------------------------

  function handleBack(): void {
    if (
      isFormLocked ||
      currentStep === 1
    ) {
      return;
    }

    const previousStep =
      (currentStep - 1) as MembershipApplicationStep;

    navigateToStep(previousStep);
  }

  // ----------------------------------------------------------
  // EDIT FROM REVIEW
  // ----------------------------------------------------------

  function handleEdit(
    step: MembershipApplicationStep
  ): void {
    if (isFormLocked) {
      return;
    }

    navigateToStep(step);
  }

  // ----------------------------------------------------------
  // FINAL APPLICATION SUBMISSION
  // ----------------------------------------------------------

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ): Promise<void> {
    event.preventDefault();

    if (isFormLocked) {
      return;
    }

    // Pressing Enter on an earlier step should
    // continue the form, not submit the application.
    if (currentStep !== 4) {
      handleContinue();
      return;
    }

    // Validate every field before sending the request.
    const applicationErrors =
      validateMembershipApplication(values);

    if (
      rejectedUniversityId !== null &&
      values.university_id.trim() ===
        rejectedUniversityId
    ) {
      applicationErrors.university_id =
        "This university ID is already registered.";
    }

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

    // Never submit an application without a
    // valid backend membership category ID.
    if (
      !isValidMembershipCategoryId(categoryId)
    ) {
      return;
    }

    // Build the normalized backend request.
    const payload =
      buildMembershipApplicationPayload(
        categoryId,
        values
      );

    // The submission hook owns the API request,
    // request protection and submission state.
    const result = await submit(payload);

    if (
      result.status === "error" &&
      result.error.kind ===
        "duplicate-university-id"
    ) {
      setRejectedUniversityId(
        payload.university_id
      );

      setErrors((previous) => ({
        ...previous,
        university_id:
          "This university ID is already registered.",
      }));

      navigateToStep(2);
    }
  }

  // ----------------------------------------------------------
  // SUCCESSFUL APPLICATION
  // ----------------------------------------------------------

  if (submissionState.status === "success") {
    return (
      <ApplicationSuccess
        response={submissionState.response}
      />
    );
  }

  // ----------------------------------------------------------
  // SHARED STEP PROPS
  // ----------------------------------------------------------

  const stepProps = {
    values,
    errors,
    onChange: handleFieldChange,
    onBlur: handleFieldBlur,
    disabled: isFormLocked,
  };

  // ----------------------------------------------------------
  // FORM INTERFACE
  // ----------------------------------------------------------


  return (
    <section className="min-w-0" aria-busy={isBusy}>
      <Card variant="strong" className="overflow-hidden">
        <ApplicationStepIndicator currentStep={currentStep} />

        <form
          noValidate
          onSubmit={handleSubmit}
          className="mt-6 space-y-6"
        >
          {/* STEP HEADING */}

          <div className="space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--brand-accent-text)]">
              Step {currentStep} of 4
            </p>

            <h2
              ref={headingRef}
              tabIndex={-1}
              className="text-2xl font-black tracking-tight text-[var(--text-primary)] sm:text-3xl"
            >
              {currentStepInfo.title}
            </h2>

            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {currentStepInfo.description}
            </p>
          </div>

          {/* SUBMISSION FEEDBACK */}

          <ApplicationSubmissionFeedback
            state={submissionState}
            loginHref={loginHref}
            onSignIn={onSignIn}
            onCheckStatus={() => {
              void checkApplicationStatus();
            }}
          />

          {/* INVALID CATEGORY PROTECTION */}

          {!hasValidCategory && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm leading-relaxed text-red-800 dark:text-red-200"
            >
              <CircleAlert
                size={19}
                className="mt-0.5 shrink-0"
                aria-hidden="true"
              />

              <p>
                Your selected membership option is invalid.
                Please return to the membership page and
                select another option.
              </p>
            </div>
          )}

          {/* STEP 1 */}

          {currentStep === 1 && (
            <PersonalInformationStep
              {...stepProps}
              email={user.email}
            />
          )}

          {/* STEP 2 */}

          {currentStep === 2 && (
            <UniversityInformationStep
              {...stepProps}
              categoryName={plan.name}
            />
          )}

          {/* STEP 3 */}

          {currentStep === 3 && (
            <EmergencyContactStep {...stepProps} />
          )}

          {/* STEP 4 */}

          {currentStep === 4 && (
            <ApplicationReviewStep
              values={values}
              email={user.email}
              plan={plan}
              onEdit={handleEdit}
              disabled={isFormLocked}
            />
          )}

          {/* FIELD VALIDATION FEEDBACK */}

          {currentStepHasErrors && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm leading-relaxed text-red-800 dark:text-red-200"
            >
              <CircleAlert
                size={19}
                className="mt-0.5 shrink-0"
                aria-hidden="true"
              />

              <p>
                Please correct the highlighted fields
                before continuing.
              </p>
            </div>
          )}

          {/* FORM FOOTER */}

          <div className="flex flex-col gap-4 border-t border-[var(--glass-border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              {currentStep > 1 ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleBack}
                  disabled={isFormLocked}
                  className="w-full sm:w-auto"
                >
                  <ArrowLeft
                    size={17}
                    aria-hidden="true"
                  />

                  Back
                </Button>
              ) : (
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  * Required fields
                </p>
              )}
            </div>

            <Button
              type="submit"
              variant="primary"
              disabled={isFormLocked || !hasValidCategory}
              loading={submissionState.status === "submitting"}
              loadingText="Submitting..."
              className="w-full sm:w-auto"
            >
              {currentStep === 4
                ? "Submit Application"
                : currentStep === 3
                  ? "Review Application"
                  : "Continue"}

              <ArrowRight
                size={17}
                aria-hidden="true"
              />
            </Button>
          </div>
        </form>
      </Card>
    </section>
  );
}
