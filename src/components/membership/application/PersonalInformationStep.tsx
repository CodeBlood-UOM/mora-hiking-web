
"use client";

import { UserRoundCheck } from "lucide-react";

import ApplicationFormField from "./ApplicationFormField";
import ApplicationInformationNotice from "./ApplicationInformationNotice";

import type {
  MembershipApplicationStepProps,
} from "@/types/membership";

interface PersonalInformationStepProps
  extends MembershipApplicationStepProps {
  email: string;
}

export default function PersonalInformationStep({
  values,
  errors,
  onChange,
  onBlur,
  email,
  disabled = false,
}: PersonalInformationStepProps) {
  return (
    <div className="space-y-6">
      <ApplicationInformationNotice
        icon={UserRoundCheck}
        title="Your account information"
      >
        <p>
          We have filled in the available details
          from your account. Please check that your
          information is correct before continuing.
        </p>
      </ApplicationInformationNotice>

      <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="min-w-0 sm:col-span-2">
          <ApplicationFormField
            name="full_name"
            label="Full name"
            value={values.full_name}
            onChange={(value) =>
              onChange("full_name", value)
            }
            onBlur={() =>
              onBlur("full_name")
            }
            error={errors.full_name}
            required
            disabled={disabled}
            autoComplete="name"
            placeholder="Enter your full name"
          />
        </div>

        <div className="min-w-0 sm:col-span-2">
          <ApplicationFormField
            name="email"
            label="Email address"
            type="email"
            value={email}
            readOnly
            autoComplete="email"
            help="Linked to your registered account."
          />
        </div>

        <ApplicationFormField
          name="phone"
          label="Phone number"
          type="tel"
          value={values.phone}
          onChange={(value) =>
            onChange("phone", value)
          }
          onBlur={() =>
            onBlur("phone")
          }
          error={errors.phone}
          disabled={disabled}
          autoComplete="tel"
          placeholder="07X XXX XXXX"
        />

        <ApplicationFormField
          name="date_of_birth"
          label="Date of birth"
          type="date"
          value={values.date_of_birth}
          onChange={(value) =>
            onChange("date_of_birth", value)
          }
          onBlur={() =>
            onBlur("date_of_birth")
          }
          error={errors.date_of_birth}
          disabled={disabled}
          autoComplete="bday"
        />
      </div>
    </div>
  );
}
