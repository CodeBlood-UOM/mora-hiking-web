export default function MembershipPlanSkeleton() {
  return (
    <article
      aria-hidden="true"
      className="flex flex-col rounded-xl border border-[#E1E8E1] bg-white p-6 shadow-sm motion-safe:animate-pulse sm:p-7"
    >
      <div className="flex items-start justify-between">
        <div className="h-12 w-12 rounded-xl bg-[#E8EEE8]" />
        <div className="h-6 w-20 rounded-md bg-[#EDF1ED]" />
      </div>

      <div className="mt-6 h-3 w-36 rounded bg-[#EDF1ED]" />

      <div className="mt-3 h-6 w-4/5 rounded bg-[#E8EEE8]" />

      <div className="mt-4 space-y-2">
        <div className="h-3 w-full rounded bg-[#EDF1ED]" />
        <div className="h-3 w-5/6 rounded bg-[#EDF1ED]" />
        <div className="h-3 w-2/3 rounded bg-[#EDF1ED]" />
      </div>

      <div className="mt-5 rounded-lg bg-[#FAF7F0] p-4">
        <div className="h-3 w-24 rounded bg-[#EDE7DD]" />
        <div className="mt-2 h-4 w-32 rounded bg-[#EDE7DD]" />
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#EDF0EC] pt-5">
        <div className="space-y-2">
          <div className="h-3 w-28 rounded bg-[#EDF1ED]" />
          <div className="h-4 w-20 rounded bg-[#E8EEE8]" />
        </div>

        <div className="h-10 w-28 rounded-lg bg-[#E0E9E0]" />
      </div>
    </article>
  );
}