export default function MembershipPlanSkeleton() {
  return (
    <article
      aria-hidden="true"
      className="membership-plan-card membership-surface membership-plan-skeleton"
    >
      <div className="membership-plan-card-header">
        <div className="membership-skeleton-block h-[60px] w-[60px] rounded-[10px]" />

        <div className="membership-skeleton-block h-[30px] w-24 rounded-full" />
      </div>

      <div className="membership-plan-copy">
        <div className="membership-skeleton-block h-3 w-36 max-w-full rounded" />

        <div className="membership-skeleton-block mt-4 h-7 w-4/5 rounded" />

        <div className="mt-5 space-y-3">
          <div className="membership-skeleton-block h-3 w-full rounded" />

          <div className="membership-skeleton-block h-3 w-5/6 rounded" />

          <div className="membership-skeleton-block h-3 w-2/3 rounded" />
        </div>
      </div>

      <div className="membership-plan-fee">
        <div className="membership-skeleton-block h-3 w-28 max-w-full rounded" />

        <div className="membership-skeleton-block mt-3 h-7 w-36 max-w-full rounded" />
      </div>

      <div className="membership-plan-footer">
        <div className="membership-plan-period">
          <div className="membership-skeleton-block h-5 w-5 shrink-0 rounded-full" />

          <div className="space-y-2">
            <div className="membership-skeleton-block h-3 w-28 rounded" />

            <div className="membership-skeleton-block h-4 w-20 rounded" />
          </div>
        </div>

        <div className="membership-skeleton-block membership-skeleton-action h-11 w-32 rounded-full" />
      </div>
    </article>
  );
}