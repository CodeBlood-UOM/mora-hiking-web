"use client";

import { GraduationCap } from "lucide-react";

import ApplicationFormField from "./ApplicationFormField";

import type {
  MembershipApplicationStepProps,
} from "@/types/membership";

interface UniversityInformationStepProps
  extends MembershipApplicationStepProps {
  categoryName: string;
}

export default function UniversityInformationStep({
  values,
  errors,
  onChange,
  onBlur,
  categoryName,
  disabled = false,
}: UniversityInformationStepProps) {
  return (
    <div className="membership-application-step-content">
      <div className="membership-application-account-notice">
        <GraduationCap
          size={23}
          aria-hidden="true"
        />

        <div>
          <strong>{categoryName}</strong>

          <p>
            Provide your academic details where
            applicable to your selected membership.
          </p>
        </div>
      </div>

      <div className="membership-application-fields">
        <ApplicationFormField
          name="university_id"
          label="University ID"
          value={values.university_id}
          onChange={(value) =>
            onChange("university_id", value)
          }
          onBlur={() =>
            onBlur("university_id")
          }
          error={errors.university_id}
          disabled={disabled}
          placeholder="e.g. 230123A"
          help="Enter your official university identification number."
        />

        <ApplicationFormField
          name="faculty"
          label="Faculty"
          value={values.faculty}
          onChange={(value) =>
            onChange("faculty", value)
          }
          onBlur={() =>
            onBlur("faculty")
          }
          error={errors.faculty}
          disabled={disabled}
          placeholder="e.g. Information Technology"
        />

        <ApplicationFormField
          name="department"
          label="Department"
          value={values.department}
          onChange={(value) =>
            onChange("department", value)
          }
          onBlur={() =>
            onBlur("department")
          }
          error={errors.department}
          disabled={disabled}
          placeholder="Enter your department"
        />

        <ApplicationFormField
          name="batch"
          label="Batch"
          value={values.batch}
          onChange={(value) =>
            onChange("batch", value)
          }
          onBlur={() =>
            onBlur("batch")
          }
          error={errors.batch}
          disabled={disabled}
          placeholder="e.g. 2023"
        />
      </div>
    </div>
  );
}