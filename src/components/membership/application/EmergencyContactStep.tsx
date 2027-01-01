
"use client";

import { ShieldCheck } from "lucide-react";

import ApplicationFormField from "./ApplicationFormField";
import ApplicationInformationNotice from "./ApplicationInformationNotice";

import type {
  MembershipApplicationStepProps,
} from "@/types/membership";

export default function EmergencyContactStep({
  values,
  errors,
  onChange,
  onBlur,
  disabled = false,
}: MembershipApplicationStepProps) {
  return (
    <div className="space-y-6">
      <ApplicationInformationNotice
        icon={ShieldCheck}
        title="Safety starts before the trail."
      >
        <p>
          Provide someone we can contact in case
          of an emergency during club activities.
          Please make sure their contact details
          are accurate.
        </p>
      </ApplicationInformationNotice>

      <div className="grid min-w-0 grid-cols-1 gap-5">
        <ApplicationFormField
          name="emergency_contact_name"
          label="Emergency contact name"
          value={values.emergency_contact_name}
          onChange={(value) =>
            onChange(
              "emergency_contact_name",
              value
            )
          }
          onBlur={() =>
            onBlur("emergency_contact_name")
          }
          error={errors.emergency_contact_name}
          disabled={disabled}
          placeholder="Enter contact's full name"
        />

        <ApplicationFormField
          name="emergency_contact_phone"
          label="Emergency contact phone"
          type="tel"
          value={values.emergency_contact_phone}
          onChange={(value) =>
            onChange(
              "emergency_contact_phone",
              value
            )
          }
          onBlur={() =>
            onBlur("emergency_contact_phone")
          }
          error={errors.emergency_contact_phone}
          disabled={disabled}
          placeholder="07X XXX XXXX"
          help="Enter a phone number where this person can be reached."
        />
      </div>
    </div>
  );
}
