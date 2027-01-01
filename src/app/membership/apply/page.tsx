import type { Metadata } from "next";
import { Suspense } from "react";

import MembershipApplicationPage, {
  MembershipApplicationLoading,
} from "@/components/membership/MembershipApplicationPage";

export const metadata: Metadata = {
  title: "Apply for Membership | Mora Hiking Club",
  description:
    "Begin your Mora Hiking Club membership application.",
};

export default function Page() {
  return (
    <Suspense
      fallback={<MembershipApplicationLoading />}
    >
      <MembershipApplicationPage />
    </Suspense>
  );
}