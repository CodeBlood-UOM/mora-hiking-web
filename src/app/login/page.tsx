/* ============================================================================
 * MORA HIKING CLUB â€” LOGIN PAGE (/login)
 * ----------------------------------------------------------------------------
 *
 * Wraps <LoginForm /> inside <Suspense> as required by Next.js 16 whenever a
 * Client Component calls useSearchParams().
 * ============================================================================ */

import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import LoginForm from "@/components/auth/LoginForm";
import Card from "@/components/ui/Card";

export const metadata = {
  title: "Sign In | Mora Hiking Club",
  description: "Sign in to your Mora Hiking Club member account.",
};

export default function LoginPage() {
  return (
    <section className="relative flex min-h-[82vh] items-center justify-center overflow-hidden px-4 py-12 sm:px-6">
      {/* Subtle decorative radial orbs behind the glass form */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#45AC32]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#06382D]/20 blur-3xl"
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
                Loading sign-in form...
              </p>
            </Card>
          }
        >
          <LoginForm />
        </Suspense>
      </div>
    </section>
  );
}
