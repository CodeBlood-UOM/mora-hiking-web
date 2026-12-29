"use client";

import { ShieldCheck } from "lucide-react";

import ApplicationFormField from "./ApplicationFormField";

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
    <div className="membership-application-step-content">
      <div className="membership-application-account-notice">
        <ShieldCheck
          size={23}
          aria-hidden="true"
        />

        <div>
          <strong>
            Safety starts before the trail.
          </strong>

          <p>
            Provide someone we can contact in case
            of an emergency during club activities.
            Please make sure their contact details
            are accurate.
          </p>
        </div>
      </div>

      <div className="membership-application-fields">
        <div className="membership-application-field-full">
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
        </div>

        <div className="membership-application-field-full">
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
    </div>
  );
}