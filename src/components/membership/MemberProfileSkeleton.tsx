export default function MemberProfileSkeleton() {
  return (
    <main
      aria-busy="true"
      className="min-h-screen bg-[#F7F8F6] px-5 py-10 text-[#24382E] sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <p role="status" className="mb-6 text-sm text-[#77847B]">
          Loading your profile...
        </p>

        <div
          aria-hidden="true"
          className="space-y-7 motion-safe:animate-pulse"
        >
          <div className="space-y-3">
            <div className="h-3 w-28 rounded bg-[#E1E8E1]" />
            <div className="h-9 w-64 max-w-full rounded bg-[#E1E8E1]" />
            <div className="h-4 w-96 max-w-full rounded bg-[#E8EEE8]" />
          </div>

          <div className="h-24 rounded-xl border border-[#D8E9DC] bg-[#EDF6EF]" />

          <div className="rounded-2xl bg-[#DCE9DF] p-7 sm:p-8">
            <div className="h-12 w-48 rounded-lg bg-white/50" />

            <div className="mt-10 h-8 w-56 max-w-full rounded bg-white/50" />

            <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div key={item} className="space-y-3">
                  <div className="h-3 w-20 rounded bg-white/40" />
                  <div className="h-5 w-28 max-w-full rounded bg-white/50" />
                </div>
              ))}
            </div>

            <div className="mt-10 h-px bg-white/50" />
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            {[1, 2].map((item) => (
              <div
                key={item}
                className="rounded-xl border border-[#E1E8E1] bg-white p-7"
              >
                <div className="h-5 w-40 rounded bg-[#E1E8E1]" />

                <div className="mt-6 grid grid-cols-2 gap-6">
                  {[1, 2, 3, 4].map((field) => (
                    <div key={field} className="space-y-3">
                      <div className="h-3 w-20 rounded bg-[#EDF1ED]" />
                      <div className="h-4 w-full rounded bg-[#E8EEE8]" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}