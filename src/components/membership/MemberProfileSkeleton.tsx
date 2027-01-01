/* ============================================================================
 * MORA HIKING CLUB — MEMBER PROFILE LOADING SKELETON
 * ----------------------------------------------------------------------------
 * Target path in mora-hiking-web: src/components/membership/MemberProfileSkeleton.tsx
 * Folder: 04-membership-sihari
 * ============================================================================ */

import Card from "@/components/ui/Card";

export default function MemberProfileSkeleton() {
  return (
    <div
      aria-busy="true"
      className="min-h-screen px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <p role="status" className="mb-6 text-sm font-medium text-[var(--text-muted)]">
          Loading your membership profile...
        </p>

        <div
          aria-hidden="true"
          className="space-y-6 motion-safe:animate-pulse"
        >
          <div className="space-y-3">
            <div className="h-3 w-28 rounded bg-[var(--bg-subtle)]" />
            <div className="h-9 w-64 max-w-full rounded bg-[var(--bg-subtle)]" />
            <div className="h-4 w-96 max-w-full rounded bg-[var(--bg-subtle)]" />
          </div>

          <Card className="h-24" />
          <Card variant="forest" className="h-64" />

          <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            {[1, 2].map((item) => (
              <Card key={item} className="space-y-5 p-7">
                <div className="h-5 w-40 rounded bg-[var(--bg-subtle)]" />
                <div className="grid grid-cols-2 gap-6">
                  {[1, 2, 3, 4].map((field) => (
                    <div key={field} className="space-y-2.5">
                      <div className="h-3 w-20 rounded bg-[var(--bg-subtle)]" />
                      <div className="h-4 w-full rounded bg-[var(--bg-subtle)]" />
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
