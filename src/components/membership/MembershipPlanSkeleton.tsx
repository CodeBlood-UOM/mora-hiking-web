/* ============================================================================
 * MORA HIKING CLUB — MEMBERSHIP PLAN LOADING SKELETON
 * ----------------------------------------------------------------------------
 * Target path in mora-hiking-web: src/components/membership/MembershipPlanSkeleton.tsx
 * Folder: 04-membership-sihari
 * ============================================================================ */

import Card from "@/components/ui/Card";

export default function MembershipPlanSkeleton() {
  return (
    <Card
      variant="glass"
      aria-hidden="true"
      className="flex flex-col p-6 motion-safe:animate-pulse sm:p-7"
    >
      <div className="flex items-start justify-between">
        <div className="h-12 w-12 rounded-2xl bg-[var(--bg-subtle)]" />
        <div className="h-6 w-20 rounded-full bg-[var(--bg-subtle)]" />
      </div>

      <div className="mt-6 h-3 w-36 rounded bg-[var(--bg-subtle)]" />
      <div className="mt-3 h-6 w-4/5 rounded bg-[var(--bg-subtle)]" />

      <div className="mt-4 space-y-2">
        <div className="h-3 w-full rounded bg-[var(--bg-subtle)]" />
        <div className="h-3 w-5/6 rounded bg-[var(--bg-subtle)]" />
        <div className="h-3 w-2/3 rounded bg-[var(--bg-subtle)]" />
      </div>

      <div className="mt-5 rounded-xl bg-[var(--bg-subtle)] p-4">
        <div className="h-3 w-24 rounded bg-[var(--glass-border)]" />
        <div className="mt-2 h-5 w-32 rounded bg-[var(--glass-border)]" />
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--glass-border)] pt-5">
        <div className="space-y-2">
          <div className="h-3 w-28 rounded bg-[var(--bg-subtle)]" />
          <div className="h-4 w-20 rounded bg-[var(--bg-subtle)]" />
        </div>
        <div className="h-9 w-28 rounded-xl bg-[var(--bg-subtle)]" />
      </div>
    </Card>
  );
}
