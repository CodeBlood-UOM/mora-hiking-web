/* ============================================================================
 * MORA HIKING CLUB â€” REGISTER PAGE (/register)
 * ----------------------------------------------------------------------------
 *
 * Wraps <RegisterForm /> inside <Suspense> for Next.js 16 useSearchParams().
 * ============================================================================ */

import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import RegisterForm from "@/components/auth/RegisterForm";
import Card from "@/components/ui/Card";

export const metadata = {
  title: "Create Account | Mora Hiking Club",
  description:
    "Create your Mora Hiking Club member account to join hikes and track achievements.",
};

export default function RegisterPage() {
  return (
    <section className="relative flex min-h-[82vh] items-center justify-center overflow-hidden px-4 py-12 sm:px-6">
      {/* Subtle decorative radial orbs behind the glass form */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#45AC32]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#06382D]/20 blur-3xl"
      />

      <div className="relative z-10 w-full max-w-md">
        <Suspense
          fallback={
            <Card variant="strong" className="flex items-center justify-center gap-3 py-12">
              <Loader2
                className="h-5 w-5 animate-spin text-[#45AC32]"
                aria-hidden="true"
              />
              <p role="status" className="text-sm text-[var(--text-secondary)]">
                Loading registration form...
              </p>
            </Card>
          }
        >
          <RegisterForm />
        </Suspense>
      </div>
    </section>
  );
}
